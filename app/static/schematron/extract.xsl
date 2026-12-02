<?xml version="1.0" encoding="UTF-8"?>
<!-- Collects the Schematron rules embedded in a RelaxNG schema into a Schematron schema. -->
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sch="http://purl.oclc.org/dsdl/schematron" exclude-result-prefixes="#all">
  <xsl:output method="xml" indent="no"/>
  <xsl:template match="/">
    <sch:schema queryBinding="xslt3">
      <xsl:for-each-group select="//sch:ns" group-by="@prefix">
        <sch:ns prefix="{@prefix}" uri="{@uri}"/>
      </xsl:for-each-group>
      <xsl:copy-of select="//sch:let[not(ancestor::sch:*)]"/>
      <xsl:copy-of select="//sch:pattern[not(ancestor::sch:*)]"/>
      <xsl:for-each select="//sch:rule[not(ancestor::sch:*)]">
        <sch:pattern>
          <xsl:copy-of select="."/>
        </sch:pattern>
      </xsl:for-each>
      <xsl:copy-of select="//sch:diagnostics[not(ancestor::sch:*)]"/>
    </sch:schema>
  </xsl:template>
</xsl:stylesheet>
