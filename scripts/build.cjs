'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const publicFiles = ["index.html","empresa.html","obra.css","obra.js","marca.svg","404.html","_headers"];

execFileSync(process.execPath, ['tests.cjs'], { cwd: root, stdio: 'inherit' });

// dist is generated; clear previous builds so no unlisted files are published.
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);
for (const file of publicFiles) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
assert.deepEqual(fs.readdirSync(output).sort(), [...publicFiles].sort());
for (const file of publicFiles) {
  assert.deepEqual(fs.readFileSync(path.join(output, file)), fs.readFileSync(path.join(root, file)));
}
console.log('Obra.do: dist contains only the approved public files.');

const {output: generated}=require('./guides.cjs');
for(const [file,body] of Object.entries(generated)){
  const destination=path.join(root,'dist',file);
  fs.mkdirSync(path.dirname(destination),{recursive:true});
  fs.writeFileSync(destination,body,'utf8');
}
for(const [file,body] of Object.entries(generated))assert.equal(fs.readFileSync(path.join(root,'dist',file),'utf8'),body);
console.log('Obra.do: generated '+Object.keys(generated).length+' assets for the multipage guide.');
