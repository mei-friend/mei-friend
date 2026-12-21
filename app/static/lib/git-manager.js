import http from '../deps/isomorphic-git.http.js';
import GitCloudClient from './git-cloud-client.js';
import { setProgressBar, storage } from './main.js';

window.fs = new LightningFS('fs', { wipe: true });
window.pfs = window.fs.promises; // promisified version of fs, for your convenience

export default class GitManager {
  constructor(provider, providerType, token, opts = {}) {
    console.log('GitManager constructor', provider, providerType);
    this.token = token;
    this.directory = '/' + provider; // e.g. '/github'
    this.provider = provider;
    this.providerType = providerType;
    this.cloud = new GitCloudClient({ gm: this, token, provider, providerType });

    this.filepath = opts.filepath || '';
    this.repo = opts.repo || null;
    this.branch = opts.branch || null;
    this.headSha = opts.headSha || null; // sha of most recent commit
    this.pullFrequency = opts.remoteCheckFreq || 10000; // how often to check remote for updates - default to once every 10 seconds
    this.onRemoteUpdate = opts.onRemoteUpdate || null; // callback for when remote is updated
    //set up type-specific onAuth, see https://isomorphic-git.org/docs/en/onAuth#docsNav
    switch (providerType) {
      case 'github':
        // no client-side credentials: git requests go through the server-side
        // /proxy (corsProxy), which attaches auth from the user's session
        this.onAuth = undefined;
        break;
      case 'gitlab':
        this.onAuth = () => ({ username: 'oauth2', password: this.token });
        break;
      case 'bitbucket':
        this.onAuth = () => ({ username: 'x-token-auth', password: this.token });
        break;
      case 'codeberg':
        this.onAuth = () => ({ username: 'oauth2', password: this.token });
        break;
      default:
        throw new Error('Unknown provider');
    }
  }

  set repo(repo) {
    this.cloud.repo = repo;
  }

  get repo() {
    return this.cloud.repo;
  }

  async remoteChangesExist() {
    // don't inspect refs while a clone is still writing them
    await this.awaitClone();
    await this.fetch({
      fs,
      http,
      dir: this.directory,
      remote: 'origin',
      ref: this.branch,
      singleBranch: true,
    });
    // then check the current head sha against the remote head sha.
    // remoteChangedDuringRestore is a sticky latch set in #doClone when the restored
    // content's base commit differs from the freshly-cloned remote HEAD; it is cleared
    // once the editor content is provably based on HEAD again (after commit, branch+PR,
    // or any loadFile() from HEAD). A future refactor is intended 
    // that would derive this live instead of caching a boolean (issue #185).
    let localHeadSha = await this.getLocalHeadSha();
    let remoteHeadSha = await this.getRemoteHeadSha();
    return this.remoteChangedDuringRestore || localHeadSha !== remoteHeadSha;
  }

  async checkRemote() {
    // check whether the remote has been updated with new commits
    // if so, call the onRemoteUpdate callback
    // first, fetch the remote, supplying the current branch appropriately
    console.log('checking remote for updates');
    try {
      if (await this.remoteChangesExist()) {
        // remote has been updated
        if (this.onRemoteUpdate) {
          console.log('Remote updated, calling onRemoteUpdate');
          this.onRemoteUpdate();
        } else {
          console.warn('Remote updated, but no onRemoteUpdate callback set');
        }
      }
    } catch (err) {
      // e.g. transient network failure, or repo not (yet) in a usable state;
      // log and keep polling rather than dying on an uncaught rejection
      console.warn('checkRemote: could not check for remote changes: ', err);
    }
    // reset the timeout
    this.stopPollingForRemoteUpdates();
    this.pollForRemoteUpdates();
  }

  async checkout() {
    // first perform a fetch to ensure we have all branches
    await this.fetch();
    // now checkout the branch
    return await git.checkout({
      fs,
      dir: this.directory,
      ref: this.branch,
    });
  }

  async pollForRemoteUpdates() {
    // check if the remote has been updated
    if (this.onRemoteUpdate) {
      // if we have a callback, set up a timeout to check the remote periodically
      this.checkRemoteTimeout = setTimeout(() => {
        this.checkRemote();
      }, this.pullFrequency);
    }
  }

