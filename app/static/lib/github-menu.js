import { forkRepository, forkRepositoryCancel } from './fork-repository.js';
import { isLetsEncodeMode, renderLetsEncodeMenu, setLetsEncodeUser } from './lets-encode.js';
import {
  cm,
  fileChanged,
  fileLocationType,
  generateUrl,
  gm, // git manager instance
  handleEncoding,
  isMEI,
  log,
  meiFileLocation,
  meiFileName,
  openUrlFetch,
  setFileChangedState,
  setFileLocationType,
  setMeiFileInfo,
  setStandoffAnnotationEnabledStatus,
  storage,
  translator,
  updateFileStatusDisplay,
  updateGithubInLocalStorage,
  v,
} from './main.js';
import * as icon from './../css/icons.js';
import { closeCompareView, openCompareView } from './compare-view.js';

const GHAStartMarker = '---START_USER_MESSAGE---';
const GHAEndMarker = '---END_USER_MESSAGE---';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const ghActionsInputSetters = [
  {
    id: 'githubActionsInputSetterFilepath',
    icon: icon.fileCode,
    func: (gm) => {
      return gm.filepath.substr(1);
    },
  },
  {
    id: 'githubActionsInputSetterSelection',
    icon: icon.projectTemplate,
    func: () => {
      return v.selectedElements;
    },
  },
];

export function fillWorkpackageConfigParams(paramsContainer, jsonResponse) {
  if (!paramsContainer) return;
  paramsContainer.innerHTML = '';
  console.log('Filling workpackage config params with: ', jsonResponse);
  if (!jsonResponse) return;
  if (!Array.isArray(jsonResponse) || jsonResponse.length === 0) {
    paramsContainer.innerHTML =
      '<div class="warn">' + translator.lang.githubActionsWorkpackageConfigInvalidResponse.text + '</div>';
  }
  // build a workpackage selection dropdown, using 'label' property of each item
  const select = document.createElement('select');
  jsonResponse = jsonResponse.filter((item) => 'userFacing' in item && item.userFacing == true);
  jsonResponse.forEach((param, ix) => {
    const option = document.createElement('option');
    option.value = param.id;
    option.innerText = param.label ? param.label : `Workpackage ${ix + 1}`;
    select.appendChild(option);
  });
  paramsContainer.appendChild(select);

  const workpackageDescription = document.createElement('p');
  workpackageDescription.classList.add('githubActionsWorkpackageDescription');
  paramsContainer.appendChild(workpackageDescription);

  const workpackageParamList = document.createElement('div');
  workpackageParamList.classList.add('githubActionsWorkpackageParamList');
  paramsContainer.appendChild(workpackageParamList);

  const renderParamList = (wp_id) => {
    console.log('Selected workpackage index: ', wp_id);
    workpackageParamList.innerHTML = '';
    const selected = jsonResponse.filter((item) => item.id === wp_id)[0];
    if (!selected || !('params' in selected)) {
      console.log('Problem with selected workpackage: ', selected, jsonResponse, wp_id);
      workpackageParamList.innerHTML =
        '<div class="warn">' + translator.lang.githubActionsWorkpackageConfigInvalidResponse.text + '</div>';
      workpackageDescription.innerText = '';
      return;
    }
    workpackageDescription.innerText = selected.description || '';
    select.dataset.workpackageJson = JSON.stringify(selected);
    Object.keys(selected.params).forEach((p) => {
      const cfg = generateGithubActionsParamConfig(selected.params, p, true);
      workpackageParamList.appendChild(cfg);
    });
  };

  select.addEventListener('change', () => renderParamList(select.value));
  renderParamList(select.value);
}

const REPO_SIZE_WARNING_THRESHOLD = 100 * 1024; // 100MB; consider making this a user setting

function forkRepo() {
  forkRepository(gm);
}

export async function forkRepoClicked() {
  // inputRepoOverride is used to supply a repository via the forkAndOpen (?fork parameter) path
  let inputName = document.getElementById('forkRepositoryInputName').value;
  let inputRepo = document.getElementById('forkRepositoryInputRepo').value;
  let inputRepoOverride = document.getElementById('forkRepositoryInputRepoOverride').value;
  let inputBranchOverride = document.getElementById('forkRepositoryInputBranchOverride').value;
  let inputFilepathOverride = document.getElementById('forkRepositoryInputFilepathOverride').value;
  let forkRepositoryStatus = Array.from(document.getElementsByClassName('forkRepositoryStatus'));
  let forkRepositoryToSelector = document.querySelector('#forkRepositoryToSelector');
  if (inputName && (inputRepo || inputRepoOverride)) {
    inputRepo = inputRepoOverride ? inputRepoOverride : inputRepo;
    let githubRepo = `${inputName}/${inputRepo}`;
    gm.repo = githubRepo;
    Array.from(document.getElementsByClassName('forkRepoGithubLogo')).forEach((l) => l.classList.add('clockwise'));
    // disable fork modal buttons while the fork is in flight
    const forkModalButtons = ['forkAndOpenButton', 'forkAndOpenCancel', 'forkRepositoryButton', 'forkRepositoryCancel']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    forkModalButtons.forEach((b) => (b.disabled = true));
    console.log('Forking repo: ', githubRepo, gm);
    await gm
      .fork(async () => {
        forkRepositoryStatus.forEach((s) => {
          s.classList.remove('warn');
          s.innerHTML = '';
        });
        fillInRepoBranches();
        forkRepositoryCancel();
        if (inputRepoOverride && inputBranchOverride && inputFilepathOverride) {
          // forkAndOpen path: directly switch to specified branch and open file
          gm.branch = inputBranchOverride;
          const _filepath = inputFilepathOverride.substring(0, inputFilepathOverride.lastIndexOf('/') + 1);
          const _file = inputFilepathOverride.substring(inputFilepathOverride.lastIndexOf('/') + 1);
          gm.filepath = _filepath;
          // n.b. no setMeiFileInfo() here: loadFile() calls it with the same values
          // once the clone is done; setting meiFileLocation to a repo name while
          // fileLocationType still says 'url' crashes facsimile redraws in between
          // a pre-existing fork may lack the requested branch (created upstream
          // after forking) or trail behind it (e.g. missing a file added
          // upstream later); create or sync the branch on the fork before cloning
          try {
            await gm.ensureBranchSyncedOnFork(githubRepo, gm.branch);
          } catch (e) {
            console.warn("Couldn't create branch " + gm.branch + ' on fork ' + gm.repo + ': ', e);
            document.getElementById('GithubLogo').classList.remove('clockwise');
            v.showAlert(translator.lang.forkBranchMissingError.text + ': ' + gm.branch);
            return;
          }
          // clone and load the file
          await checkAndClone(_file, gm.cloud.getCloneURL(), gm.branch);
        }
      }, forkRepositoryToSelector.value)
      .catch((e) => {
        forkRepositoryStatus.forEach((s) => {
          s.classList.add('warn');
          s.innerHTML = translator.lang.forkError.text;
          if (typeof e === 'object' && 'status' in e) {
            s.innerHTML = e.status + ' ' + e.statusText;
            if (e.status !== 404) {
              e.json().then((err) => {
                if ('message' in err) s.innerHTML += '. Github message: <i>' + err.message + '</i>';
              });
            }
          }
        });
      })
      .finally(async () => {
        document.getElementById('GithubLogo').classList.remove('clockwise');
        Array.from(document.getElementsByClassName('forkRepoGithubLogo')).forEach((l) =>
          l.classList.remove('clockwise')
        );
        forkModalButtons.forEach((b) => (b.disabled = false));
        document.getElementById('forkRepositoryInputRepoOverride').value = '';
        document.getElementById('forkRepositoryInputBranchOverride').value = '';
        document.getElementById('forkRepositoryInputFilepathOverride').value = '';
      });
  }
} // forkRepoClicked()

function forkRepoCancelClicked() {
  let menuList = document.querySelectorAll('.dropdownContent');
  menuList.forEach((e) => e.classList.remove('show'));
  forkRepositoryCancel();
} // forkRepoCancelClicked()

function repoHeaderClicked() {
  gm.filepath = '';
  refreshGithubMenu(); // reopen
  let githubMenu = document.getElementById('GithubMenu');
  githubMenu.classList.add('forceShow');
  githubMenu.classList.add('show');
} // repoHeaderClicked()

function selectBranchClicked(ev) {
  gm.filepath = '';
  fillInRepoBranches(ev.target);
} // selectBranchClicked()

function contentsHeaderClicked(ev) {
  // strip trailing slash (in case our filepath is a subdir)
  if (gm.filepath.endsWith('/')) gm.filepath = gm.filepath.substring(0, gm.filepath.length - 1);
  //  retreat to previous slash (back one directory level)
  gm.filepath = gm.filepath.substring(0, gm.filepath.lastIndexOf('/') + 1);
  // if we've retreated past the root dir, restore it
  gm.filepath = gm.filepath.length === 0 ? '/' : gm.filepath;
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  githubLoadingIndicator.classList.add('clockwise');
  fillInBranchContents(ev);
  githubLoadingIndicator.classList.remove('clockwise');
} // contentsHeaderClicked()

async function userRepoClicked(ev) {
  // re-init github object with selected repo
  gm.repo = ev.target.innerText;
  const per_page = 100;
  const page = 1;
  const repoBranches = await gm.getBranches(per_page, page);
  if (repoBranches.length === 1) {
    // skip branch menu if only one branch
    gm.branch = repoBranches[0].name;
    gm.filepath = '/';
    fillInBranchContents(ev);
  } else {
    fillInRepoBranches(ev, repoBranches);
  }
} // userRepoClicked()

