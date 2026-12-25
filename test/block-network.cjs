// Loaded before a script under test. Blocks every outgoing connection and DNS
// lookup, and records each attempt, and each read of the wallet file, in EVENT_LOG.
const fs = require('fs');
const net = require('net');
const dns = require('dns');

const record = (event) => fs.appendFileSync(process.env.EVENT_LOG, `${event}\n`);

net.Socket.prototype.connect = function () {
    record('connection attempted');
    process.nextTick(() => this.destroy(new Error('Network blocked by test')));
    return this;
};
dns.lookup = (host, options, callback) => {
    record('DNS lookup attempted');
    (callback || options)(new Error('Network blocked by test'));
};

const readFileSync = fs.readFileSync;
fs.readFileSync = function (file, ...rest) {
    if (file === process.env.SOLANA_WALLET_PATH) record('wallet file read');
    return readFileSync.call(this, file, ...rest);
};
