const assert = require('node:assert/strict')
const fs = require('node:fs')
const html = fs.readFileSync('dist/index.html','utf8')
for (const path of ['main.js','nuevo-estilo.css','assets/img/webpack-logo.png']) {
  assert.ok(html.includes(path), 'Missing reference to '+path)
  assert.ok(fs.statSync('dist/'+path).size > 0, 'Empty asset '+path)
}
