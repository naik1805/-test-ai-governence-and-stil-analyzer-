/* =================================================================
   Semiconductor STIL Analyzer - Server Entrypoint (server.js)
   -----------------------------------------------------------------
   AI GOVERNANCE & PROMPT AUDIT TRACKING:
   - Conversation ID : e5a18474-7042-41f8-8a54-1dcd526064d0
   - Prompt Creator  : Mohit
   - Compliance Spec : IEEE-1450 STIL Provenance Standard
   - Dynamic Tracking: Active editor identity is resolved dynamically 
                       via OS system environment variables and local Git configuration.
   ================================================================= */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PORT = 8000;

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // API Endpoint for Governance
  if (req.url === '/api/governance') {
    let currentUser = process.env.USERNAME || process.env.USER || 'Unknown System User';
    let gitUser = 'Unknown Git User';
    let gitLog = [];
    
    // Get Git User
    try {
      const name = execSync('git config user.name', { encoding: 'utf8' }).trim();
      const email = execSync('git config user.email', { encoding: 'utf8' }).trim();
      if (name) {
        gitUser = `${name} <${email}>`;
      }
    } catch (e) {
      // Git config not set or git not installed
    }

    // Get Git Log
    try {
      const log = execSync('git log -n 15 --pretty=format:"%h - %an (%ae), %ad : %s" --date=short', { encoding: 'utf8' }).trim();
      if (log) {
        gitLog = log.split('\n');
      }
    } catch (e) {
      gitLog = ['No git repository or commit history found.'];
    }

    // Get latest file modification stats among all core files (UI and backend)
    let lastModified = null;
    let latestMtime = 0;
    const filesToTrack = ['index.html', 'index.css', 'index.js', 'server.js'];
    
    filesToTrack.forEach(f => {
      try {
        const stats = fs.statSync(path.join(__dirname, f));
        if (stats.mtimeMs > latestMtime) {
          latestMtime = stats.mtimeMs;
          lastModified = stats.mtime;
        }
      } catch (e) {}
    });

    const responseData = {
      currentUser,
      gitUser,
      lastModified: lastModified,
      gitLog
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(responseData));
    return;
  }

  // Serve Static Files
  let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  // Prevent directory traversal
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.exists(filePath, (exists) => {
    if (!exists) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }

    // Determine content type
    let ext = path.extname(filePath).toLowerCase();
    let contentType = 'text/plain';
    if (ext === '.html') contentType = 'text/html';
    else if (ext === '.css') contentType = 'text/css';
    else if (ext === '.js') contentType = 'text/javascript';
    else if (ext === '.stil') contentType = 'text/plain';
    else if (ext === '.json') contentType = 'application/json';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Node.js Static & Governance Server running at http://localhost:${PORT}`);
});
