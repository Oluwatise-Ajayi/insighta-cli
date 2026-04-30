const api = require('../../utils/api');
const fs = require('fs');
const path = require('path');

async function exportProfiles(options) {
  try {
    process.stdout.write('\nExporting profiles...');

    const params = { format: 'csv' };
    if (options.gender)   params.gender    = options.gender;
    if (options.country)  params.country_id  = options.country;
    if (options.ageGroup) params.age_group = options.ageGroup;
    if (options.minAge)   params.min_age   = options.minAge;
    if (options.maxAge)   params.max_age   = options.maxAge;
    if (options.sortBy)   params.sort_by   = options.sortBy;
    if (options.order)    params.order     = options.order;

    const res = await api.get('/api/profiles/export', {
      params,
      responseType: 'text',
      headers: { Accept: 'text/csv' },
    });

    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);

    // Determine filename — use Content-Disposition if present, else generate one
    let filename = `profiles_${Date.now()}.csv`;
    const disposition = res.headers['content-disposition'];
    if (disposition) {
      const match = disposition.match(/filename="?([^";\n]+)"?/);
      if (match) filename = match[1].trim();
    }

    const outputPath = path.join(process.cwd(), filename);
    fs.writeFileSync(outputPath, res.data, 'utf8');

    console.log(`\n\x1b[32m✓ Export complete\x1b[0m`);
    console.log(`  Saved to: ${outputPath}`);

    // Show a quick line count
    const lines = res.data.trim().split('\n').length;
    console.log(`  Rows:     ${lines - 1} profiles (+ 1 header row)`);

  } catch (error) {
    process.stdout.clearLine?.(0);
    process.stdout.cursorTo?.(0);
    if (error.response?.status === 401) {
      console.error('\nNot authenticated. Run `insighta login`.');
    } else if (error.response?.status === 403) {
      console.error('\nAccess denied. Insufficient permissions.');
    } else {
      console.error('\nExport failed:', error.response?.data?.message || error.message);
    }
    process.exit(1);
  }
}

module.exports = exportProfiles;