async function repoBranchClicked(ev) {
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  gm.filepath = '/';
  gm.branch = ev.target.innerText;
  githubLoadingIndicator.classList.add('clockwise');
  fillInBranchContents(ev);
  githubLoadingIndicator.classList.remove('clockwise');
} // repoBranchClicked()

function branchContentsDirClicked(ev) {
  console.log('branchContentsDirClicked()');
  let target = ev.target;
  if (!target.classList.contains('filepath')) {
    // if user hasn't clicked directly on the filepath <span>, drill down to it
    target = target.querySelector('.filepath');
  }
  if (gm.filepath.endsWith('/')) {
    gm.filepath += target.innerText + '/';
  } else {
    gm.filepath += '/' + target.innerText + '/';
  }
  fillInBranchContents(ev);
} // branchContentsDirClicked()

function branchContentsFileClicked(ev) {
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  // load the file into the editor
  // first, check whether the pfs directory corresponding to the provider has already been cloned; if not, clone it.
  // 1. check if pfs has a directory for the provider
  gm.pfsDirExists().then(async (exists) => {
    if (!exists) {
      // console.log('DECISION: 1');
      // console.log('pfsDirExists() returned false');
      // 2. if not, clone the repo
      githubLoadingIndicator.classList.add('clockwise'); // removed by loadFile()
      await checkAndClone(ev.target.innerText);
      /*
        .clone()
        .then(() => {
          console.log('menu: clone() completed, doing load file');
          // 3. read the file
          loadFile(ev.target.innerText);
        })
        .catch((e) => {
          showCloneErrorAlert(e, gm.filepath + ev.target.innerText);
        });
      */
    } else {
      // console.log('DECISION: 2');
      // 2a. if it does, check the repo is the same as the one we want to load
      gm.getRemote().then(async (remote) => {
        // console.log('DECISION: 3');
        // console.log('getRemote worked!', remote);
        if (!remote || remote !== gm.repo) {
          // console.log('DECISION: 4');
          // 3a. if not, clone the repo
          githubLoadingIndicator.classList.add('clockwise'); // removed by loadFile()
          await checkAndClone(ev.target.innerText);
          /*
            .then(() => {
              // 4. read the file
              loadFile(ev.target.innerText);
            })
            .catch((e) => {
              showCloneErrorAlert(e, gm.filepath + ev.target.innerText);
            });*/
        } else {
          // console.log('DECISION: 5');
          // 3b. if we already have the correct repo, check we're on the correct branch
          gm.getBranch().then(async (branch) => {
            if (branch !== gm.branch) {
              // console.log('DECISION: 6', branch, gm.branch);
              // 4a. if not, checkout the correct branch
              githubLoadingIndicator.classList.add('clockwise'); // removed by loadFile()
              await gm.checkout(branch).then(async () => {
                // console.log('menu: checkout() completed, branch now: ', await gm.getBranch());
                // console.log('menu: checkout() completed, files in repo now: ', await pfs.readdir(gm.directory));
                // 5. read the file
                loadFile(ev.target.innerText);
              });
            } else {
              // console.log('DECISION: 7');
              // 4b. if we're on the correct branch, read the file
              // TODO consider whether to force (or offer) a git pull here first
              loadFile(ev.target.innerText);
            }
          });
        }
      });
    }
  });
  document.getElementById('GithubMenu').classList.remove('forceShow');
} // branchContentsFileClicked()

function loadFile(fileName = '', clearBeforeLoading = true, ev = null) {
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  gm.filepath += fileName;
  console.debug(`${translator.lang.loadingFile.text}: https://github.com/${gm.repo}${gm.filepath}`);
  fillInBranchContents(ev);
  githubLoadingIndicator.classList.add('clockwise');
  console.log('loadFile(), before readFile(), gm.filepath: ', gm.filepath, 'directory: ', gm.directory);
  // resolves true once the file is in the editor, false if it could not be
  // read; callers that need to know when loading has finished (Let's Encode
  // mode, which holds an overlay up meanwhile) await it. Deliberately resolves
  // rather than rejects, so existing callers that ignore it cannot produce an
  // unhandled rejection.
  return gm.readFile()
    .then(async (content) => {
      githubLoadingIndicator.classList.remove('clockwise');
      cm.readOnly = false;
      document.getElementById('statusBar').innerText = translator.lang.loadingFromGithub.text + '...';
      v.allowCursorActivity = false;
      setMeiFileInfo(
        gm.filepath, // meiFileName
        gm.repo, // meiFileLocation
        gm.repo + ':' // meiFileLocationPrintable
      );
      // set location type together with the location itself, before handleEncoding()
      // triggers a render: a facsimile redraw arriving while meiFileLocation is a
      // repo name but fileLocationType still says 'url' crashes createImageName()
      setFileLocationType('github');
      handleEncoding(content, true, true, clearBeforeLoading); // retains current page and selection after commit
      setFileNameAfterLoad();
      updateFileStatusDisplay();
      setFileChangedState(await gm.fileChanged());
      // The editor content is now read from the current clone HEAD, so it is no longer
      // "restored stale content" - clear the latch. This is the general recovery path
      // (any file (re)load from HEAD), not just handlePullCompleted()'s !fileChanged case,
      // and lets a user trapped by a stale latch recover simply by reloading the file (#185).
      gm.remoteChangedDuringRestore = false;
      updateGithubInLocalStorage();
      setStandoffAnnotationEnabledStatus();
      fillInCommitLog('withRefresh');
      const fnStatus = document.getElementById('fileName');
      if (fnStatus) fnStatus.removeAttribute('contenteditable');
      v.allowCursorActivity = true;
      return true;
    })
    .catch((err) => {
      console.error("Couldn't read Github repo to fill in branch contents:", err);
      githubLoadingIndicator.classList.remove('clockwise');
      v.showAlert(translator.lang.loadFileError.text + ': ' + gm.filepath);
      return false;
    });
} // loadFile()

function onFileNameEdit(e) {
  setCommitUIEnabledStatus();
} // onFileNameEdit()

function onMessageInput(e) {
  e.target.classList.remove('warn');
  if (e.target.value === '') {
    document.getElementById('githubCommitButton').setAttribute('disabled', '');
  } else {
    document.getElementById('githubCommitButton').removeAttribute('disabled');
  }
} // onMessageInput()

/**
 * onRemoteUpdate
 * @description If the remote has been updated, indicate this using a '!' in the file status display
 * and change the commit button to a pull button
 */
export async function onRemoteUpdate() {
  let commitBtn = document.getElementById('githubCommitButton');
  if (!commitBtn) {
    // user no longer in commit mode
    // e.g., user has navigated away from the commit UI
    gm.stopPollingForRemoteUpdates();
    return;
  }
  console.log('Called onRemoteUpdate  ');
  // skip if no repository cloned
  let exists = await gm.pfsDirExists();
  console.log('onRemoteUpdate() pfsDirExists() returned: ', exists);
  if (!exists) {
    return;
  }
  // remote has been updated
  // indicate this using a '!' in the file status display
  // attempt a git pull
  const remoteChangedIndicator = document.getElementById('remoteFileChanged');
  if (remoteChangedIndicator) {
    remoteChangedIndicator.innerText = '!';
  }
  gm.pull()
    .then(() => {
      console.log('Pull successful, handling...');
      handlePullCompleted();
    })
    .catch((e) => {
      // pull failed
      // keep displaying the '!' indicator
      // clear the check remote timeout
      // user will be asked to fork-and-PR on commit
      gm.stopPollingForRemoteUpdates();
    });
}

function assignGithubMenuClickHandlers() {
  // This function is called repeatedly during runtime as the content of the
  // Github menu is dynamic. Therefore, we remove all event listeners below
  // before adding them, to avoid attaching multiple identical listeners.
  console.log('Assigning click handlers to Github menu items...');
  const githubMenu = document.getElementById('GithubMenu');
  if (githubMenu) {
    githubMenu.removeEventListener('mouseleave', (e) => e.target.classList.remove('forceShow'));
    githubMenu.addEventListener('mouseleave', (e) => e.target.classList.remove('forceShow'));
  }

  const githubLoadingIndicator = document.getElementById('GithubLogo');
  const logoutButton = document.getElementById('githubLogout');
  if (logoutButton) {
    logoutButton.removeEventListener('click', logoutFromGithub);
    logoutButton.addEventListener('click', logoutFromGithub);
  }
  const forkRepositoryElement = document.getElementById('forkRepository');
  if (forkRepositoryElement) {
    forkRepositoryElement.removeEventListener('click', forkRepo);
    forkRepositoryElement.addEventListener('click', forkRepo);
  }

  const forkRepositoryButton = document.getElementById('forkRepositoryButton');
  const forkRepositoryCancelButton = document.getElementById('forkRepositoryCancel');
  if (forkRepositoryButton) {
    forkRepositoryButton.removeEventListener('click', forkRepoClicked);
    forkRepositoryButton.addEventListener('click', forkRepoClicked);
  }

  if (forkRepositoryCancelButton) {
    forkRepositoryCancelButton.removeEventListener('click', forkRepoCancelClicked);
    forkRepositoryCancelButton.addEventListener('click', forkRepoCancelClicked);
  }

  const repoHeader = document.getElementById('selectRepository');
  if (repoHeader) {
    // on click, reload list of all repositories
    repoHeader.removeEventListener('click', repoHeaderClicked);
    repoHeader.addEventListener('click', repoHeaderClicked);
  }
  const selectBranch = document.getElementById('selectBranch');
  if (selectBranch) {
    // on click, reload list of branches for current repo
    selectBranch.removeEventListener('click', selectBranchClicked);
    selectBranch.addEventListener('click', selectBranchClicked);
  }
  const contentsHeader = document.getElementById('contentsHeader');
  if (contentsHeader) {
    // on click, move up one directory level in the branch contents
    contentsHeader.removeEventListener('click', contentsHeaderClicked);
    contentsHeader.addEventListener('click', contentsHeaderClicked);
  }
  Array.from(document.getElementsByClassName('userRepo')).forEach((e) => {
    e.removeEventListener('click', userRepoClicked);
    e.addEventListener('click', userRepoClicked);
  });
  Array.from(document.getElementsByClassName('repoBranch')).forEach((e) => {
    e.removeEventListener('click', repoBranchClicked);
    e.addEventListener('click', repoBranchClicked);
  });
  Array.from(document.getElementsByClassName('branchContents')).forEach((e) => {
    if (e.classList.contains('dir')) {
      // navigate directory
      e.removeEventListener('click', branchContentsDirClicked);
      e.addEventListener('click', branchContentsDirClicked);
    } else {
      // load file
      e.removeEventListener('click', branchContentsFileClicked);
      e.addEventListener('click', branchContentsFileClicked);
    }
  });
} // assignGithubMenuClickHandlers()

