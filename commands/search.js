const api = require('../utils/api');
const Table = require('cli-table3');

async function searchProfiles(query, options) {
  try {
    const { page, limit } = options;
    const res = await api.get('/api/profiles/search', {
      params: { q: query, page, limit },
    });

    const { data, total, page: currentPage, total_pages } = res.data;

    if (data.length === 0) {
      console.log('No profiles found matching your query.');
      return;
    }

    const table = new Table({
      head: ['ID', 'Name', 'Gender', 'Age', 'Age Group', 'Country'],
      colWidths: [38, 20, 10, 6, 12, 15]
    });

    data.forEach(p => {
      table.push([p.id, p.name, p.gender, p.age, p.age_group, p.country_name]);
    });

    console.log(table.toString());
    console.log(`\nShowing page ${currentPage} of ${total_pages} (Total: ${total})`);
    
  } catch (error) {
    if (error.response) {
      console.error(`Error: ${error.response.data.message || error.response.statusText}`);
    } else {
      console.error(`Error: ${error.message}`);
    }
  }
}

module.exports = searchProfiles;
