const fs = require('fs');

const servicesPath = 'e:/footbee-photography/src/data/servicesData.ts';
const portfolioPath = 'e:/footbee-photography/src/data/portfolioData.ts';

const updates = {
  'wedding-photography': '/wedding/wedding%20folder/wedding%203.jpg'
};

let servicesContent = fs.readFileSync(servicesPath, 'utf8');
let portfolioContent = fs.readFileSync(portfolioPath, 'utf8');

for (const [slug, imagePath] of Object.entries(updates)) {
  // Update servicesData.ts
  const heroRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?heroImage:\\s*")[^"]*(")', 'g');
  servicesContent = servicesContent.replace(heroRegex, '$1' + imagePath + '$2');
  
  const cardRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?cardImage:\\s*")[^"]*(")', 'g');
  servicesContent = servicesContent.replace(cardRegex, '$1' + imagePath + '$2');

  // Update portfolioData.ts
  const portRegex = new RegExp('(serviceSlug:\\s*"' + slug + '"[\\s\\S]*?image:\\s*")[^"]*(")', 'g');
  portfolioContent = portfolioContent.replace(portRegex, '$1' + imagePath + '$2');
}

fs.writeFileSync(servicesPath, servicesContent);
fs.writeFileSync(portfolioPath, portfolioContent);
console.log('Specific updates complete for wedding-photography.');
