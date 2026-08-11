const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk('e:/footbee-photography/src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace exact case matches, skipping URLs for lowercase
    let updatedContent = content
      .replace(/FOOTBEE/g, 'FOTO BEE')
      .replace(/Footbee/g, 'Foto Bee')
      // Only replace lowercase footbee if it doesn't look like an email/URL (hacky but safe for this scope)
      .replace(/ footbee /g, ' foto bee ')
      .replace(/footbee /g, 'foto bee ')
      .replace(/ footbee/g, ' foto bee');

    if (content !== updatedContent) {
      fs.writeFileSync(filePath, updatedContent);
      console.log('Updated: ' + filePath);
    }
  }
});
console.log('Done replacing.');
