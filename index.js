#!/usr/bin/env node

const { Command } = require('commander');
const login = require('./commands/login');
const logout = require('./commands/logout');
const whoami = require('./commands/whoami');
const searchProfiles = require('./commands/search');
const listProfiles = require('./commands/profiles/list');
const getProfile = require('./commands/profiles/get');
const createProfile = require('./commands/profiles/create');
const exportProfiles = require('./commands/profiles/export');

const program = new Command();

program
  .name('insighta')
  .description('CLI tool for Insighta Labs Profile Intelligence Service')
  .version('1.0.0');

// ─── Auth commands ────────────────────────────────────────────────────────────

program
  .command('login')
  .description('Authenticate with GitHub via the browser')
  .action(login);

program
  .command('logout')
  .description('Log out and revoke your session')
  .action(logout);

program
  .command('whoami')
  .description('Show the currently authenticated user')
  .action(whoami);

// ─── Profiles command group ───────────────────────────────────────────────────

const profiles = program
  .command('profiles')
  .description('Manage demographic profiles');

// insighta profiles list
profiles
  .command('list')
  .description('List all profiles with optional filters')
  .option('-p, --page <number>', 'Page number', '1')
  .option('-l, --limit <number>', 'Results per page', '10')
  .option('--gender <gender>', 'Filter by gender (male|female)')
  .option('--country <code>', 'Filter by country code (e.g. NG, US)')
  .option('--age-group <group>', 'Filter by age group (child|adult|senior)')
  .option('--min-age <number>', 'Minimum age filter')
  .option('--max-age <number>', 'Maximum age filter')
  .option('--sort-by <field>', 'Sort field (age|name|created_at)')
  .option('--order <direction>', 'Sort direction (asc|desc)', 'asc')
  .action(listProfiles);

// insighta profiles get <id>
profiles
  .command('get <id>')
  .description('Get a single profile by ID')
  .action(getProfile);

// insighta profiles search <query>
profiles
  .command('search <query>')
  .description('Search profiles using natural language')
  .option('-p, --page <number>', 'Page number', '1')
  .option('-l, --limit <number>', 'Results per page', '10')
  .action((query, options) => searchProfiles(query, options));

// insighta profiles create
profiles
  .command('create')
  .description('Create a new profile (admin only)')
  .requiredOption('--name <name>', 'Full name to look up')
  .action(createProfile);

// insighta profiles export
profiles
  .command('export')
  .description('Export profiles as CSV (saved to current directory)')
  .option('--format <format>', 'Export format (csv)', 'csv')
  .option('--gender <gender>', 'Filter by gender')
  .option('--country <code>', 'Filter by country code')
  .option('--age-group <group>', 'Filter by age group')
  .option('--min-age <number>', 'Minimum age filter')
  .option('--max-age <number>', 'Maximum age filter')
  .option('--sort-by <field>', 'Sort field')
  .option('--order <direction>', 'Sort direction (asc|desc)')
  .action(exportProfiles);

// ─── Legacy top-level search (keep for backwards compat) ─────────────────────

program
  .command('search <query>')
  .description('Search profiles using natural language (alias for profiles search)')
  .option('-p, --page <number>', 'Page number', '1')
  .option('-l, --limit <number>', 'Results per page', '10')
  .action((query, options) => searchProfiles(query, options));

program.parse(process.argv);