const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const outDir = path.join(__dirname, 'out');
const oldPath = path.join(outDir, '_next');
const newPath = path.join(outDir, 'next');

console.log('Post-build: Processing Extension build...');

// 1. Rename _next to next
if (fs.existsSync(oldPath)) {
  fs.renameSync(oldPath, newPath);
  console.log('Renamed _next directory.');
}

// 1b. Rename _not-found
const notFoundOld = path.join(outDir, '_not-found');
const notFoundNew = path.join(outDir, 'not-found');
if (fs.existsSync(notFoundOld)) {
  fs.renameSync(notFoundOld, notFoundNew);
  console.log('Renamed _not-found directory.');
}

// 1c. Rename _not-found.html
const notFoundHtmlOld = path.join(outDir, '_not-found.html');
const notFoundHtmlNew = path.join(outDir, '404.html');
if (fs.existsSync(notFoundHtmlOld)) {
  fs.renameSync(notFoundHtmlOld, notFoundHtmlNew);
  console.log('Renamed _not-found.html to 404.html');
}

// 1d. Clean up other _* files
if (fs.existsSync(outDir)) {
  fs.readdirSync(outDir).forEach(file => {
    if ((file.startsWith('_') || file.startsWith('.')) && (file.includes('__next') || file.startsWith('_not-found'))) {
      const filePath = path.join(outDir, file);
      try {
        fs.rmSync(filePath, { recursive: true, force: true });
        console.log(`Deleted trace file: ${file}`);
      } catch (e) {
        console.warn(`Failed to delete ${file}: ${e.message}`);
      }
    }
  });
}

// 2. Process HTML files: Rename references AND Extract Inline Scripts
const scriptsDir = path.join(outDir, 'scripts');
if (!fs.existsSync(scriptsDir)) {
    fs.mkdirSync(scriptsDir);
}

if (fs.existsSync(outDir)) {
  const htmlFiles = fs.readdirSync(outDir).filter(file => file.endsWith('.html'));

  htmlFiles.forEach(file => {
    const filePath = path.join(outDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Rename _next and _not-found references
    content = content.replace(/\/_next\//g, '/next/');
    content = content.replace(/\/_not-found/g, '/not-found');

    // Extract Inline Scripts (MV3 Compliance)
    let scriptIdx = 0;
    
    // Improved Regex: Matches <script ... > ... </script>
    const scriptRegex = /<script(?![^>]*\bsrc\s*=)([^>]*)>([\s\S]*?)<\/script>/gi;
    
    content = content.replace(scriptRegex, (match, attrs, body) => {
        if (!body || !body.trim()) return match; // Skip empty scripts

        // SKIP extraction for types that are NOT executable JS (e.g. JSON data)
        if (attrs.includes('type="application/json"') || attrs.includes('type="application/ld+json"')) {
            console.log(`Skipping extraction for data script (attrs: ${attrs})`);
            return match;
        }

        // Generate filename
        const scriptFilename = `${file.replace('.html', '')}-inline-${scriptIdx++}.js`;
        const scriptPath = path.join(scriptsDir, scriptFilename);
        
        // Write content to external file
        fs.writeFileSync(scriptPath, body);
        console.log(`Extracted inline script to scripts/${scriptFilename}`);

        return `<script src="/scripts/${scriptFilename}" ${attrs}></script>`;
    });

    fs.writeFileSync(filePath, content);
    console.log(`Updated HTML and extracted scripts for ${file}`);
  });
}

// 3. Remove CSP from manifest (Revert to default strict MV3)
const manifestPath = path.join(outDir, 'manifest.json');
if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (manifest.content_security_policy) {
        delete manifest.content_security_policy;
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
        console.log('Removed custom CSP from manifest.json (Default strict policy applied).');
    }
}

// 4. Update JS files (Fix Webpack Runtime hardcoded paths)
// Recursively list all files in outDir
function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
      arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
    } else {
      if (file.endsWith('.js')) {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    }
  });
  return arrayOfFiles;
}

const jsFiles = getAllFiles(outDir);
jsFiles.forEach(filePath => {
    let content = fs.readFileSync(filePath, 'utf8');
    // Simple global replace for the paths we changed
    // Note: This matches string literals in the bundled JS
    let changed = false;
    
    if (content.includes('/_next/')) {
        content = content.replace(/\/_next\//g, '/next/');
        changed = true;
    }
    if (content.includes('/_not-found')) {
        content = content.replace(/\/_not-found/g, '/not-found');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Patched paths in JS file: ${path.relative(outDir, filePath)}`);
    }
});

console.log('Post-build complete! Extension is ready in /out');