  async stopPollingForRemoteUpdates() {
    // stop polling for remote updates
    if (this.checkRemoteTimeout) {
      clearTimeout(this.checkRemoteTimeout);
      this.checkRemoteTimeout = null;
    }
  }

  async fetch() {
    return await git.fetch({
      fs,
      http,
      onAuth: this.onAuth,
      onAuthFailure: () => {
        console.log('auth failure');
        return { cancel: true };
      },
      onAuthSuccess: () => {
        console.log('auth success');
      },
      dir: this.directory,
    });
  }

  async #prepareClone(url, branch) {
    // check if directory exists, if so check if changes have been made, etc.
    // if directory exists, delete it (ideally after giving user option to commit changes)
    // then clone
    try {
      let statusBar = document.getElementById('statusBar');
      statusBar.innerHTML = 'Preparing to load from ' + this.providerType + '...';
      setProgressBar(3); // imaginary progress to show that we are doing something
      let stats = await pfs.stat(this.directory);
      // directory exists
      // TODO safety dance: check if changes have been made, give user option to commit, etc.
      console.log('directory exists', this.directory, stats);
      // delete the directory
      return removeRecursively(this.directory);
    } catch (err) {
      if (err.code === 'ENOENT') {
        // directory does not exist, all is well
        console.log('directory does not exist, all is well');
      } else {
        // another error occurred...
        console.log('stat error', err);
        throw err;
      }
    }
  }

  async #doClone(url, branch) {
    // update branch
    this.branch = branch;
    // create directory
    console.log('creating directory', this.directory);
    return await pfs
      .mkdir(this.directory)
      .then(async () => {
        await pfs.stat(this.directory).then(async (stat) => {
          let cloneobj = {
            fs,
            http,
            url,
            dir: this.directory,
            ref: this.branch,
            corsProxy: '/proxy',
            singleBranch: false,
            onAuth: this.onAuth,
            onAuthFailure: () => {
              console.log('auth failure');
              return { cancel: true };
            },
            onAuthSuccess: () => {
              console.log('auth success');
            },
            onProgress: (progress) => {
              let statusBar = document.getElementById('statusBar');
              if ('total' in progress) {
                statusBar.innerHTML =
                  'Loading from ' +
                  this.providerType +
                  ': ' +
                  progress.phase +
                  ': ' +
                  progress.loaded +
                  ' / ' +
                  progress.total;
                setProgressBar((progress.loaded / progress.total) * 100);
              } else {
                statusBar.innerHTML = progress.phase + ': ' + progress.loaded;
                setProgressBar(90);
              }
            },
          };
          await git.clone(cloneobj);

          // update remote
          await git.deleteRemote({
            fs,
            dir: this.directory,
            remote: 'origin',
          });
          await git.addRemote({
            fs,
            dir: this.directory,
            remote: 'origin',
            url: url,
          });
          // if our headSha is set but does not match the new local head sha,
          // we are trying to restore a previous state and the remote has changed
          if (this.headSha && this.headSha !== (await this.getLocalHeadSha())) {
            this.remoteChangedDuringRestore = true;
          }
          this.headSha = await this.getLocalHeadSha();
          // poll for remote updates
          this.pollForRemoteUpdates();
        });
      })
      .catch((err) => {
        console.error("Couldn't clone repo", err);
        throw err;
      });
  }

  async clone(url = this.cloud.getCloneURL(), branch = this.branch) {
    // run the clone process:
    // first run #prepareClone to check if the directory exists and delete it if it does
    // then run #doClone to actually clone the repo
    // note: ensure both functions are run before returning.
    // If a clone is already in flight, join it instead of starting a competing one:
    // a second #prepareClone would delete the directory out from under the first,
    // and concurrent worktree writes mid-clone abort checkout with
    // CheckoutConflictError (leaving HEAD dangling at the init default, refs/heads/master).
    if (this.clonePromise) {
      return await this.clonePromise;
    }
    this.clonePromise = (async () => {
      try {
        await this.#prepareClone(url, branch);
        await this.#doClone(url, branch);
      } finally {
        // clear on success and failure alike, so a later retry can start a fresh clone
        this.clonePromise = null;
      }
    })();
    return await this.clonePromise;
  }

  async awaitClone() {
    // wait for any in-flight clone to settle before touching the git filesystem.
    // Rejects with the clone error if the clone failed, so callers surface it
    // instead of operating on a half-cloned repository.
    if (this.clonePromise) {
      await this.clonePromise;
    }
  }

  async getBranch() {
    return await git.currentBranch({
      fs,
      dir: this.directory,
    });
  }

  async getRemote() {
    console.log('getRemote(), git: ', git, 'dir: ', this.directory, 'fs: ', fs);
    const remote = await git.listRemotes({ fs, dir: this.directory });
    if (remote && remote.length > 0) {
      console.log('getRemote(), remote: ', remote);
      const remoteUrl = remote[0].url;
      console.log('getRemote(), remoteUrl: ', remoteUrl);
      if (remoteUrl) {
        switch (this.providerType) {
          // TODO check these, they are imagined by copilot
          // particularly, they should use the provider in the URI
          case 'github':
            return remoteUrl.match(/github.com\/([^/]+\/.+)/)[1];
          case 'gitlab':
            return remoteUrl.match(/gitlab.com\/([^/]+\/.+)/)[1];
          case 'bitbucket':
            return remoteUrl.match(/bitbucket.org\/([^/]+\/.+)/)[1];
          case 'codeberg':
            return remoteUrl.match(/codeberg.org\/([^/]+\/.+)/)[1];
          default:
            throw new Error('Unknown provider');
        }
      }
    }
  }

  async getLocalHeadSha() {
    return await git
      .resolveRef({
        fs,
        dir: this.directory,
        ref: 'HEAD',
      })
      .catch((err) => {
        console.error('getLocalHeadSha error', err);
        throw err;
      });
  }

  async getRemoteHeadSha() {
    return await git
      .resolveRef({
        fs,
        dir: this.directory,
        ref: 'refs/remotes/origin/' + this.branch,
      })
      .catch((err) => {
        console.error('getRemoteHeadSha error', err);
        throw err;
      });
  }

  async getRepoSize(repo = this.repo) {
    // use the cloud client to query the size of the specified repo
    return await this.cloud.getRepoSize(repo);
  }

  getRepoFromCloneURL(cloneUrl) {
    // use the cloud client to query the repo from the clone url\
    return this.cloud.getRepoFromCloneURL(cloneUrl);
  }

  async createBranch(commitMsg) {
    // create a new branch, commiting and pushing changes to it:
    // first, generate a new branch name like this.username + number
    // where number is the next unused number for this.username
    let branches = await this.listBranches();
    let author = await this.cloud.getAuthor();
    let username = author.username;
    console.log('creating branch for user', username);
    // search for branches that start with username
    let userBranches = branches.filter((branch) => branch.startsWith(username + '-'));
    console.log('userBranches', userBranches);
    // find the highest number
    let highest = 0;
    userBranches.forEach((branch) => {
      console.log('considering', branch);
      let num = parseInt(branch.substring(username.length + 1));
      if (num && num > highest) {
        highest = num;
      }
    });
    let branch = username + '-' + (highest + 1);
    // then create the branch locally
    await git.branch({ fs, dir: this.directory, ref: branch });
    // update the branch in the gm object
    this.branch = branch;
    // commit to the new branch
    await this.commit(commitMsg);
    // check out the branch
    await this.checkout();
    // then push the branch to the remote
    await this.push();
    this.headSha = await this.getLocalHeadSha();
    return branch;
  }

  async pull() {
    // pull is actually a fetch and merge, so need author info.
    // NOTE: errors are surfaced to the caller (previously they were silently swallowed,
    // which left refs/remotes/origin/<branch> stale and made remoteChangesExist() misfire
    // the "remote has changed" modal on the next commit - see issue #185). Callers decide
    // how to handle a failed pull (e.g. onRemoteUpdate keeps the '!' indicator; push()
    // tolerates it because the tracking ref is already correct after a successful push).
    await this.awaitClone();
    let author = await this.cloud.getAuthor();
    await git.pull({
      fs,
      http,
      dir: this.directory,
      onAuth: this.onAuth,
      onAuthFailure: () => {
        console.log('auth failure');
        return { cancel: true };
      },
      onAuthSuccess: () => {
        console.log('auth success');
      },
      ref: this.branch,
      remote: 'origin',
      singleBranch: true,
      author,
    });
    this.headSha = await this.getLocalHeadSha();
  }

  async push() {
    await this.awaitClone();
    await git.push({
      fs,
      http,
      dir: this.directory,
      onAuth: this.onAuth,
      onAuthFailure: () => {
        console.log('auth failure');
        return { cancel: true };
      },
      onAuthSuccess: () => {
        console.log('auth success');
      },
      ref: this.branch,
      remoteRef: 'refs/heads/' + this.branch,
    });
    // isomorphic-git's push does NOT advance the local remote-tracking ref, so set it
    // explicitly to the just-pushed HEAD. A successful push fast-forwards the remote
    // branch to our HEAD, so this is the correct new value. Previously the follow-up
    // pull() was the only thing that updated the tracking ref, and if it failed (e.g.
    // HTTP 429, see issue #185) the ref was left stale and remoteChangesExist() then
    // misfired the "remote has changed" modal on the next commit.
    const headSha = await this.getLocalHeadSha();
    await git.writeRef({
      fs,
      dir: this.directory,
      ref: 'refs/remotes/origin/' + this.branch,
      value: headSha,
      force: true,
    });
    this.headSha = headSha;
    // Try to integrate any concurrent remote changes, but a failure here must not fail
    // the commit: the push already succeeded and the tracking ref is now up to date.
    try {
      await this.pull();
    } catch (err) {
      console.warn('Post-push pull failed; push succeeded and tracking ref is up to date: ', err);
    }
  }

  async add() {
    let path = this.filepath;
    if (path.startsWith('/')) {
      path = path.substring(1);
    }
    console.log('add', this.filepath, path, this.directory);
    if (path) {
      await git.add({
        fs,
        dir: this.directory,
        filepath: path,
      });
    } else {
      console.log('git-manager: add() called with no path');
    }
  }

  async commit(message) {
    await this.awaitClone();
    await this.add(this.filepath);
    await git.commit({
      fs,
      dir: this.directory,
      author: await this.cloud.getAuthor(),
      ref: this.branch,
      message: message,
    });
    this.headSha = await this.getLocalHeadSha();
  }

  async status(path = this.filepath) {
    if (path.startsWith('/')) {
      path = path.substring(1);
    }
    return await git.status({
      fs,
      dir: this.directory,
      filepath: path,
    });
  }

  async hasUncommittedChanges() {
    try {
      const matrix = await git.statusMatrix({
        fs,
        dir: this.directory,
        ref: this.branch,
      });
      return matrix.some(([, head, workdir, stage]) => head !== workdir || workdir !== stage);
    } catch (err) {
      console.warn('git-manager: could not determine uncommitted changes', err);
      return false;
    }
  }

  async fileChanged(path = this.filepath, status) {
    let fileChanged;
    if (!status) {
      status = await this.status(path);
    }
    if (status === 'absent') {
      // file does not exist, probably because we haven't clone it yet
      // therefore, we rely on what we know from storage
      if (storage && !storage.override) {
        fileChanged = storage.fileChanged;
      }
    } else {
      fileChanged = status !== 'unmodified';
    }
    if (storage && !storage.override) {
      storage.fileChanged = fileChanged;
    }
    return fileChanged;
  }

  async readFile(path = this.filepath) {
    try {
      let content;
      // remove leading slash if present
      if (path.startsWith('/')) {
        path = path.substring(1);
      }
      if (isBlobUri(path)) {
        //  content = await pfs.readFile(this.directory + '/' + path, { encoding: null });
        // determine current commit oid
        console.log('reading blob file', this.directory + '/' + path);
        let oid = await git.resolveRef({
          fs,
          dir: this.directory,
          ref: this.branch,
        });
        // read the file at the current commit
        content = await git.readBlob({
          fs,
          dir: this.directory,
          oid: oid,
          filepath: path,
        });
        content = content.blob.buffer;
        return content;
      } else {
        console.log('reading file', this.directory + '/' + path);
        content = await pfs.readFile(this.directory + '/' + path, 'utf8');
        return content;
      }
    } catch (err) {
      console.error('readFile error', err);
      // TODO let the user know that the file does not exist
      throw err;
    }
  }

  /**
   * Reads a file as it is in the last commit of the local clone (HEAD), together
   * with some information on that commit (for the compare view, compare-view.js)
   * @param {string} path
   * @returns {Promise<{content: string, oid: string, message: string, timestamp: number}>}
   * rejects if the file is not part of that commit (e.g., a file not yet committed)
   */
  async readFileAtHead(path = this.filepath) {
    await this.awaitClone();
    if (path.startsWith('/')) {
      path = path.substring(1);
    }
    const oid = await git.resolveRef({ fs, dir: this.directory, ref: 'HEAD' });
    const { blob } = await git.readBlob({ fs, dir: this.directory, oid, filepath: path });
    const { commit } = await git.readCommit({ fs, dir: this.directory, oid });
    return {
      content: new TextDecoder('utf-8').decode(blob),
      oid,
      message: commit.message,
      timestamp: commit.author.timestamp, // seconds since epoch
    };
  } // readFileAtHead()

  async readDir(path = this.filepath.substring(0, this.filepath.lastIndexOf('/'))) {
    // defaults to reading containing dir of current filepath if no path is provided
    // ensure path has a leading slash
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    return await pfs.readdir(this.directory + path);
  }

  async readLog(path = '', since = '') {
    return this.cloud.getCommits(this.repo, this.branch, path, since);
  }

  async directlyReadFileContents(rawUri) {
    return this.cloud
      .fetchFileContents(rawUri)
      .then((res) => {
        // if image or blob, read base64 encoding
        // otherwise read text
        if (isImageUri(rawUri) || isBlobUri(rawUri)) {
          return res.blob();
        } else {
          return res.text();
        }
      })
      .then((data) => {
        if (typeof data === 'string') {
          return new Promise((resolve) => resolve(data));
        } else {
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              let result = reader.result;
              if (typeof result == 'string') {
                // result is a dataUrl; replace default raw github content-type with correct one for resource
                result = this.cloud.replaceContentType(rawUri, result);
              }
              resolve(result);
            };
            if (isBlobUri(rawUri)) {
              reader.readAsArrayBuffer(data);
            } else {
              // image - read as data URL to allow inline embedding
              reader.readAsDataURL(data);
            }
          });
        }
      });
  }

  async listBranches() {
    return await git.listBranches({
      fs,
      dir: this.directory,
    });
  }

  async listContents(path = this.filepath) {
    // use the cloud client to fetch the contents of the current repository and branch
    return await this.cloud.getFiles(this.repo, this.branch, path);
  }

  async pfsDirExists() {
    // check whether there is a directory in the pfs at this.directory
    try {
      let stat = await pfs.stat(this.directory);
      console.log('pfsDirExists() directory, stat:', this.directory, stat);
      return stat.isDirectory();
    } catch (err) {
      if (err.code === 'ENOENT') {
        return false;
      } else {
        throw err;
      }
    }
  }

  async isDir(path = this.filepath) {
    // check if a path in the repo is a directory
    // only necessary if information not available from cloud provider
    return (await pfs.stat(this.directory + '/' + path)).type === 'dir';
  }

  async writeAndReturnStatus(content, path = this.filepath) {
    // ensure that path has a leading slash
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    // wait for any in-flight clone first: the existence check below cannot tell a
    // completed clone from a half-finished one, and writing into the worktree between
    // clone's fetch and checkout phases aborts the checkout (CheckoutConflictError)
    await this.awaitClone();
    // ensure that we have cloned the repo
    if (!(await this.pfsDirExists())) {
      console.log('repo not cloned, cloning');
      return await this.clone().then(async () => {
        console.log('attempting to write to', this.directory + path);
        await pfs.writeFile(this.directory + path, content, 'utf8');
        return await this.status(path);
      });
    } else {
      console.log('attempting to write directly to', this.directory + path);
      await pfs.writeFile(this.directory + path, content, 'utf8');
      return await this.status();
    }
  }

  async fork(callback, forkTo) {
    return await this.cloud.fork(callback, forkTo);
  }

  async ensureBranchSyncedOnFork(upstreamRepo, branch = this.branch) {
    return await this.cloud.ensureBranchSyncedOnFork(upstreamRepo, branch);
  }

  async getAuthor() {
    return await this.cloud.getAuthor();
  }

  async getBranches(per_page, page, repo) {
    return await this.cloud.getBranches(per_page, page, repo);
  }

  async getRepos(per_page, page) {
    return await this.cloud.getRepos(per_page, page);
  }

  async getOrgs() {
    return await this.cloud.getOrgs();
  }

  async getSpecifiedUserOrgRepos(userOrg, per_page, page) {
    return await this.cloud.getSpecifiedUserOrgRepos(userOrg, per_page, page);
  }

  getRawURL(repo = this.repo) {
    return this.cloud.getRawURL();
  }

  async createPR(branch) {
    return await this.cloud.createPR(branch);
  }

  async getWorkflow(wfPath) {
    return await this.cloud.getWorkflow(wfPath);
  }

  async getWorkflowRun(wfUri) {
    return await this.cloud.getWorkflowRun(wfUri);
  }

  async getWorkflowJobs(runId) {
    return await this.cloud.getWorkflowJobs(runId);
  }

  async getWorkflowJobLogs(jobId) {
    return await this.cloud.getWorkflowJobLogs(jobId);
  }

  async cancelWorkflowRun(runId) {
    return await this.cloud.cancelWorkflowRun(runId);
  }

  async getWorkflowInputs(path) {
    return await this.cloud.getWorkflowInputs(path);
  }

  async getActionWorkflowsList(path) {
    return await this.cloud.getActionWorkflowsList(path);
  }

  async requestActionWorkflowRun(wfId, inputs) {
    return await this.cloud.requestActionWorkflowRun(wfId, inputs);
  }

  async awaitActionWorkflowStart(workflowId, dispatchTime) {
    return await this.cloud.awaitActionWorkflowStart(workflowId, dispatchTime);
  }

  async awaitActionWorkflowCompletion(workflowId, runStartAt = null, dispatchTime = null, runUrl = null) {
    return await this.cloud.awaitActionWorkflowCompletion(workflowId, runStartAt, dispatchTime, runUrl);
  }
}

