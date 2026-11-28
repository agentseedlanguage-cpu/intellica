#!/usr/bin/env node
// Makes the Ed25519 signing key for verifiable credentials and stores it in .pay.json (git-ignored) as "vcKey".
// Run once. Running it again would change the key, so older credentials would stop verifying: it refuses unless you add --rotate.
import fs from 'node:fs';
import crypto from 'node:crypto';

const file = '.pay.json', cfg = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
if (cfg.vcKey && !process.argv.includes('--rotate')) { console.log('A credential signing key already exists in .pay.json. Nothing changed. (Use --rotate only if the old key leaked.)'); process.exit(0); }
const { privateKey } = crypto.generateKeyPairSync('ed25519');
cfg.vcKey = privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64url');
fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
console.log('Saved vcKey to .pay.json (keep that file private and backed up: it is the credential signing key).\nNext: npm run deploy -- home');
