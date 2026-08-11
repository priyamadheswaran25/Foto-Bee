const fs = require('fs');

const portfolioPath = 'e:/footbee-photography/src/data/portfolioData.ts';

const updates = {
  'custom-photography': '/wedding/custom/2.jpg',
  'travel-photography': '/wedding/travel/2.avif'
};

let portfolioContent = fs.readFileSync(portfolioPath, 'utf8');

for (const [slug, imagePath] of Object.entries(updates)) {
  const portRegex = new RegExp('(serviceSlug:\\s*"' + slug + '"[\\s\\S]*?image:\\s*")[^"]*(")', 'g');
  portfolioContent = portfolioContent.replace(portRegex, '$1' + imagePath + '$2');
}

fs.writeFileSync(portfolioPath, portfolioContent);
console.log('Specific updates complete for custom and travel in portfolioData only.');
