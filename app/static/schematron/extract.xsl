<?xml version="1.0" encoding="UTF-8"?>
<!--
  Collects the Schematron rules embedded in a RelaxNG schema into a Schematron schema.

  Some rules of MEI look through the whole encoding for every node they are asked
  about: whether an xml:id pointed to exists (@startid, @endid, @plist, ...), or which
  staffDef comes before a staff. The time this takes grows with the square of the size
  of the encoding, to many minutes for a large one. These lookups are therefore
  rewritten to use keys (indexes that the XSLT processor builds once). Each rewriting
  gives the same result as the expression it replaces; an expression written in any
  other way is left as it is. Nothing is rewritten unless the schema binds the prefix
  mei to the namespace of MEI.
-->
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:xs="http://www.w3.org/2001/XMLSchema"
  xmlns:sch="http://purl.oclc.org/dsdl/schematron"
  xmlns:mf="https://mei-friend.mdw.ac.at/ns/schematron" exclude-result-prefixes="#all">
  <xsl:output method="xml" indent="no"/>

  <xsl:variable name="meiNamespace" select="'http://www.music-encoding.org/ns/mei'"/>
  <xsl:variable name="rewrite" as="xs:boolean"
    select="exists(//sch:ns[@prefix = 'mei'][@uri = $meiNamespace])"/>

  <!-- before the context node, and not one of its ancestors: what the preceding axis selects -->
  <xsl:variable name="preceding" select="'[. &lt;&lt; current()][not(current()/ancestor::* intersect .)]'"/>

  <xsl:template match="/">
    <sch:schema queryBinding="xslt3">
      <xsl:for-each-group select="//sch:ns" group-by="@prefix">
        <sch:ns prefix="{@prefix}" uri="{@uri}"/>
      </xsl:for-each-group>
      <xsl:if test="$rewrite">
        <xsl:element name="xsl:key">
          <xsl:namespace name="mei" select="$meiNamespace"/>
          <xsl:attribute name="name" select="'mf-xml-id'"/>
          <xsl:attribute name="match" select="'mei:*[@xml:id]'"/>
          <xsl:attribute name="use" select="'@xml:id'"/>
        </xsl:element>
        <xsl:element name="xsl:key">
          <xsl:namespace name="mei" select="$meiNamespace"/>
          <xsl:attribute name="name" select="'mf-staffDef-n'"/>
          <xsl:attribute name="match" select="'mei:staffDef[@n]'"/>
          <xsl:attribute name="use" select="'@n'"/>
        </xsl:element>
        <xsl:element name="xsl:key">
          <xsl:namespace name="mei" select="$meiNamespace"/>
          <xsl:attribute name="name" select="'mf-staff-n'"/>
          <xsl:attribute name="match" select="'mei:staff[@n]'"/>
          <xsl:attribute name="use" select="'@n'"/>
        </xsl:element>
      </xsl:if>
      <xsl:apply-templates select="//sch:let[not(ancestor::sch:*)]"/>
      <xsl:apply-templates select="//sch:pattern[not(ancestor::sch:*)]"/>
      <xsl:for-each select="//sch:rule[not(ancestor::sch:*)]">
        <sch:pattern>
          <xsl:apply-templates select="."/>
        </sch:pattern>
      </xsl:for-each>
      <xsl:apply-templates select="//sch:diagnostics[not(ancestor::sch:*)]"/>
    </sch:schema>
  </xsl:template>

  <xsl:template match="@* | node()">
    <xsl:copy>
      <xsl:apply-templates select="@* | node()"/>
    </xsl:copy>
  </xsl:template>

  <xsl:template match="sch:assert/@test | sch:report/@test | sch:let/@value">
    <xsl:attribute name="{name()}" select="if ($rewrite) then mf:rewrite(.) else ."/>
  </xsl:template>

  <xsl:function name="mf:rewrite" as="xs:string">
    <xsl:param name="expression" as="xs:string"/>
    <!-- substring($i,2)=//mei:*/@xml:id : there is an element with that xml:id -->
    <xsl:variable name="e" select="replace($expression,
      'substring\(\s*\$(\i\c*)\s*,\s*2\s*\)\s*=\s*//mei:\*/@xml:id',
      'exists(key(''mf-xml-id'', substring(\$$1, 2), root()))')"/>
    <!-- substring($i,2)=//mei:when/@xml:id : ... of that name -->
    <xsl:variable name="e" select="replace($e,
      'substring\(\s*\$(\i\c*)\s*,\s*2\s*\)\s*=\s*//mei:(\i\c*)/@xml:id',
      'exists(key(''mf-xml-id'', substring(\$$1, 2), root())[self::mei:$2])')"/>
    <!-- $i=//mei:staffDef/@n : there is a staffDef with that @n -->
    <xsl:variable name="e" select="replace($e,
      '\$(\i\c*)\s*=\s*//mei:staffDef/@n',
      'exists(key(''mf-staffDef-n'', \$$1, root()))')"/>
    <!-- preceding::mei:staffDef[@n=$n and @lines][1] : the nearest one before -->
    <xsl:variable name="e" select="replace($e,
      'preceding::mei:staffDef\[\s*@n\s*=\s*\$(\i\c*)\s+and\s+@lines\s*\]\[1\]',
      concat('(key(''mf-staffDef-n'', \$$1, root())[@lines]', $preceding, ')[last()]'))"/>
    <!-- preceding::mei:staffDef[@n=$n and @lines] -->
    <xsl:variable name="e" select="replace($e,
      'preceding::mei:staffDef\[\s*@n\s*=\s*\$(\i\c*)\s+and\s+@lines\s*\]',
      concat('key(''mf-staffDef-n'', \$$1, root())[@lines]', $preceding))"/>
    <!-- preceding::mei:staffDef[@n=$n] -->
    <xsl:variable name="e" select="replace($e,
      'preceding::mei:staffDef\[\s*@n\s*=\s*\$(\i\c*)\s*\]',
      concat('key(''mf-staffDef-n'', \$$1, root())', $preceding))"/>
    <!-- preceding::mei:staff[@n=$n]/mei:staffDef -->
    <xsl:variable name="e" select="replace($e,
      'preceding::mei:staff\[\s*@n\s*=\s*\$(\i\c*)\s*\]',
      concat('key(''mf-staff-n'', \$$1, root())', $preceding))"/>
    <xsl:sequence select="$e"/>
  </xsl:function>
</xsl:stylesheet>