export async function fillInUserRepos(per_page = 100, page = 1) {
  const repos = await gm.getRepos(per_page, page);
  console.log('fillInUserRepos() got repos: ', repos);
  if (document.getElementById('selectBranch')) {
    // if user has navigated away wiew while we
    // were waiting for the user repos list, abandon it
    return;
  }
  let githubMenu = document.getElementById('GithubMenu');
  repos.forEach((repo) => {
    githubMenu.innerHTML += `<a class="userRepo" href="#">${escapeHtml(repo.full_name)}</a>`;
  });
  if (repos.length && repos.length === per_page) {
    // there may be more repos on the next page
    fillInUserRepos(per_page, page + 1);
  }
  // GitHub menu interactions
  assignGithubMenuClickHandlers();
} // fillInUserRepos()

export async function fillInRepoBranches(e, repoBranches) {
  if (!repoBranches) {
    const per_page = 100;
    const page = 1;
    repoBranches = await gm.getBranches(per_page, page);
  }
  console.log('fillInRepoBranches() got branches: ', repoBranches);
  let githubMenu = document.getElementById('GithubMenu');
  githubMenu.innerHTML = `
    <a id="githubLogout" href="#">${translator.lang.logOut.text}</a>
    <hr class="dropdownLine">
    <a id="selectRepository" href="#"><span class="btn icon inline-block-tight">${icon.arrowLeft}</span><span id="githubRepository">${translator.lang.githubRepository.text}</span>: ${escapeHtml(gm.repo)}</a>
    <hr class="dropdownLine">
    <a id="selectBranch" class="dropdownHead" href="#"><b>${translator.lang.selectBranch.text}:</b></a>
    `;
  Array.from(repoBranches).forEach((branch) => {
    githubMenu.innerHTML += `<a class="repoBranch" href="#">${escapeHtml(branch.name)}</a>`;
  });
  // GitHub menu interactions
  assignGithubMenuClickHandlers();
  v.setMenuColors();
} // fillInRepoBranches()

async function markFileName(fname) {
  // purpose: assign markers like "~1" before the suffix
  // to differentiate from existing files
  // e.g. "meifile.mei" => "myfile~1.mei"
  if (!fname.endsWith('.mei')) {
    console.warn('markFileName() called on non-mei suffix: ', fname);
  }
  const without = fname.substring(0, fname.lastIndexOf('.'));
  const match = without.match('(.*)~\\d+$');
  const unmarked = match ? match[1] : without;
  const containingDir = gm.filepath.substring(0, gm.filepath.lastIndexOf('/'));
  return gm.readDir(containingDir).then((dirListing) => {
    const prevMarked = dirListing.filter((file) => file.match(without + '~\\d+.mei$'));
    let marked;
    if (prevMarked.length) {
      // marks already exist in current tree, so use "~n" where n is
      // one bigger than the largest existing mark
      const prevMarkNums = prevMarked.map((f) => f.match(without + '~(\\d+).mei$')[1]);
      const n = Math.max(...prevMarkNums) + 1;
      marked = `${unmarked}~${n}.mei`;
    } else marked = `${unmarked}~1.mei`;
    return marked;
  });
} // markFileName()

async function proposeFileName(fname) {
  // if we're here, the original file wasn't MEI
  const suffixPos = fname.lastIndexOf('.');
  let suffix = '';
  let without = fname;
  let newname;
  let nameSpan = document.getElementById('commitFileName');
  const containingDir = gm.filepath.substring(0, gm.filepath.lastIndexOf('/'));
  gm.readDir(containingDir).then((dirListing) => {
    if (suffixPos > 0) {
      // there's a dot and it's not at the start of the name
      // => treat everything after it as the suffix
      without = fname.substring(0, suffixPos);
      suffix = fname.substring(suffixPos + 1);
    }
    if (suffix.toLowerCase() !== 'mei') {
      // see if we can get away with simply swapping suffix
      newname = without + '.mei';
      if (dirListing.includes(newname)) {
        // no we can't - so mark it to differentiate
        markFileName(newname).then((marked) => {
          nameSpan.innerText = marked;
          nameSpan.dispatchEvent(new Event('input'));
        });
      } else {
        nameSpan.innerText = newname;
        nameSpan.dispatchEvent(new Event('input'));
      }
    } else {
      // file was already (mis-)named (?) as ".mei"
      // propose adding a marker like "~1" to differentiate
      markFileName(fname).then((marked) => {
        nameSpan.innerText = marked;
        nameSpan.dispatchEvent(new Event('input'));
      });
    }
  });
} // proposeFileName()

export async function fillInBranchContents(e) {
  if (isLetsEncodeMode()) {
    // The volunteer is bound to one file on one branch. Browsing repositories,
    // branches or files here would leave "Complete task" armed over a different
    // encoding, so the task menu takes this menu's place entirely.
    renderLetsEncodeMenu(gm, doCommit);
    return;
  }
  // clone repo and read contents of branch
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  githubLoadingIndicator.classList.add('clockwise');
  // TODO handle > per_page files (similar to userRepos)
  let target = document.getElementById('contentsHeader');
  // remember gm state at request time: if it changes while listContents is in
  // flight (e.g. openUrlProcess() clearing branch/filepath), our response is
  // stale and rendering it would clobber the menu built for the new state
  const requestedRepo = gm.repo;
  const requestedBranch = gm.branch;
  const requestedFilepath = gm.filepath;
  gm.listContents(gm.filepath)
    .then(async (branchContents) => {
      if (gm.repo !== requestedRepo || gm.branch !== requestedBranch || gm.filepath !== requestedFilepath) {
        console.log('fillInBranchContents(): gm changed while listing contents, abandoning stale response');
        githubLoadingIndicator.classList.remove('clockwise');
        return;
      }
      console.log('fillInBranchContents() got contents: ', branchContents);
      let githubMenu = document.getElementById('GithubMenu');
      githubMenu.innerHTML = `
    <a id="githubLogout" href="#">${translator.lang.logOut.text}</a>
    <hr class="dropdownLine">
    <a id="selectRepository" href="#"><span class="btn icon inline-block-tight">${icon.arrowLeft}</span><span id="githubRepository">${translator.lang.githubRepository.text}</span>: ${escapeHtml(gm.repo)}</a>
    <hr class="dropdownLine">
    <a id="selectBranch" href="#"><span class="btn icon inline-block-tight">${icon.arrowLeft}</span><span id="githubBranch">${translator.lang.githubBranch.text}</span>: ${escapeHtml(gm.branch)}</a>
    <hr class="dropdownLine">
    <a id="contentsHeader" href="#"><span class="btn icon inline-block-tight filepath">${icon.arrowLeft}</span><span id="githubFilepath">${translator.lang.githubFilepath.text}</span>: <span class="filepath">${escapeHtml(gm.filepath)}</span></a>
    <div class="actionsContainer"><hr class="dropdownLine" class="actionsDivider" id="actionsDividerStart"></div>
    `;
      // request Githug Action workflows (if any) and handle them
      gm.getActionWorkflowsList().then((resp) => handleWorkflowsListReceived(resp));
      if (e) {
        branchContents.forEach(async (content) => {
          const isDir = content.type === 'dir';
          githubMenu.innerHTML +=
            `<a class="branchContents ${content.type}${isDir ? '' : ' closeOnClick'}" href="#">` +
            //  content.type === "dir" ? '<span class="btn icon icon-file-symlink-file inline-block-tight"></span>' : "" +
            `<span class="filepath${isDir ? '' : ' closeOnClick'}">${escapeHtml(content.name)}</span>${isDir ? '...' : ''}</a>`;
          assignGithubMenuClickHandlers();
        });
      } else {
        // Either User clicked file, or we're on forkAndOpen path, or restoring from local storage. Display commit interface
        if (gm.filepath) {
          setMeiFileInfo(
            gm.filepath, // meiFileName
            gm.repo, // meiFileLocation
            gm.repo + ':' // meiFileLocationPrintable
          );
        }
        if (storage.supported) {
          storage.fileLocationType = 'github';
        }

        const commitUI = document.createElement('div');
        commitUI.setAttribute('id', 'commitUI');

        const commitFileName = document.createElement('span');
        if (!isLetsEncodeMode()) {
          // In Let's Encode mode the campaign collects the encoding from the
          // path it handed us, so the file name must not drift: leave it fixed.
          commitFileName.setAttribute('contenteditable', '');
        }
        commitFileName.setAttribute('id', 'commitFileName');
        commitFileName.setAttribute('spellcheck', 'false');

        const commitFileNameEdit = document.createElement('div');
        commitFileNameEdit.setAttribute('id', 'commitFileNameEdit');
        commitFileNameEdit.innerHTML =
          '<span id="commitFileNameText">' + translator.lang.commitFileNameText.text + '</span>: ';
        commitFileNameEdit.appendChild(commitFileName);

        const commitMessageInput = document.createElement('input');
        commitMessageInput.setAttribute('type', 'text');
        commitMessageInput.setAttribute('id', 'commitMessageInput');
        commitMessageInput.setAttribute('placeholder', translator.lang.commitMessageInput.placeholder);
        commitMessageInput.classList.add('preventKeyBindings');
        const commitButton = document.createElement('input');
        commitButton.setAttribute('id', 'githubCommitButton');
        commitButton.setAttribute('type', 'button');
        commitButton.classList.add('closeOnClick');
        commitButton.removeEventListener('click', handleCommitButtonClicked);
        commitButton.addEventListener('click', handleCommitButtonClicked);
        commitUI.appendChild(commitFileNameEdit);
        commitUI.appendChild(commitMessageInput);
        commitUI.appendChild(commitButton);
        // shows the changes since the last commit (compare-view.js); labelled and
        // enabled by updateCompareViewControls(), via setFileChangedState() below
        const compareButton = document.createElement('input');
        compareButton.setAttribute('id', 'githubCompareButton');
        compareButton.setAttribute('type', 'button');
        compareButton.setAttribute('disabled', '');
        compareButton.classList.add('closeOnClick');
        compareButton.addEventListener('click', openCompareView);
        commitUI.appendChild(compareButton);
        githubMenu.appendChild(commitUI);
        setFileNameAfterLoad();
        setFileChangedState(await gm.fileChanged());
        commitMessageInput.removeEventListener('input', onMessageInput);
        commitMessageInput.addEventListener('input', onMessageInput);
        commitFileName.removeEventListener('input', onFileNameEdit);
        commitFileName.addEventListener('input', onFileNameEdit);

        // add "Report issue with encoding" link
        const reportIssue = document.createElement('input');
        reportIssue.setAttribute('type', 'button');
        reportIssue.id = 'reportIssueWithEncoding';
        reportIssue.value = translator.lang.reportIssueWithEncoding.value;
        reportIssue.addEventListener('click', () => {
          const openInMeiFriendUrl = `[${translator.lang.clickToOpenInMeiFriend.text}](${encodeURIComponent(
            generateUrl()
          )})`;
          // FIXME - make this work with isomorphic-git and all cloud providers
          const fullOpenIssueUrl = `https://github.com/${gm.repo}/issues/new?title=Issue+with+${encodeURIComponent(meiFileName)}&body=${openInMeiFriendUrl}`;
          window.open(fullOpenIssueUrl, '_blank');
        });
        const reportIssueDivider = document.createElement('hr');
        reportIssueDivider.classList.add('dropdownLine');
        commitUI.appendChild(reportIssueDivider);
        reportIssue.target = '_blank';
        commitUI.appendChild(reportIssue);
      }
      assignGithubMenuClickHandlers();
      fillInCommitLog('withRefresh');
      // GitHub menu interactions
      console.log('In fillInBranchContents, Assigning click handlers to Github menu items...');
      v.setMenuColors();
    })
    .catch((err) => {
      console.error("Couldn't read Github repo to fill in branch contents:", err);
      githubLoadingIndicator.classList.remove('clockwise');
    });
} // fillInBranchContents()