// function removeRecursively:
// recursively remove a directory and its contents

async function removeRecursively(path) {
  console.log('removing recursively: ', path);
  // Check if the path exists and is a directory
  let stat = await pfs.stat(path);
  if (stat.isDirectory()) {
    let files = await pfs.readdir(path);
    // Loop over each file or subdirectory
    let promises = [];
    for (let file of files) {
      let fullPath = `${path}/${file}`;
      promises.push(removeRecursively(fullPath));
    }
    // After all files/subdirectories are removed, remove the directory itself
    console.log('Promises: ', promises);
    await Promise.all(promises);
    console.log(`Removing Directory '${path}'`);
    return pfs.rmdir(path);
  } else {
    // If it's a file, delete it
    console.log(`Deleting file '${path}'`);
    return pfs.unlink(path);
  }
} // removeRecursively()

// helper functions to determine the type of a URI

function isImageUri(uri) {
  // images
  const imgSuffices = ['gif', 'jpg', 'jpeg', 'png', 'tif', 'tif', 'webp'];
  return isUriWithSuffix(uri, imgSuffices);
} // isImageUri()

function isBlobUri(uri) {
  // binary objects (currently: compressed musicxml files)
  const blobSuffices = ['mxl', 'zip', 'ft2', 'ft3'];
  return isUriWithSuffix(uri, blobSuffices);
} // isBlobUri()

function isUriWithSuffix(uri, suffices) {
  // return true if uri has a suffix and it matches one of the provided ones (case-insensitively)
  const suffix = uri.substring(uri.lastIndexOf('.') + 1);
  return suffices.filter((s) => suffix.localeCompare(s, undefined, { sensitivity: 'base' }) == 0).length;
} // isUriWithSuffix()
