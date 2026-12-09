/* Copyright (C) 2015 by frePPLe bv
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

const path = require('path');
const sass = require('sass');

// Detect the effective value of the DEBUG_JS setting.
// The setting is read from the Django configuration files, in the same order
// as freppledb/settings.py loads them: djangosettings.py first, then the
// optional localsettings.py overrides.
// Only the value "False" (or an empty value) disables the debug mode.
function readDebugJs(grunt) {
  const configdir = process.env.FREPPLE_CONFIGDIR || __dirname;
  const falsy = ['False', 'false', '0', 'None', 'none', '""', "''", ''];
  let debugjs = false;
  for (const filename of ['djangosettings.py', 'localsettings.py']) {
    const filepath = path.join(configdir, filename);
    if (!grunt.file.exists(filepath)) continue;
    const content = grunt.file.read(filepath);
    const regex = /^[ \t]*DEBUG_JS[ \t]*=[ \t]*(.*)$/gm;
    let match;
    while ((match = regex.exec(content)) !== null) {
      // Strip the comments and the quotes of the value
      let value = match[1].split('#')[0].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1).trim();
      }
      debugjs = !falsy.includes(value);
    }
  }
  return debugjs;
}

function themeconfig(themefolder, themename) {
  // Auxilary function to generate the task configuration for a single theme.
  var cfg = {
    options: {
      implementation: sass,
      includePaths: [
        themefolder + '/static/css/' + themename, // frePPLe theme folder
        'freppledb/common/static/css', //, // frePPLe folder
      ],
      outputStyle: 'compressed',
      functions: {
        'theme-name()': () => new sass.SassString(themename),
      },
    },
    files: {},
  };
  cfg.files[themefolder + '/static/css/' + themename + '/bootstrap.min.css'] = [
    'freppledb/common/static/css/frepple.scss', // Generic frePPLe styles
    themefolder + '/static/css/' + themename + '/frepple.scss', // Theme specific styles
  ];
  return cfg;
}

// Grunt configuration
module.exports = function (grunt) {
  // The DEBUG_JS setting tells us if the javascript files must be minified.
  const debugjs = readDebugJs(grunt);
  grunt.log.writeln('DEBUG_JS: ' + debugjs);

  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    // SASS compilation
    sass: {
      dark: themeconfig('freppledb/common', 'dark'),
      odoo: themeconfig('freppledb/common', 'odoo'),
      grass: themeconfig('freppledb/common', 'grass'),
      earth: themeconfig('freppledb/common', 'earth'),
      lemon: themeconfig('freppledb/common', 'lemon'),
      snow: themeconfig('freppledb/common', 'snow'),
      strawberry: themeconfig('freppledb/common', 'strawberry'),
      water: themeconfig('freppledb/common', 'water'),
      orange: themeconfig('freppledb/common', 'orange'),
      openbravo: themeconfig('freppledb/common', 'openbravo'),
    },
    // When any .scss file changes we automatically run the "sass"-task.
    watch: {
      files: ['**/*.scss'],
      tasks: ['sass'],
    },

    // Extract translations
    // (Gettext pipeline for the removed AngularJS frontend is retired.)

    // Concatenate javascript files
    concat: {
      favoriteDetails: {
        // Favorite wrapper (grid.getGridConfig + favorite.open) for the
        // operationplan report. Plain script with no dependencies: it
        // self-installs on load and works on the Vue page (the state
        // owner listens for its custom events).
        src: [
          'freppledb/input/static/operationplandetail/src/favoriteDetails.js',
        ],
        dest: 'freppledb/input/static/js/frepple-favoritedetails.js',
      },
    },

    // Uglify the javascript files
    uglify: {
      options: {
        sourceMap: true,
        banner:
          '/* frePPLe <%= pkg.version %>\n' +
          'Copyright (C) 2010-2019 by frePPLe bv\n\n' +
          'Permission is hereby granted, free of charge, to any person obtaining\n' +
          'a copy of this software and associated documentation files(the\n' +
          '"Software"), to deal in the Software without restriction, including\n' +
          'without limitation the rights to use, copy, modify, merge, publish,\n' +
          'distribute, sublicense, and/ or sell copies of the Software, and to\n' +
          'permit persons to whom the Software is furnished to do so, subject to\n' +
          'the following conditions:\n' +
          '\n' +
          'The above copyright notice and this permission notice shall be\n' +
          'included in all copies or substantial portions of the Software.\n' +
          '\n' +
          'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,\n' +
          'EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF\n' +
          'MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND\n' +
          'NONINFRINGEMENT.IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE\n' +
          'LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION\n' +
          'OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION\n' +
          'WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n' +
          '*/\n',
      },
      js: {
        src: ['freppledb/common/static/js/frepple.js'],
        dest: 'freppledb/common/static/js/frepple.min.js',
      },
      favoriteDetails: {
        src: ['freppledb/input/static/js/frepple-favoritedetails.js'],
        dest: 'freppledb/input/static/js/frepple-favoritedetails.min.js',
      },
      preferenceService: {
        src: ['freppledb/common/static/common/src/preferencesService.js'],
        dest: 'freppledb/common/static/common/src/preferencesService.min.js',
      },
      favoritesService: {
        src: ['freppledb/common/static/common/src/favoritesService.js'],
        dest: 'freppledb/common/static/common/src/favoritesService.min.js',
      },
    },

    // Clean intermediate files
    clean: [
      'freppledb/input/static/js/frepple-favoritedetails.js',
      'freppledb/input/static/main.css',
      'freppledb/input/static/main.debug.css',
      'freppledb/input/static/index.html',
      'freppledb/forecast/static/main.css',
      'freppledb/forecast/static/main.debug.css',
      'freppledb/forecast/static/index.html',
    ],

    // Vue compilation
    // In debug mode we build the unminified vue bundles.
    shell: {
      viteBuild: {
        command: debugjs ? 'pnpm -r run build:debug' : 'pnpm -r run build',
      },
    },
  });

  // Load tasks
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-contrib-concat');
  // the following 3 are deprecated even in latest versions
  grunt.loadNpmTasks('grunt-contrib-uglify-es');
  grunt.loadNpmTasks('grunt-contrib-clean');
  grunt.loadNpmTasks('grunt-shell');

  // Register our tasks
  // In debug mode we skip the concatenation and the minification of the
  // javascript files: the templates load the unminified sources.
  const jsTasks = debugjs ? [] : ['concat', 'uglify'];
  grunt.registerTask('minify', [...jsTasks, 'clean']);
  grunt.registerTask('default', ['sass', ...jsTasks, 'shell', 'clean']);
};
