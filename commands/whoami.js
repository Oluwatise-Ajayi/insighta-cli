const api = require('../utils/api');

async function whoami() {
  try {
    const res = await api.get('/auth/me');
    const user = res.data.data;
    console.log('\nYou are logged in as:');
    console.log(`Username: ${user.username}`);
    console.log(`Email:    ${user.email}`);
    console.log(`Role:     ${user.role}`);
    console.log(`User ID:  ${user.id}`);
  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.error('\nYou are not authenticated. Please run `insighta login`.');
    } else {
      console.error('\nFailed to fetch user details:', error.response?.data?.message || error.message);
    }
    process.exit(1);
  }
}

module.exports = whoami;
