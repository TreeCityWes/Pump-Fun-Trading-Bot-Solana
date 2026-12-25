// Checks that neither script reads the wallet file or opens a connection.
// Needs the packages from the README. Run with: node --test test/disabled.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const guard = path.join(root, 'test', 'block-network.cjs');

// A throwaway key in the Solana CLI format: 32 secret bytes, then 32 public bytes.
const dummyWallet = () => {
    const { privateKey } = generateKeyPairSync('ed25519');
    const { d, x } = privateKey.export({ format: 'jwk' });
    return JSON.stringify([...Buffer.from(d, 'base64url'), ...Buffer.from(x, 'base64url')]);
};

for (const script of ['script.mjs', 'sell.js']) {
    test(`${script} stops before reading the wallet or using the network`, () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pump-test-'));
        try {
            const wallet = path.join(dir, 'wallet.json');
            const log = path.join(dir, 'events.log');
            fs.writeFileSync(wallet, dummyWallet());
            fs.writeFileSync(log, '');

            const run = spawnSync(process.execPath, ['-r', guard, script], {
                cwd: root,
                encoding: 'utf8',
                timeout: 20000,
                env: { ...process.env, SOLANA_WALLET_PATH: wallet, EVENT_LOG: log },
            });

            assert.equal(fs.readFileSync(log, 'utf8'), '');
            assert.match(run.stderr, new RegExp(`${script} is disabled and did nothing`));
            assert.equal(run.status, 1);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    test(`${script} contains no code that sends a private key`, () => {
        const source = fs.readFileSync(path.join(root, script), 'utf8');
        assert.doesNotMatch(source, /userPrivateKey|api\/trade|bs58|axios\.post/);
    });
}
