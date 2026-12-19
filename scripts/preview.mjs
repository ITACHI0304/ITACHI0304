import {readFileSync,writeFileSync} from 'node:fs'
import {rootPath} from './art.mjs'
// Render only the small Markdown subset used by this profile.
const body=readFileSync(rootPath('README.md'),'utf8')
 .replaceAll('\r\n','\n')
 .replace(/https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/main\/assets\//g,'./assets/')
 .replace(/^### (.+)$/gm,'<h3>$1</h3>')
 .replace(/^## (.+)$/gm,'<h2>$1</h2>')
 .replace(/^---$/gm,'<hr>')
 .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
 .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>')
 .split(/\n\n/).map(block=>block.startsWith('<')?block:'<p>'+block+'</p>').join('\n')
writeFileSync(rootPath('preview.html'),`<!DOCTYPE html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Null • Profile preview</title>
<style>
body{max-width:900px;background:#0d1117;color:#eef2f6;margin:24px auto;padding:0 16px;font:16px/1.5 system-ui}
img{max-width:100%;vertical-align:middle}h2{border-bottom:1px solid #343943;padding-bottom:6px}hr{border:1px solid #343943}
</style><body>${body}</body></html>`)
