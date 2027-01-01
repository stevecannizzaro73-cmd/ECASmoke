// A starting situation as a saved exercise. Standard mode has no situation menu, so the browser tests load it as a file.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const source = join(__dirname, '../src');
const app = readFileSync(join(source, 'app.js'), 'utf8');
const plans = readFileSync(join(source, 'residential-plans.js'), 'utf8');
const { catalogue, save } = runInNewContext(plans + '\n' + app.slice(0, app.lastIndexOf('\n  var Is = Pt(He(), 1);')) +
  '\nreturn { catalogue: Yi, save: X1 }; })();', { structuredClone });

function situationFile(id, key) {
  return { name: key + '.json', mimeType: 'application/json', buffer: Buffer.from(save(catalogue.find(preset => preset.id === id).create(key))) };
}
module.exports = { catalogue, situationFile };
