#!/usr/bin/env node
const { dirname, join } = require('node:path');

const session = process.env.PRACTICUM_SESSION || 'practicum';
const profileUrl = 'https://practicum.yandex.ru/profile/';
const [command, ...args] = process.argv.slice(2);

if (!command || command === '--help' || command === '-h') {
  console.log(`Usage: practicum <command> [args]

  attach           Connect to an existing Chrome window via Playwright Extension
  open             Open the Practicum profile in the connected Chrome window
  tab-list         List connected tabs
  snapshot         Read the current page
  detach           Disconnect without closing Chrome

Other commands are passed to Playwright CLI in the named session.
Set PRACTICUM_SESSION to reuse a session with a different name.`);
  process.exit(0);
}

if (['attach', 'open'].includes(command) && args.length > 0) {
  console.error(`Usage: practicum ${command}`);
  process.exit(2);
}

const cliRoot = dirname(require.resolve('@playwright/cli/package.json'));
const entry = join(cliRoot, 'playwright-cli.js');
const commands = {
  attach: ['attach', '--extension=chrome', '--session', session],
  open: ['--session', session, 'tab-new', profileUrl],
};
const selected = Object.hasOwn(commands, command)
  ? commands[command]
  : ['--session', session, command, ...args];
process.argv.splice(1, Infinity, entry, ...selected);
require(entry);
