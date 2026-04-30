const api = require('../../utils/api');
const Table = require('cli-table3');

async function createProfile(options) {
  if (!options.name || !options.name.trim()) {
    console.error('\nError: --name is required. Example: insighta profiles create --name "Harriet Tubman"');
    process.exit(1);
  }

  try {
    process.stdout.write(`\nCreating profile for "${options.name}"...`);

    const res = await api.post('/api/profiles', { name: options.name.trim() });
    const p = res.data.data;

    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);

    const table = new Table({
      style: { head: ['cyan'] },
      colWidths: [24, 40],
    });

    table.push(
      [{ colSpan: 2, content: '\x1b[32m✓ Profile Created\x1b[0m', hAlign: 'center' }],
      ['ID',                 p.id],
      ['Name',               p.name],
      ['Gender',             p.gender            || '—'],
      ['Gender Probability', p.gender_probability != null ? `${(p.gender_probability * 100).toFixed(1)}%` : '—'],
      ['Age',                p.age               ?? '—'],
      ['Age Group',          p.age_group         || '—'],
      ['Country',            p.country_name      || p.country_id || '—'],
      ['Country Probability',p.country_probability != null ? `${(p.country_probability * 100).toFixed(1)}%` : '—'],
      ['Created At',         p.created_at ? new Date(p.created_at).toLocaleString() : '—'],
    );

    console.log(table.toString());

  } catch (error) {
    process.stdout.clearLine?.(0);
    process.stdout.cursorTo?.(0);
    if (error.response?.status === 403) {
      console.error('\nAccess denied. Only admins can create profiles.');
    } else if (error.response?.status === 401) {
      console.error('\nNot authenticated. Run `insighta login`.');
    } else {
      console.error('\nFailed to create profile:', error.response?.data?.message || error.message);
    }
    process.exit(1);
  }
}

module.exports = createProfile;