function showCloneErrorAlert(e) {
  // stop the loading spinner
  document.getElementById('GithubLogo').classList.remove('clockwise');
  let msg;
  /*
  if (typeof e === 'object' && 'name' in e && e.name === 'RepoTooLargeError') {
    let size = parseInt(e.message);
    // convert to KB to MB:
    size = Math.round(size / 1024).toFixed(2);
    msg = translator.lang.repoTooLargeError.text + ': ' + size + 'MB';
  } else {
    msg = translator.lang.cloneError.text;
  }*/
  msg = translator.lang.cloneError.text;
  v.showAlert(msg);
  /*
  v.showUserPrompt(msg, [
    {
      label: translator.lang.overrideCloneWithUrlCancel.text,
      event: () => {
        v.hideUserPrompt();
      },
    },
    {
      label: translator.lang.overrideCloneWithUrlOpen.text,
      event: async () => {
        // open the requested file via its raw URL
        let url = gm.getRawURL();
        // append file path, ensuring there's only one slash between the repo and the file path
        url += filepath.startsWith('/') ? filepath : '/' + filepath;
        openUrlFetch(new URL(url));
        v.hideUserPrompt();
      },
    },
  ]);*/
}

async function handleWorkflowsListReceived(resp) {
  const actionsDivider = document.getElementById('actionsDividerStart');
  const hasMatchingGithubEncoding = fileLocationType === 'github' && meiFileLocation === gm.repo;
  const disabledWorkflowTooltip =
    translator?.lang?.githubActionsDisabledTooltip?.text ||
    'Open an encoding from this repository to run GitHub Actions workflows.';
  const dirtyWorkflowTooltip =
    translator?.lang?.githubActionsDisabledDirtyTooltip?.text ||
    'Commit or discard your local changes to run GitHub Actions workflows.';
  const hasUncommittedChanges =
    typeof gm.hasUncommittedChanges === 'function' ? await gm.hasUncommittedChanges() : await gm.fileChanged();
  const disableForRepo = !hasMatchingGithubEncoding;
  const disableForDirty = hasMatchingGithubEncoding && hasUncommittedChanges;
  if (actionsDivider) {
    resp.forEach((wf) => {
      if (wf.state === 'active') {
        let workflowSpan = document.createElement('span');
        workflowSpan.id = 'gha_' + wf.id;
        workflowSpan.dataset.node_id = wf.node_id;
        workflowSpan.dataset.id = wf.id;
        workflowSpan.dataset.path = wf.path;
        workflowSpan.dataset.state = wf.state;
        workflowSpan.dataset.url = wf.url;
        workflowSpan.dataset.name = wf.name;
        workflowSpan.title = wf.url;
        workflowSpan.innerText = 'GH Action: ' + wf.name;
        workflowSpan.classList.add('inline-block-tight', 'workflow');
        let workflowSpanContainer = document.createElement('a');
        workflowSpanContainer.onclick = (e) => {
          if (
            workflowSpanContainer.classList.contains('workflow-disabled') ||
            workflowSpanContainer.getAttribute('aria-disabled') === 'true'
          ) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          handleClickGithubAction(e, gm);
        };
        if (disableForRepo || disableForDirty) {
          const tooltipText = disableForRepo ? disabledWorkflowTooltip : dirtyWorkflowTooltip;
          workflowSpanContainer.classList.add('workflow-disabled');
          workflowSpan.classList.add('disabled');
          workflowSpanContainer.setAttribute('aria-disabled', 'true');
          workflowSpanContainer.title = tooltipText;
          workflowSpan.title = tooltipText;
        }
        workflowSpanContainer.insertAdjacentElement('beforeend', workflowSpan);
        actionsDivider.insertAdjacentElement('afterend', workflowSpanContainer);
      } else {
        console.warn('Skipping inactive GitHub Actions workflow: ', wf);
      }
    });
    if (resp.length) {
      // add lower dividing line below final action
      let firstBranchContents = document.querySelector('.branchContents');
      if (firstBranchContents) {
        let actionsContentDivider = document.createElement('hr');
        actionsContentDivider.classList.add('dropdownLine');
        actionsContentDivider.classList.add('actionsDivider');
        firstBranchContents.insertAdjacentElement('beforebegin', actionsContentDivider);
      }
    }
    const actionsContainer = actionsDivider.parentElement;
    if (actionsContainer) {
      actionsContainer.classList.toggle('notAllowed', disableForRepo || disableForDirty);
    }
  }
  // show or hide GitHub actions depending on user preference
  v.setGithubActionsDisplay();
}

async function fillInCommitLog(refresh = false) {
  if (isLetsEncodeMode()) {
    // renderCommitLog() appends into #GithubMenu, which in Let's Encode mode
    // holds the task menu; the volunteer has no use for the branch's history.
    return;
  }
  if (refresh) {
    const githubLoadingIndicator = document.getElementById('GithubLogo');
    githubLoadingIndicator.classList.add('clockwise');
    gm.readLog()
      .then((log) => {
        githubLoadingIndicator.classList.remove('clockwise');
        renderCommitLog(log);
      })
      .catch((e) => {
        githubLoadingIndicator.classList.remove('clockwise');
        console.warn("Couldn't read github repo", e);
      });
  } else {
    renderCommitLog();
  }
} // fillInCommitLog()

export function renderCommitLog(gitlog) {
  let selectBranch = document.getElementById('selectBranch');
  console.log('renderCommitLog()', gitlog, selectBranch);
  if (!gitlog || !selectBranch) {
    // if user has navigated away from branch contents view while we
    // were waiting for the commit log, abandon it.
    return;
  }
  let logTable = document.getElementById('logTable');
  if (logTable) {
    // clear up previous logTable if it exists
    logTable.remove();
    document.getElementById('commitLogSeperator').remove();
  }
  logTable = document.createElement('table');
  logTable.setAttribute('id', 'logTable');
  let githubMenu = document.getElementById('GithubMenu');
  const headerRow = document.createElement('tr');
  headerRow.innerHTML = `<th id="githubDate">${translator.lang.githubDate.text}</th><th id="githubAuthor">${translator.lang.githubAuthor.text}</th><th id="githubMessage">${translator.lang.githubMessage.text}</th><th id="githubCommit">${translator.lang.githubCommit.text}</th>`;
  logTable.appendChild(headerRow);
  gitlog.forEach((c) => {
    const commitRow = document.createElement('tr');
    commitRow.innerHTML = `
      <td>${escapeHtml(c.commit.author.date)}</td>
      <td>${escapeHtml(c.commit.author.name)}</td>
      <td>${escapeHtml(c.commit.message)}</td>
      <td><a target="_blank" href="https://github.com/${escapeHtml(gm.repo)}/commits/${escapeHtml(c.sha)}">${escapeHtml(c.sha.slice(0, 8))}...</a></td>`;
    logTable.appendChild(commitRow);
  });
  const commitLogHeader = document.createElement('a');
  commitLogHeader.setAttribute('id', 'commitLogHeader');
  commitLogHeader.innerText = translator.lang.commitLog.text;
  const hr = document.createElement('hr');
  hr.classList.add('dropdownLine');
  hr.setAttribute('id', 'commitLogSeperator');
  githubMenu.appendChild(hr);
  githubMenu.appendChild(logTable);
} // renderCommitLog()

