<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/rss">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>RSS</title>
        <link rel="stylesheet" href="/assets/site.css?v=rss-1"/>
      </head>
      <body>
        <main class="rss-feed">
          <p class="intro">a little web blog.</p>
          <p>to follow along, add <a href="feed.xml">https://niam.gg/feed.xml</a> to an rss reader.</p>
          <p><a href="/">homepage</a></p>
          <xsl:choose>
            <xsl:when test="channel/item">
              <xsl:for-each select="channel/item">
                <article>
                  <xsl:choose>
                    <xsl:when test="normalize-space(title)">
                      <small class="muted"><xsl:value-of select="pubDate"/></small>
                      <h2><a href="{link}"><xsl:value-of select="title"/></a></h2>
                    </xsl:when>
                    <xsl:otherwise>
                      <small><a class="muted" href="{link}"><xsl:value-of select="pubDate"/></a></small>
                    </xsl:otherwise>
                  </xsl:choose>
                  <div class="post-body"><xsl:value-of select="description" disable-output-escaping="yes"/></div>
                </article>
              </xsl:for-each>
            </xsl:when>
            <xsl:otherwise><p>no posts published yet.</p></xsl:otherwise>
          </xsl:choose>
          <p class="rss-footer"><small>© 2026 Ordinary Inc.</small></p>
        </main>
        <script>
          <![CDATA[
          // Firefox ignores disable-output-escaping, so HTML can arrive as text.
          (function () {
            document.querySelectorAll('.rss-feed .post-body').forEach(function (body) {
              if (body.childElementCount || !/<\/?[a-zA-Z]/.test(body.textContent)) return;
              var parsed = new DOMParser().parseFromString(body.textContent, 'text/html');
              body.textContent = '';
              while (parsed.body.firstChild) body.appendChild(parsed.body.firstChild);
              body.querySelectorAll('script').forEach(function (oldScript) {
                var script = document.createElement('script');
                Array.prototype.forEach.call(oldScript.attributes, function (attr) {
                  script.setAttribute(attr.name, attr.value);
                });
                script.textContent = oldScript.textContent;
                oldScript.replaceWith(script);
              });
            });
          })();
          ]]>
        </script>
        <script src="/assets/post-preview.js?v=3"></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
