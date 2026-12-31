/**
 * Refuses to publish a release whose frames were not rendered from the exact
 * apk and the exact commit being tagged. Two things bit us: a frame from a
 * working build, and a frame from before a feature landed.
 */
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';

const [apk, tag] = process.argv.slice(2);
if (!apk || !tag) {
    console.error('usage: release-gate.mjs <apk> <tag>');
    process.exit(2);
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const fail = (msg) => {
    console.error(`GATE REFUSED: ${msg}`);
    process.exit(1);
};

if (!fs.existsSync(apk)) fail(`no apk at ${apk}`);
if (!fs.existsSync('frames/manifest.json')) fail('no frames/manifest.json: shoot the frames first (scripts/frames.sh)');

const manifest = JSON.parse(fs.readFileSync('frames/manifest.json', 'utf8'));
const sha = crypto.createHash('sha256').update(fs.readFileSync(apk)).digest('hex');
const head = git('rev-parse', 'HEAD');

if (manifest.apkSha256 !== sha) fail(`the frames came from apk ${manifest.apkSha256}, this file is ${sha}`);
if (manifest.commit !== head) fail(`the frames came from commit ${manifest.commit}, HEAD is ${head}`);

let tagCommit;
try {
    tagCommit = git('rev-parse', `${tag}^{commit}`);
} catch {
    fail(`tag ${tag} does not exist; tag the commit first, then shoot and publish`);
}
if (tagCommit !== manifest.commit) fail(`tag ${tag} points at ${tagCommit}, the frames came from ${manifest.commit}`);

for (const frame of manifest.frames) {
    if (!fs.existsSync(`frames/${frame}`)) fail(`frame ${frame} is listed but missing`);
    const size = fs.statSync(`frames/${frame}`).size;
    if (size < 8000) fail(`frame ${frame} looks empty (${size} bytes)`);
}

console.log(`GATE PASS: ${manifest.frames.length} frames, apk ${sha.slice(0, 12)}, commit ${head.slice(0, 12)}, tag ${tag}`);