async function handleClickGithubAction(e, gm) {
  // FIXME - port to isomorphic-git and all cloud providers
  const overlay = document.getElementById('githubActionsOverlay');
  const header = document.getElementById('githubActionsHeading');
  const workflowName = document.getElementById('requestedWorkflowName');
  const statusMsg = document.getElementById('githubActionsStatus');
  const cancelBtn = document.getElementById('githubActionsCancelButton');
  const runBtn = document.getElementById('githubActionsRunButton');
  let ghLogo = document.getElementById('ghActionsLogo');
  if (!ghLogo) {
    // add gh logo to serve as workflow processing indicator (spinner)
    const ghLogoSpan = document.createElement('span');
    ghLogoSpan.innerHTML = icon.githubLogo;
    header.insertAdjacentElement('afterbegin', ghLogoSpan);
    ghLogo = ghLogoSpan.firstChild;
    ghLogo.setAttribute('id', 'ghActionsLogo');
  }
  let target = e.target;
  if (target.nodeName === 'A') {
    target = target.firstChild;
  }
  ghLogo.classList.add('clockwise');
  console.log('dataset: ', target.dataset);
  const initialContents = document.getElementById('githubActionsInitialContents');
  const inputContainerWrapper = document.getElementById('githubActionsInputConfigContainer');
  initialContents.style.display = '';
  document.getElementById('githubActionsUI')?.classList.add('githubActionsCentered');
  delete inputContainerWrapper.dataset.mode;
  if (inputContainerWrapper._configUrlObserver) {
    inputContainerWrapper._configUrlObserver.disconnect();
    delete inputContainerWrapper._configUrlObserver;
  }
  // clear children of inputContainerWrapper (don't just reset innerHTML, so we also clear event handlers)
  while (inputContainerWrapper.firstChild) {
    inputContainerWrapper.removeChild(inputContainerWrapper.firstChild);
  }
  gm.getWorkflowInputs(target.dataset.path)
    .then((wfInputsObj) => {
      if (!wfInputsObj || !wfInputsObj.inputs) {
        return;
      }
      const showWorkPackageUI = wfInputsObj.showWorkPackageUI;
      const inputs = wfInputsObj.inputs;
      const keys = Object.keys(inputs);
      workflowName.dataset.inputKeys = JSON.stringify(keys);
      if (!keys.length) return;

      inputContainerWrapper.dataset.mode = showWorkPackageUI ? 'workpackage' : 'generic';

      if (showWorkPackageUI) {
        const workpackageContainer = document.createElement('div');
        workpackageContainer.setAttribute('id', 'githubActionsWorkpackageContainer');
        const workpackageConfigParams = document.createElement('div');
        workpackageConfigParams.setAttribute('id', 'githubActionsWorkpackageConfigParams');
        workpackageContainer.appendChild(workpackageConfigParams);
        inputContainerWrapper.appendChild(workpackageContainer);

        const workpackageConfigUrlSetting = document.getElementById('supplyWorkpackageGithubActionsConfiguration');
        const renderWorkPackages = (resp) => {
          if (!resp) {
            workpackageConfigParams.innerHTML = '';
            return;
          }
          try {
            const parsed = JSON.parse(resp);
            let workPackages = parsed;
            if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.work_packages)) {
              workPackages = parsed.work_packages;
              workpackageConfigUrlSetting.dataset.centralRepository = parsed.central_repository || '';
              workpackageConfigUrlSetting.dataset.branch = parsed.branch || '';
              workpackageConfigUrlSetting.dataset.automationPath = parsed.automation_path || '';
            } else {
              delete workpackageConfigUrlSetting.dataset.centralRepository;
              delete workpackageConfigUrlSetting.dataset.branch;
              delete workpackageConfigUrlSetting.dataset.automationPath;
            }
            fillWorkpackageConfigParams(workpackageConfigParams, workPackages);
          } catch (err) {
            console.warn('githubActions workpackage config: could not parse data-json-response', err);
            workpackageConfigParams.innerHTML = '';
          }
        };

        const evaluateWorkpackageState = () => {
          if (!workpackageConfigUrlSetting || !workpackageConfigUrlSetting.value) return 'invalid';
          const resp = workpackageConfigUrlSetting.dataset.jsonResponse;
          if (resp) {
            try {
              const parsed = JSON.parse(resp);
              let workPackages = parsed;
              if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.work_packages)) {
                workPackages = parsed.work_packages;
              }
              if (Array.isArray(workPackages) && workPackages.some((item) => item && item.userFacing == true)) {
                return 'valid';
              }
            } catch {
              // fall through
            }
          }
          if (workpackageConfigUrlSetting.classList.contains('urlDoesNotResolve')) return 'invalid';
          return 'loading';
        };

        const updateUI = () => {
          const state = evaluateWorkpackageState();
          if (state === 'valid') {
            renderWorkPackages(workpackageConfigUrlSetting.dataset.jsonResponse);
          } else {
            workpackageConfigParams.innerHTML =
              state === 'invalid'
                ? '<p class="githubActionsRequiresWorkpackageMessage">' +
                  translator.lang.githubActionsRequiresWorkpackageDefinition.text +
                  '</p>'
                : '';
            if (workpackageConfigUrlSetting) {
              delete workpackageConfigUrlSetting.dataset.centralRepository;
              delete workpackageConfigUrlSetting.dataset.branch;
              delete workpackageConfigUrlSetting.dataset.automationPath;
            }
          }
          setRunButtonMode(state);
        };
        updateUI();
        if (workpackageConfigUrlSetting) {
          const configUrlObserver = new MutationObserver(updateUI);
          configUrlObserver.observe(workpackageConfigUrlSetting, {
            attributes: true,
            attributeFilter: ['data-json-response', 'class'],
          });
          inputContainerWrapper._configUrlObserver = configUrlObserver;
        }
      } else {
        const inputContainer = document.createElement('div');
        keys.forEach((k) => {
          const paramConfig = generateGithubActionsParamConfig(inputs, k);
          inputContainer.insertAdjacentElement('beforeend', paramConfig);
        });
        inputContainerWrapper.appendChild(inputContainer);
      }
    })
    .finally(() => {
      ghLogo.classList.remove('clockwise');
    });
  overlay.style.display = 'block';
  workflowName.innerText = target.dataset.name;
  workflowName.dataset.id = target.dataset.id;
  cancelBtn.onclick = () => {
    overlay.style.display = 'none';
    statusMsg.innerHTML = '';
  };
  const runWorkflow = () => {
    // Hide initial contents when workflow starts
    const initialContents = document.getElementById('githubActionsInitialContents');
    if (initialContents) initialContents.style.display = 'none';
    if (inputContainerWrapper.dataset.mode) {
      const isWorkpackage = inputContainerWrapper.dataset.mode === 'workpackage';
      // gather inputs:
      const specifiedInputs = {};
      inputContainerWrapper.querySelectorAll('.githubActionsInputField').forEach((i) => {
        specifiedInputs[i.dataset.input] = i.value;
      });
      // if we are in workpackage mode, we must repackage the inputs to the expected format
      let repackagedInputs;
      if (isWorkpackage) {
        try {
          repackagedInputs = {};
          repackagedInputs.parameters = JSON.stringify(specifiedInputs);
          let select = inputContainerWrapper.querySelector('select');
          let selectId = select.value;
          let selectText = select.options[select.selectedIndex].text;
          repackagedInputs.workpackage_id = selectId;
          repackagedInputs.workpackage_json = select.dataset.workpackageJson || '';
          let strippedPath = gm.filepath.startsWith('/') ? gm.filepath.substring(1) : gm.filepath;
          repackagedInputs.filepath = strippedPath;
          repackagedInputs.commit_message =
            'mei-friend: Used GitHub Action to apply ' + selectText + ' to ' + strippedPath;
          const customConfigUrlEl = document.getElementById('supplyWorkpackageGithubActionsConfiguration');
          if (customConfigUrlEl) {
            if (customConfigUrlEl.dataset.centralRepository) {
              repackagedInputs.central_repository = customConfigUrlEl.dataset.centralRepository;
            }
            if (customConfigUrlEl.dataset.branch) {
              repackagedInputs.branch = customConfigUrlEl.dataset.branch;
            }
            if (customConfigUrlEl.dataset.automationPath) {
              repackagedInputs.automation_path = customConfigUrlEl.dataset.automationPath;
            }
          }
        } catch (err) {
          console.error('Could not repackage custom GitHub Actions inputs: ', err);
          statusMsg.innerHTML = 'Error - could not repackage custom inputs (see console)';
          return;
        }
      }
      const waitingLinkText = translator?.lang?.githubActionsWaitingOpenLink?.text || 'Open workflow on GitHub';
      let progressInterval = null;
      let workflowFinished = false;
      let cancelRequested = false;
      let cancelInFlight = false;
      const extractJobSummary = (logText) => {
        if (!logText) return '';
        let startMarkerIx = logText.lastIndexOf(GHAStartMarker);
        let endMarkerIx = logText.lastIndexOf(GHAEndMarker);
        if (startMarkerIx !== -1 && endMarkerIx !== -1 && endMarkerIx > startMarkerIx) {
          let extractedText = logText.slice(startMarkerIx + GHAStartMarker.length, endMarkerIx).trim();
          // On each new line in extracted text, remove the first 29 characters (timestamp and space)
          extractedText = extractedText
            .split('\n')
            .map((line) => line.slice(29))
            .join('\n');
          return extractedText;
        }
        return translator.lang.githubActionsNoSummaryProvided.text;
      };
      const buildStepsSummary = (job) => {
        if (!job || !Array.isArray(job.steps)) return '';
        const lines = job.steps.map((s) => `${s.name}: ${s.conclusion || s.status || 'unknown'}`);
        return lines.join('\n');
      };
      const appendJobSummary = async (runId, loadingElementId = '') => {
        if (!runId) return;
        try {
          const jobsResp = await gm.getWorkflowJobs(runId);
          if (!jobsResp || !Array.isArray(jobsResp.jobs) || jobsResp.jobs.length === 0) return;
          const jobsSorted = jobsResp.jobs
            .slice()
            .sort(
              (a, b) => new Date(b.completed_at || b.started_at || 0) - new Date(a.completed_at || a.started_at || 0)
            );
          const job = jobsSorted[0];
          let summaryText = '';
          const logsResp = await gm.getWorkflowJobLogs(job.id);
          if (logsResp && logsResp.type === 'text') {
            summaryText = extractJobSummary(logsResp.text);
          }
          if (!summaryText) {
            summaryText = buildStepsSummary(job);
          }
          // Skip writing if the user has left the githubActionsUI while we were fetching
          if (summaryText && overlay.style.display !== 'none') {
            statusMsg.innerHTML += `<div id="githubActionsJobSummary"><pre>${escapeHtml(summaryText)}</pre></div>`;
          }
        } catch (err) {
          console.warn('Could not retrieve job summary', err);
        } finally {
          if (loadingElementId) {
            const loadingEl = document.getElementById(loadingElementId);
            if (loadingEl) loadingEl.remove();
          }
        }
      };
      const clearProgressInterval = () => {
        if (progressInterval) {
          clearInterval(progressInterval);
          progressInterval = null;
        }
      };
      const renderWaitingStatus = (linkUrl = '', progress = null, onCancel = null) => {
        if (workflowFinished) return;
        const showProgress = linkUrl && progress && !cancelRequested;
        const progressHtml = showProgress
          ? `<a href="${linkUrl}" target="_blank" rel="noopener"><progress max="${progress.total}" value="${progress.completed}"></progress></a>`
          : '';
        const cancelHtml =
          linkUrl && onCancel && !cancelRequested
            ? `<button id="githubActionsCancelRun" type="button">${translator.lang.githubActionsCancelButton.text}</button>`
            : '';
        const cancelingHtml = linkUrl && cancelRequested ? `<div class="githubActionsSummaryLoading"></div>` : '';
        const linkHtml = linkUrl ? `<a href="${linkUrl}" target="_blank" rel="noopener">${waitingLinkText}</a>` : '';
        statusMsg.innerHTML = `<span id="githubActionStatusMsgWaiting">${translator.lang.githubActionStatusMsgWaiting.text}</span>`;
        if (showProgress || cancelingHtml) {
          statusMsg.innerHTML += `<div class="githubActionsProgress">${progressHtml}${cancelHtml}${cancelingHtml}</div>`;
        }
        if (linkHtml) {
          statusMsg.innerHTML += `<div class="githubActionsProgressLink">${linkHtml}</div>`;
        }
        if (onCancel) {
          const cancelRunBtn = document.getElementById('githubActionsCancelRun');
          if (cancelRunBtn) {
            cancelRunBtn.onclick = async (ev) => {
              if (!ev?.isTrusted || cancelInFlight || cancelRequested) return;
              cancelInFlight = true;
              try {
                await onCancel();
              } finally {
                cancelInFlight = false;
              }
            };
          }
        }
      };
      renderWaitingStatus();
      cancelBtn.setAttribute('disabled', true);
      runBtn.setAttribute('disabled', true);
      ghLogo.classList.add('clockwise');
      const actionInputs = repackagedInputs ? repackagedInputs : specifiedInputs;
      console.log('Requesting workflow run ' + workflowName.dataset.id + ' with inputs: ', actionInputs);
      gm.requestActionWorkflowRun(workflowName.dataset.id, actionInputs)
        .then((workflowRunResp) => {
          console.log('Got workflow run response: ', workflowRunResp);
          const dispatchTime = workflowRunResp?.dispatchTime || new Date().toISOString();
          console.log('Dispatch time for workflow run:', dispatchTime);
          if (workflowRunResp.status >= 400) {
            // error
            statusMsg.innerHTML = `<span id="githubActionStatusMsgFailure">${translator.lang.githubActionStatusMsgFailure.text}</span>: <a href="${workflowRunResp.body.documentation_url}" target="_blank">${workflowRunResp.body.message}</a>`;
            if (initialContents) initialContents.style.display = '';
            cancelBtn.removeAttribute('disabled');
            runBtn.removeAttribute('disabled');
            ghLogo.classList.remove('clockwise');
          } else {
            gm.awaitActionWorkflowStart(workflowName.dataset.id, dispatchTime).then((workflowStartResp) => {
              if (workflowStartResp && workflowStartResp.html_url) {
                renderWaitingStatus(workflowStartResp.html_url);
                const updateProgress = async () => {
                  try {
                    if (workflowFinished || cancelRequested) return;
                    const jobsResp = await gm.getWorkflowJobs(workflowStartResp.id);
                    if (jobsResp && Array.isArray(jobsResp.jobs)) {
                      let totalSteps = 0;
                      let completedSteps = 0;
                      jobsResp.jobs.forEach((job) => {
                        if (Array.isArray(job.steps)) {
                          totalSteps += job.steps.length;
                          completedSteps += job.steps.filter((s) => s.status === 'completed').length;
                        }
                      });
                      if (totalSteps > 0) {
                        renderWaitingStatus(
                          workflowStartResp.html_url,
                          {
                            completed: completedSteps,
                            total: totalSteps,
                          },
                          async () => {
                            try {
                              const cancelResp = await gm.cancelWorkflowRun(workflowStartResp.id);
                              if (!cancelResp || cancelResp.status >= 400) {
                                statusMsg.innerHTML += `<div class="githubActionsCancelError">Cancel failed</div>`;
                              } else {
                                if (cancelResp.status === 202 || cancelResp.status === 204) {
                                  cancelRequested = true;
                                  renderWaitingStatus(workflowStartResp.html_url, {
                                    completed: completedSteps,
                                    total: totalSteps,
                                  });
                                }
                              }
                            } catch (err) {
                              console.warn('Could not cancel workflow run', err);
                            }
                          }
                        );
                      }
                    }
                  } catch (err) {
                    console.warn('Could not fetch workflow jobs for progress', err);
                  }
                };
                updateProgress();
                progressInterval = setInterval(updateProgress, 1000);
              }
              const runStartAt = workflowStartResp?.run_started_at || null;
              const runUrl = workflowStartResp?.url || null;
              const runId = workflowStartResp?.id || null;
              // poll on latest workflow run
              gm.awaitActionWorkflowCompletion(workflowName.dataset.id, runStartAt, dispatchTime, runUrl).then(
                (workflowCompletionResp) => {
                  clearProgressInterval();
                  console.log('Got workflow completion resp: ', workflowCompletionResp);
                  if ('conclusion' in workflowCompletionResp) {
                    if (workflowCompletionResp.conclusion === 'success') {
                      workflowFinished = true;
                      statusMsg.innerHTML = `<span id="githubActionStatusMsgSuccess">${translator.lang.githubActionsRunCompletedMsg.text}</span> <a href="${workflowCompletionResp.html_url}" target="_blank">${translator.lang.githubActionsGitHubStatusLink.text}</a><div id="githubActionsSummaryLoading" class="githubActionsSummaryLoading"></div>`;
                      runBtn.innerText = translator.lang.githubActionsRunButtonReload.text;
                      // Keep Reload MEI disabled until the job summary has finished loading
                      appendJobSummary(runId, 'githubActionsSummaryLoading').finally(() => {
                        runBtn.removeAttribute('disabled');
                      });
                      ghLogo.classList.remove('clockwise');
                      // Keep initial contents hidden on success
                      runBtn.onclick = async () => {
                        ghLogo.classList.add('clockwise');
                        // do a pull to refresh the file
                        try {
                          await gm.pull();
                        } catch (e) {
                          console.warn('Pull failed during workflow reload: ', e);
                          ghLogo.classList.remove('clockwise');
                          v.showAlert("Couldn't pull latest changes from GitHub: " + e);
                          return;
                        }
                        // redraw github menu to reflect changes in git log
                        fillInCommitLog('withRefresh');
                        console.log('pull completed for reload, head hash now ', await gm.getLocalHeadSha());
                        loadFile();
                        overlay.style.display = 'none';
                        statusMsg.innerHTML = '';
                        runBtn.innerText = translator.lang.githubActionsRunButton.text;
                        cancelBtn.removeAttribute('disabled');
                        ghLogo.classList.add('clockwise');
                      };
                    } else {
                      workflowFinished = true;
                      statusMsg.innerHTML = `<span id="githubActionStatusMsgFailure">${translator.lang.githubActionsRunFailedMsg.text}</span> <a href="${workflowCompletionResp.html_url}" target="_blank">${translator.lang.githubActionsGitHubStatusLink.text}</a>`;
                      cancelBtn.removeAttribute('disabled');
                      runBtn.removeAttribute('disabled');
                      ghLogo.classList.remove('clockwise');
                      // Show initial contents again on failure
                      const initialContents = document.getElementById('githubActionsInitialContents');
                      if (initialContents) initialContents.style.display = '';
                    }
                  } else {
                    workflowFinished = true;
                    console.error('Invalid response received from GitHub API', workflowCompletionResp);
                    cancelBtn.removeAttribute('disabled');
                    runBtn.removeAttribute('disabled');
                    ghLogo.classList.remove('clockwise');
                    statusMsg.innerHTML = `Error - invalid response received from GitHub API (see console)<div id="githubActionsSummaryLoading" class="githubActionsSummaryLoading"></div>`;
                    appendJobSummary(runId, 'githubActionsSummaryLoading');
                  }
                }
              );
            });
            //statusMsg.innerHTML = `<span id="githubActionStatusMsg">${translator.lang.githubActionStatusMsg.text}</span>`;
          }
        })
        .catch((e) => {
          // network error
          console.error('Could not start workflow - perhaps network error?', e);
          statusMsg.innerHTML = 'Error';
          if (initialContents) initialContents.style.display = '';
          cancelBtn.removeAttribute('disabled');
          runBtn.removeAttribute('disabled');
          ghLogo.classList.remove('clockwise');
          clearProgressInterval();
        });
    }
  };
  runBtn.innerText = translator.lang.githubActionsRunButton.text;
  runBtn.removeAttribute('disabled');
  runBtn.onclick = runWorkflow;

  const supplyWorkpackageDefinition = () => {
    overlay.style.display = 'none';
    statusMsg.innerHTML = '';
    v.showSettingsPanel();
    document.getElementById('meifriendOptionsTab').click();
    const input = document.getElementById('supplyWorkpackageGithubActionsConfiguration');
    if (!input) return;
    const details = input.closest('details');
    if (details) details.open = true;
    const optionsItem = input.closest('.optionsItem');
    if (optionsItem) optionsItem.scrollIntoView({ block: 'center' });
    input.focus({ preventScroll: true });
    if (!optionsItem) return;
    optionsItem.classList.remove('githubActionsFlashAlert');
    void optionsItem.offsetWidth; // restart animation
    optionsItem.classList.add('githubActionsFlashAlert');
  };
  const setRunButtonMode = (mode) => {
    if (mode === 'loading') {
      runBtn.innerText = '...';
      runBtn.setAttribute('disabled', '');
      runBtn.onclick = null;
    } else if (mode === 'invalid') {
      runBtn.innerText = translator.lang.githubActionsSupplyWorkpackageDefinition.text;
      runBtn.removeAttribute('disabled');
      runBtn.onclick = supplyWorkpackageDefinition;
    } else {
      runBtn.innerText = translator.lang.githubActionsRunButton.text;
      runBtn.removeAttribute('disabled');
      runBtn.onclick = runWorkflow;
    }
  };
} // handleClickGithubAction()

