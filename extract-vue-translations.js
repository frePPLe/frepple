/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

// extract-vue-translations.js
const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Discover apps with a frontend directory in each app root
const vueApps = ['freppledb', 'freppleapps']
  .flatMap((folder) => {
    const appsRoot = path.join(__dirname, folder);
    if (!fs.existsSync(appsRoot)) return [];

    return fs
      .readdirSync(appsRoot, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isDirectory() &&
          fs.existsSync(path.join(appsRoot, entry.name, 'frontend')),
      )
      .map((entry) => ({
        appName: entry.name,
        appDir: path.join(appsRoot, entry.name),
      }));
  })
  .sort((a, b) => a.appDir.localeCompare(b.appDir));

// Process each Vue app
vueApps.forEach(({ appName, appDir }) => {
  console.log(`Processing ${appName} app...`);

  // Create output directory if it doesn't exist
  const outputDir = path.join(appDir, 'static', appName, 'i18n');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Find all Vue and JS files
  const vueFiles = glob.sync(path.join(appDir, 'frontend/src/**/*.vue'));
  const jsFiles = glob.sync(path.join(appDir, 'frontend/src/**/*.js'));

  if (vueFiles.length === 0 && jsFiles.length === 0) {
    console.log(`No Vue or JS files found in ${appName} app.`);
    return;
  }

  console.log(
    `Found ${vueFiles.length} Vue files and ${jsFiles.length} JS files in ${appName} app.`,
  );

  // Extract translations manually using regex
  const translations = new Set();

  // Process function to extract $t calls
  const processFile = (file) => {
    try {
      const content = fs.readFileSync(file, 'utf8');

      // Find literal translation calls in the file
      const tSingleQuoteRegex = /\bttt\s*\(\s*'([^']+)'\s*\)/g;
      const tDoubleQuoteRegex = /\bttt\s*\(\s*"([^"]+)"\s*\)/g;

      let match;

      while ((match = tSingleQuoteRegex.exec(content)) !== null) {
        if (match[1]) {
          translations.add(match[1]);
        }
      }

      while ((match = tDoubleQuoteRegex.exec(content)) !== null) {
        if (match[1]) {
          translations.add(match[1]);
        }
      }
    } catch (e) {
      console.error(`Error processing file ${file}: ${e.message}`);
    }
  };

  // Process all Vue files
  vueFiles.forEach(processFile);

  // Process all JS files
  jsFiles.forEach(processFile);

  // Create POT file
  let potContent = `# Translations for ${appName} Vue app
msgid ""
msgstr ""
"Project-Id-Version: frepple-${appName}\\n"
"Content-Type: text/plain; charset=UTF-8\\n"
"Content-Transfer-Encoding: 8bit\\n"
"MIME-Version: 1.0\\n"

`;

  // Add each translation string
  translations.forEach((text) => {
    // Escape quotes in the msgid
    const escapedText = text.replace(/"/g, '\\"');
    potContent += `\nmsgid "${escapedText}"\nmsgstr ""\n`;
  });

  // Write the POT file
  fs.writeFileSync(`${outputDir}/vue-messages.pot`, potContent);

  console.log(`Extracted ${translations.size} strings from ${appName} app.`);
});
