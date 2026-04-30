const api = require('../../utils/api');
const Table = require('cli-table3');

async function listProfiles(options) {
  try {
    process.stdout.write('\nFetching profiles...');

    const params = {};
    if (options.page)     params.page      = options.page;
    if (options.limit)    params.limit     = options.limit;
    if (options.gender)   params.gender    = options.gender;
    if (options.country)  params.country_id  = options.country;
    if (options.ageGroup) params.age_group = options.ageGroup;
    if (options.minAge)   params.min_age   = options.minAge;
    if (options.maxAge)   params.max_age   = options.maxAge;
    if (options.sortBy)   params.sort_by   = options.sortBy;
    if (options.order)    params.order     = options.order;

    const res = await api.get('/api/profiles', { params });
    const { data, total, page: currentPage, total_pages, links } = res.data;

    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);

    if (!data || data.length === 0) {
      console.log('\nNo profiles found.');
      return;
    }

    const table = new Table({
      head: ['ID', 'Name', 'Gender', 'Age', 'Age Group', 'Country'],
      colWidths: [38, 22, 10, 6, 14, 18],
      style: { head: ['cyan'] },
    });

    data.forEach(p => {
      table.push([
        p.id,
        p.name,
        p.gender    || '—',
        p.age       ?? '—',
        p.age_group || '—',
        p.country_name || p.country_id || '—',
      ]);
    });

    console.log(table.toString());
    console.log(`\nPage ${currentPage} of ${total_pages}  •  Total: ${total} profiles`);
    if (links) {
      if (links.next) console.log(`Next  → ${links.next}`);
      if (links.prev) console.log(`Prev  ← ${links.prev}`);
    }

  } catch (error) {
    process.stdout.clearLine?.(0);
    process.stdout.cursorTo?.(0);
    if (error.response?.status === 401) {
      console.error('\nNot authenticated. Run `insighta login`.');
    } else if (error.response?.status === 403) {
      console.error('\nAccess denied. Insufficient permissions.');
    } else {
      console.error('\nFailed to fetch profiles:', error.response?.data?.message || error.message);
    }
    process.exit(1);
  }
}

module.exports = listProfiles;