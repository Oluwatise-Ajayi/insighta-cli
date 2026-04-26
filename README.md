# Insighta Labs CLI

A globally installable command-line interface for the Insighta Labs+ Profile Intelligence Service.

## Features

- **GitHub OAuth Login**: Secure authentication via your browser using the PKCE flow.
- **Secure Token Storage**: Automatically stores and rotates JWT access and refresh tokens locally at `~/.insighta/credentials.json`.
- **Automatic Token Refresh**: Seamlessly refreshes your session in the background when your access token expires.
- **Natural Language Search**: Query demographic profiles directly from your terminal with formatted table outputs.

## Installation

You can install this CLI globally by running the following command from the root of this directory:

```bash
npm link
```

*Alternatively, if published to npm:*
```bash
npm install -g insighta-cli
```

## Usage

### 1. Authentication
To get started, authenticate with the backend via your browser:

```bash
insighta login
```
*This will open your default web browser to the GitHub OAuth page. Once authorized, you can safely close the tab.*

### 2. Searching Profiles
Once logged in, you can search for profiles using natural language queries:

```bash
insighta search "young males from nigeria"
```

**Pagination options:**
- `-p, --page <number>`: Specify the page number (default: 1)
- `-l, --limit <number>`: Specify the number of results per page (default: 10)

Example:
```bash
insighta search "adults" --page 2 --limit 5
```

## Configuration

By default, the CLI connects to the local backend at `http://localhost:3000`. 
If your backend is hosted elsewhere, you can override this by setting the `BACKEND_URL` environment variable before running commands:

**Windows (PowerShell):**
```powershell
$env:BACKEND_URL="https://your-production-url.com"; insighta login
```

**Linux/Mac:**
```bash
BACKEND_URL="https://your-production-url.com" insighta login
```
