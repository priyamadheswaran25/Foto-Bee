const fs = require('fs');

const servicesPath = 'e:/footbee-photography/src/data/servicesData.ts';

const updates = {
  'custom-photography': '/wedding/custom/2.jpg',
  'travel-photography': '/wedding/travel/4.jpg'
};

let servicesContent = fs.readFileSync(servicesPath, 'utf8');

for (const [slug, imagePath] of Object.entries(updates)) {
  const heroRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?heroImage:\\s*")[^"]*(")', 'g');
  servicesContent = servicesContent.replace(heroRegex, '$1' + imagePath + '$2');
  
  const cardRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?cardImage:\\s*")[^"]*(")', 'g');
  servicesContent = servicesContent.replace(cardRegex, '$1' + imagePath + '$2');
}

fs.writeFileSync(servicesPath, servicesContent);
console.log('Updates complete for custom (2nd) and travel (4th) in servicesData.');
