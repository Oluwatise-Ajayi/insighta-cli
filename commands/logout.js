const api = require('../utils/api');
const auth = require('../utils/auth');

async function logout() {
  try {
    const credentials = auth.getCredentials();
    if (!credentials) {
      console.log('\nYou are not logged in.');
      return;
    }

    // Tell the backend to revoke the refresh token
    await api.post('/auth/logout', {
      refresh_token: credentials.refresh_token,
    }).catch(() => {
      // Even if the server call fails, clear local credentials
    });

    auth.clearCredentials();
    console.log('\n\x1b[32m✓ Logged out successfully.\x1b[0m');

  } catch (error) {
    // Always clear local credentials regardless of server response
    auth.clearCredentials();
    console.log('\n\x1b[32m✓ Logged out successfully.\x1b[0m');
  }
}

module.exports = logout;