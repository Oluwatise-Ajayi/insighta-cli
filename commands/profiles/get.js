const api = require('../../utils/api');
const Table = require('cli-table3');

async function getProfile(id) {
  try {
    process.stdout.write(`\nFetching profile ${id}...`);

    const res = await api.get(`/api/profiles/${id}`);
    const p = res.data.data;

    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);

    const table = new Table({
      style: { head: ['cyan'] },
      colWidths: [24, 40],
    });

    table.push(
      [{ colSpan: 2, content: '\x1b[1mProfile Detail\x1b[0m', hAlign: 'center' }],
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
    if (error.response?.status === 404) {
      console.error(`\nProfile with ID "${id}" not found.`);
    } else if (error.response?.status === 401) {
      console.error('\nNot authenticated. Run `insighta login`.');
    } else {
      console.error('\nFailed to fetch profile:', error.response?.data?.message || error.message);
    }
    process.exit(1);
  }
}

module.exports = getProfile;