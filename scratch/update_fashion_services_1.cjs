const fs = require('fs');

const servicesPath = 'e:/footbee-photography/src/data/servicesData.ts';
const slug = 'fashion-photography';
const imagePath = '/wedding/fashion/1.avif';

let servicesContent = fs.readFileSync(servicesPath, 'utf8');

const heroRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?heroImage:\\s*")[^"]*(")', 'g');
servicesContent = servicesContent.replace(heroRegex, '$1' + imagePath + '$2');

const cardRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?cardImage:\\s*")[^"]*(")', 'g');
servicesContent = servicesContent.replace(cardRegex, '$1' + imagePath + '$2');

fs.writeFileSync(servicesPath, servicesContent);
console.log('Update complete for fashion-photography in servicesData to 1st image.');