// Test hook: lets e2e/githubActions.spec.ts invoke handleClickGithubAction
// with a mock gm, bypassing a real GitHub login. Only exposed in dev mode.
if (typeof environments !== 'undefined' && env === environments.develop) {
  window.__mf_triggerGithubAction = (dataset, mockGm) =>
    handleClickGithubAction({ target: { nodeName: 'SPAN', dataset } }, mockGm ?? gm);
}

export function logoutFromGithub() {
  if (storage.supported) {
    storage.githubLogoutRequested = 'true';
    // remove github object from local storage
    storage.removeItem('github');
    // remove file information to reset to default on reload
    storage.removeItem('fileLocationType');
    storage.removeItem('meiFileName');
    storage.removeItem('meiFileLocation');
  }
  // redirect to /logout to remove session cookie
  let url = window.location.href;
  // remove any url parameters (since these might include URLs with slashes in)
  const paramsStartIx = url.indexOf('?');
  if (paramsStartIx > -1) url = url.substring(0, paramsStartIx);
  // now modify last slash to navigate to /logout
  window.location.replace(url.substring(0, url.lastIndexOf('/')) + '/logout');
} // logoutFromGithub()

export function refreshGithubMenu() {
  console.log('refreshGithubMenu()', gm);
  let githubMenu = document.getElementById('GithubMenu');
  if (isLetsEncodeMode()) {
    // The menu manages one task, so it says so; the account moves to the status
    // line, next to the campaign and task it is committing to.
    document.getElementById('GithubName').innerText = translator.lang.letsEncodeMenuLabel.text;
    gm.getAuthor().then((author) => setLetsEncodeUser(author.name || author.username));
    renderLetsEncodeMenu(gm, doCommit);
    return;
  }
  // display Github name
  gm.getAuthor().then((author) => {
    document.getElementById('GithubName').innerText = author.name;
  });
  githubMenu.classList.remove('loggedOut');
  githubMenu.innerHTML = `<a id="githubLogout" href="#">${translator.lang.logOut.text}</a>`;
  if (!gm.filepath) {
    githubMenu.innerHTML += `
      <hr class="dropdownLine">
      <a id="forkRepository" href="#">${translator.lang.forkRepository.text}...</b></a>
      <hr class="dropdownLine">
      <a id="selectRepository" class="dropdownHead" href="#"><b>${translator.lang.selectRepository.text}:</b></a>
    `;
    fillInUserRepos();
  }
} // refreshGithubMenu()

