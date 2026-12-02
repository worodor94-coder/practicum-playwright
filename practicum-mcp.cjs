#!/usr/bin/env node
const { dirname, join } = require('node:path');

const root = dirname(require.resolve('@playwright/mcp/package.json'));
const entry = join(root, 'cli.js');
const session = process.env.PRACTICUM_SESSION || 'practicum';
const args = process.argv.slice(2);

if (args.length > 0 && !(args.length === 1 && ['--help', '--version'].includes(args[0]))) {
  console.error('Set PRACTICUM_SESSION to choose the Chrome tab group.');
  process.exit(2);
}

process.argv.splice(1, Infinity, entry,
  '--extension', '--browser', 'chrome', '--profile-dir-name', 'Default',
  '--session-name', session, ...args);
require(entry);
