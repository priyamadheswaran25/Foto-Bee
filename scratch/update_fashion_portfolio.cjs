const fs = require('fs');

const portfolioPath = 'e:/footbee-photography/src/data/portfolioData.ts';

const updates = {
  'fashion-photography': '/wedding/fashion/2.webp'
};

let portfolioContent = fs.readFileSync(portfolioPath, 'utf8');

for (const [slug, imagePath] of Object.entries(updates)) {
  const portRegex = new RegExp('(serviceSlug:\\s*"' + slug + '"[\\s\\S]*?image:\\s*")[^"]*(")', 'g');
  portfolioContent = portfolioContent.replace(portRegex, '$1' + imagePath + '$2');
}

fs.writeFileSync(portfolioPath, portfolioContent);
console.log('Specific updates complete for fashion-photography in portfolioData only.');