/**
 * commitButtonLabel
 * @description The commit button's caption. In Let's Encode mode a commit
 * completes the task and returns the volunteer to the campaign, so the button
 * says that instead.
 * @param {boolean} [asNewFile] whether the file is being committed under a new name
 * @returns {string}
 */
function commitButtonLabel(asNewFile = false) {
  if (isLetsEncodeMode()) {
    return translator.lang.letsEncodeCompleteTaskButton.text;
  }
  return asNewFile
    ? translator.lang.githubCommitButton.classes.commitAsNewFile.value
    : translator.lang.githubCommitButton.value;
} // commitButtonLabel()

export async function setCommitUIEnabledStatus() {
  const commitButton = document.getElementById('githubCommitButton');
  const commitMessageInput = document.getElementById('commitMessageInput');
  if (commitButton) {
    const commitFileName = document.getElementById('commitFileName');
    if (commitFileName.innerText === stripMeiFileName()) {
      // no name change => button reads "Commit"
      commitButton.classList.remove('commitAsNewFile');
      commitButton.setAttribute('value', commitButtonLabel());
      if (await gm.fileChanged()) {
        // enable commit UI if file has changed
        commitButton.removeAttribute('disabled');
        commitMessageInput.removeAttribute('disabled');
      } else {
        // disable commit UI if file hasn't changed
        commitButton.setAttribute('disabled', '');
        commitMessageInput.setAttribute('disabled', '');
        commitMessageInput.value = '';
      }
    } else {
      // file name has changed => button reads "Commit as new file"
      commitButton.setAttribute('value', commitButtonLabel(true));
      commitButton.classList.add('commitAsNewFile');
      // enable commit UI regardless of fileChanged state
      commitButton.removeAttribute('disabled');
      commitMessageInput.removeAttribute('disabled');
    }
  }
} // setCommitUIEnabledStatus()

function setFileNameAfterLoad(ev) {
  const commitButton = document.getElementById('githubCommitButton');
  if (commitButton) {
    commitButton.classList.remove('commitAsNewFile');
    const commitFileName = document.getElementById('commitFileName');
    if (isMEI) {
      // trim preceding slash
      commitFileName.innerText = stripMeiFileName();
      commitButton.setAttribute('value', commitButtonLabel());
    } else {
      commitFileName.innerText = '...';
      commitButton.setAttribute('value', '...');
      // trim preceding slash
      proposeFileName(stripMeiFileName());
    }
    setCommitUIEnabledStatus();
  }
} // setFileNameAfterLoad()

// handle Github commit UI
async function handleCommitButtonClicked(e) {
  const messageInput = document.getElementById('commitMessageInput');
  const commitButton = document.getElementById('githubCommitButton');
  let commitNewFile = commitButton.classList.contains('commitAsNewFile');
  const message = messageInput.value;
  console.log('Got message: ', message);
  if (message) {
    const githubLoadingIndicator = document.getElementById('GithubLogo');
    closeCompareView(); // the last commit it compares with is about to change
    // lock editor while we are busy commiting
    cm.readOnly = 'nocursor'; // don't allow editor focus
    // try commiting to Github
    githubLoadingIndicator.classList.add('clockwise');
    if (commitNewFile) {
      await prepareNewFileForCommit();
    }
    await doCommit();
    if (commitNewFile) {
      setMeiFileInfo(gm.filepath, gm.repo, gm.repo + ':');
      loadFile();
      updateFileStatusDisplay();
    }
  } else {
    // no commit without a comit message!
    messageInput.classList.add('warn');
    document.getElementById('githubCommitButton').setAttribute('disabled', '');
    e.stopPropagation(); // prevent bubbling to stop github menu closing
  }
} // handleCommitButtonClicked()

function handlePullCompleted() {
  console.log('handlePullCompleted()');
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  githubLoadingIndicator.classList.remove('clockwise');
  // if there are no uncommited changes, reload the file
  if (!fileChanged) {
    const remoteFileChangedIndicator = document.getElementById('remoteFileChanged');
    remoteFileChangedIndicator.innerHTML = '';
    gm.remoteChangedDuringRestore = false;
    loadFile();
  }
}

