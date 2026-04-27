const express = require('express');

const auth = require('../utils/auth');

const BACKEND_URL = process.env.BACKEND_URL || 'https://demographic-intelligent-service.vercel.app';
const CLI_PORT = 9876;

async function login() {
  const app = express();
  let server;

  app.get('/callback', (req, res) => {
    const { access_token, refresh_token, error } = req.query;

    if (error) {
      res.send(`<h1>Login Failed</h1><p>${error}</p><p>You can close this tab.</p>`);
      console.error(`\nLogin failed: ${error}`);
      process.exit(1);
    }

    if (access_token && refresh_token) {
      auth.saveCredentials({ access_token, refresh_token });
      res.send('<h1>Login Successful!</h1><p>You can close this tab and return to your terminal.</p>');
      console.log('\nSuccessfully logged in! Credentials saved to ~/.insighta/credentials.json');
      
      // Close server and exit
      setTimeout(() => {
        server.close();
        process.exit(0);
      }, 1000);
    } else {
      res.send('<h1>Login Failed</h1><p>No tokens received.</p>');
      console.error('\nLogin failed: No tokens received.');
      process.exit(1);
    }
  });

  server = app.listen(CLI_PORT, async () => {
    console.log('Waiting for authentication...');
    const authUrl = `${BACKEND_URL}/auth/github?source=cli&redirect_uri=http://localhost:${CLI_PORT}/callback`;
    console.log(`Opening browser to: ${authUrl}`);
    
    // open is an ESM module, so we must dynamically import it
    const { default: openBrowser } = await import('open');
    await openBrowser(authUrl);
  });
}

module.exports = login;
