const fs = require('fs');

const servicesPath = 'e:/footbee-photography/src/data/servicesData.ts';
const slug = 'baby-maternity-photography';
const imagePath = '/wedding/baby/2.jpg';

let servicesContent = fs.readFileSync(servicesPath, 'utf8');

const heroRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?heroImage:\\s*")[^"]*(")', 'g');
servicesContent = servicesContent.replace(heroRegex, '$1' + imagePath + '$2');

const cardRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?cardImage:\\s*")[^"]*(")', 'g');
servicesContent = servicesContent.replace(cardRegex, '$1' + imagePath + '$2');

fs.writeFileSync(servicesPath, servicesContent);
console.log('Update complete for baby-maternity-photography in servicesData to 2nd image.');