async function prepareNewFileForCommit() {
  const commitFileName = document.getElementById('commitFileName');
  const newFileName = commitFileName.innerText;
  // write to new file
  let newFilePath = gm.filepath.substring(0, gm.filepath.lastIndexOf('/') + 1) + newFileName;
  return await gm
    .writeAndReturnStatus(cm.getValue(), newFilePath)
    .then(async (status) => {
      console.log('Successfully wrote new file to Github repo: ', status);
      gm.filepath = newFilePath;
      console.log('Filepath after write: ', gm.filepath);
      return await gm.status();
    })
    .catch((e) => {
      console.warn("Couldn't write new file to Github repo: ", e, github);
    });
} // prepareNewFileForCommit()

/**
 * doCommit
 * @description Commit and push the current file.
 * @returns {Promise<{ok: boolean, transient?: boolean, message?: string}>} the
 * outcome. `transient` marks a failure worth retrying (a network or push race);
 * callers that report the outcome elsewhere — Let's Encode mode — rely on this.
 * Interactive callers may ignore it: failures are reported in the UI regardless.
 */
async function doCommit(suppliedMessage = null) {
  const commitButton = document.getElementById('githubCommitButton');
  const messageInput = document.getElementById('commitMessageInput');
  // Let's Encode mode supplies the message and renders no commit UI at all, so
  // the input may not exist; interactive callers still take it from the field.
  const message = suppliedMessage !== null ? suppliedMessage : messageInput.value;
  const githubLoadingIndicator = document.getElementById('GithubLogo');
  // are there unmerged changes on the remote?
  // Guard the check itself: if it throws (e.g. repo in an unusable state after a failed
  // clone, or a network error), fail the commit visibly instead of leaving the spinner
  // running forever on an uncaught rejection.
  let remoteChanges;
  try {
    remoteChanges = await gm.remoteChangesExist();
  } catch (e) {
    githubLoadingIndicator.classList.remove('clockwise');
    cm.setOption('readOnly', false);
    console.error("Couldn't check remote for changes before commit: ", e);
    v.showAlert("Couldn't commit - unable to check remote for changes: " + e);
    return { ok: false, transient: true, message: String(e) };
  }
  if (remoteChanges) {
    githubLoadingIndicator.classList.remove('clockwise');
    cm.setOption('readOnly', false);
    console.warn("Couldn't do commit and push due to remote changes");
    if (isLetsEncodeMode()) {
      // The campaign's submission expects the encoding on the task branch it
      // named, so diverting to a new branch and a pull request would leave the
      // task looking untouched. Report it back instead of offering the choice.
      return { ok: false, transient: false, message: translator.lang.letsEncodeRemoteChangedError.text };
    }
    v.showUserPrompt(
      'The remote file has changed since your last commit, and you have local changes that cannot be merged automatically.',
      [
        {
          label: 'Cancel - do not commit',
          cancel: true,
          event: () => {
            v.hideUserPrompt();
          },
        },
        {
          label: 'Commit to new branch and open a Pull Request',
          event: async () => {
            // push changes to a new branch
            let oldBranch = gm.branch;
            gm.createBranch(message)
              .then(() => {
                // redraw the github menu to show new branch
                fillInBranchContents();
                // create PR
                gm.createPR(oldBranch)
                  .then((pr) => {
                    console.log('Created PR: ', pr);
                    v.hideUserPrompt();
                    gm.remoteChangedDuringRestore = false;
                    // update git menu to show new branch name and include link to PR github page
                  })
                  .catch((e) => {
                    console.warn("Couldn't create PR: ", e);
                    v.hideUserPrompt();
                    v.showAlert("Couldn't create PR: " + e);
                  });
              })
              .catch((e) => {
                console.warn("Couldn't create branch: ", e);
                v.hideUserPrompt();
                v.showAlert("Couldn't create branch: " + e);
              });
          },
        },
      ],
      'warning'
    );
    // the prompt's own buttons carry the outcome from here
    return { ok: false, transient: false, message: 'Remote file has changed' };
  } else {
    try {
      await gm.add();
      await gm.commit(message);
      await gm.push();
      gm.remoteChangedDuringRestore = false;
      // Persist the new HEAD so the restored session's stored headSha tracks the remote.
      // Without this, storage.github.headSha lags the just-pushed commit; on the next
      // reload #doClone sees a mismatch and falsely re-arms remoteChangedDuringRestore,
      // trapping the user in the "remote has changed" modal (issue #185).
      updateGithubInLocalStorage();
      console.debug(`Successfully committed and pushed to github: ${gm.repo}${gm.filepath}`);
      if (messageInput) messageInput.value = '';
      console.log('Status after commit: ', await gm.status());
      setCommitUIEnabledStatus();
      updateFileStatusDisplay();
      setFileChangedState(await gm.fileChanged());
      githubLoadingIndicator.classList.remove('clockwise');
      cm.setOption('readOnly', false);
      fillInCommitLog('withRefresh');
      return { ok: true };
    } catch (e) {
      githubLoadingIndicator.classList.remove('clockwise');
      cm.setOption('readOnly', false);
      log("Sorry, couldn't commit (error during commit or push to GitHub)");
      console.error("Sorry, couldn't commit (error during commit or push)", e);
      return { ok: false, transient: true, message: String(e) };
    }
  }
} // doCommit()

function stripMeiFileName() {
  const stripped = meiFileName.match(/^.*\/([^\/]+)$/);
  if (Array.isArray(stripped)) {
    return stripped[1];
  } else {
    console.warn('stripMeiFileName called on invalid filename: ', meiFileName);
  }
} // stripMeiFileName()

function generateGithubActionsParamConfig(inputs, input, custom = false) {
  const configType = custom ? 'WorkpackageConfig' : 'GenericConfig';
  const inputConfig = document.createElement('div');
  inputConfig.classList.add('githubActions' + configType);
  inputConfig.setAttribute('id', 'githubActions' + configType + '_' + input);
  const inputName = document.createElement('span');
  inputName.classList.add('githubActionsParamName');
  inputName.innerText = input;
  if (!custom && 'description' in inputs[input]) inputName.setAttribute('title', inputs[input].description);
  if (custom && inputs[input] && inputs[input].description) {
    inputName.setAttribute('title', inputs[input].description);
  }
  const inputFieldWrapper = document.createElement('div');
  inputFieldWrapper.classList.add('githubActionsInputFieldWrapper');
  const inputField = document.createElement('input');
  inputField.setAttribute('type', 'text');
  inputField.classList.add('githubActionsInputField');
  inputField.classList.add('preventKeyBindings');
  inputField.dataset.input = input;
  inputField.setAttribute('id', 'githubActionsInputField_' + input);
  if ('default' in inputs[input]) {
    // use value so it persists for custom params, defaultValue for standard inputs
    if (custom) {
      inputField.value = inputs[input].default ? inputs[input].default : '';
    } else {
      inputField.defaultValue = inputs[input].default;
    }
  }
  if (custom && inputs[input] && inputs[input].type) {
    inputField.dataset.type = inputs[input].type;
    inputField.setAttribute('placeholder', inputs[input].type);
  }

  const inputSetters = document.createElement('div');
  ghActionsInputSetters.forEach((inp) => {
    // create "input setters" that copy useful content into the input field on user request
    let setter = document.createElement('span');
    setter.classList.add('githubActionsInputSetter');
    setter.innerHTML = inp.icon + icon.arrowDown;
    setter.setAttribute('title', translator.lang[inp.id].text);
    setter.setAttribute('id', input + '-' + inp.id);
    setter.addEventListener('click', () => {
      inputField.value = inp.func(gm);
    });
    inputSetters.insertAdjacentElement('beforeend', setter);
  });
  inputFieldWrapper.insertAdjacentElement('beforeend', inputSetters);
  inputFieldWrapper.insertAdjacentElement('beforeend', inputField);
  inputConfig.insertAdjacentElement('beforeend', inputName);
  inputConfig.insertAdjacentElement('beforeend', inputFieldWrapper);
  return inputConfig;
}

export async function checkAndClone(
  file,
  branchurl = gm.cloud.getCloneURL(),
  branch = gm.branch,
  onError = showCloneErrorAlert,
  onLoaded = () => {}
) {
  // check if the repo is very large; if so, ask user to confirm
  let repo = gm.getRepoFromCloneURL(branchurl);
  let size = await gm.getRepoSize(repo);
  console.log('Repo size: ', size);
  if (size > REPO_SIZE_WARNING_THRESHOLD) {
    // stop the loading spinner
    document.getElementById('GithubLogo').classList.remove('clockwise');
    v.showUserPrompt(
      translator.lang.repoSizeWarning.text + (size / 1024).toFixed(2) + 'MB',
      [
        {
          label: translator.lang.repoSizeWarningCancel.text,
          cancel: true,
          event: () => {
            v.hideUserPrompt();
          },
        },
        {
          label: translator.lang.repoSizeWarningProceed.text,
          event: async () => {
            // restart the loading spinner
            document.getElementById('GithubLogo').classList.add('clockwise');
            // hide the warning prompt
            v.hideUserPrompt();
            // remove remote changed indicator
            const remoteFileChanged = document.getElementById('remoteFileChanged');
            if (remoteFileChanged) {
              remoteFileChanged.innerHTML = '';
            }
            // proceed with clone
            gm.clone(branchurl, branch)
              .then(async () => {
                const loaded = await loadFile(file);
                updateFileStatusDisplay();
                onLoaded(loaded);
              })
              .catch((e) => {
                onError(e);
              });
          },
        },
      ],
      'warning'
    );
  } else {
    console.log('Repo size is OK, proceeding with clone...');
    // remove remote changed indicator
    const remoteFileChanged = document.getElementById('remoteFileChanged');
    if (remoteFileChanged) {
      remoteFileChanged.innerHTML = '';
    }
    gm.clone(branchurl, branch)
      .then(async () => {
        const loaded = await loadFile(file);
        updateFileStatusDisplay();
        onLoaded(loaded);
      })
      .catch((e) => {
        onError(e);
      });
  }
}
