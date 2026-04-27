#!/usr/bin/env node

const { Command } = require('commander');
const login = require('./commands/login');
const searchProfiles = require('./commands/search');
const whoami = require('./commands/whoami');

const program = new Command();

program
  .name('insighta')
  .description('CLI tool for Insighta Labs Profile Intelligence Service')
  .version('1.0.0');

program
  .command('login')
  .description('Authenticate with GitHub via the browser')
  .action(login);

program
  .command('whoami')
  .description('Show the currently authenticated user')
  .action(whoami);

program
  .command('search <query>')
  .description('Search profiles using natural language')
  .option('-p, --page <number>', 'Page number', '1')
  .option('-l, --limit <number>', 'Results per page', '10')
  .action((query, options) => {
    searchProfiles(query, options);
  });

program.parse(process.argv);