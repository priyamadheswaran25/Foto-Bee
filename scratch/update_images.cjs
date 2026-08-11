const fs = require('fs');
const path = require('path');

const baseDir = 'e:/footbee-photography/public/wedding';
const servicesPath = 'e:/footbee-photography/src/data/servicesData.ts';
const portfolioPath = 'e:/footbee-photography/src/data/portfolioData.ts';

const folders = {
  'wedding-photography': 'wedding folder',
  'pre-wedding-photography': 'pre wedding',
  'event-photography': 'event',
  'fashion-photography': 'fashion',
  'product-photography': 'product',
  'corporate-photography': 'corporate',
  'portrait-photography': 'portrait',
  'baby-maternity-photography': 'baby',
  'candid-photography': 'candid',
  'cinematic-photography': 'cinematic',
  'custom-photography': 'custom',
  'traditional-photography': 'traditional',
  'drone-photography': 'drone',
  'street-photography': 'street',
  'festival-photography': 'festival',
  'travel-photography': 'travel'
};

let servicesContent = fs.readFileSync(servicesPath, 'utf8');
let portfolioContent = fs.readFileSync(portfolioPath, 'utf8');

for (const [slug, folderName] of Object.entries(folders)) {
  const dirPath = path.join(baseDir, folderName);
  let files = [];
  if (fs.existsSync(dirPath)) {
    files = fs.readdirSync(dirPath).filter(f => f.match(/\.(jpg|jpeg|png|webp|avif)$/i));
  }
  
  if (files.length > 0) {
    const firstImage = '/wedding/' + encodeURIComponent(folderName) + '/' + encodeURIComponent(files[0]);
    const allImages = files.map(f => '/wedding/' + encodeURIComponent(folderName) + '/' + encodeURIComponent(f));
    
    // Update servicesData.ts
    const heroRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?heroImage:\\s*")[^"]*(")', 'g');
    servicesContent = servicesContent.replace(heroRegex, '$1' + firstImage + '$2');
    
    const cardRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?cardImage:\\s*")[^"]*(")', 'g');
    servicesContent = servicesContent.replace(cardRegex, '$1' + firstImage + '$2');
    
    // update galleryImages 
    const galleryRegex = new RegExp('(id:\\s*"' + slug + '"[\\s\\S]*?galleryImages:\\s*\\[)([\\s\\S]*?)(\\])', 'g');
    const newGallery = '\n      ' + allImages.map(img => '"' + img + '"').join(',\n      ') + '\n    ';
    servicesContent = servicesContent.replace(galleryRegex, '$1' + newGallery + '$3');

    // Update portfolioData.ts
    const portRegex = new RegExp('(serviceSlug:\\s*"' + slug + '"[\\s\\S]*?image:\\s*")[^"]*(")', 'g');
    portfolioContent = portfolioContent.replace(portRegex, '$1' + firstImage + '$2');
  }
}

fs.writeFileSync(servicesPath, servicesContent);
fs.writeFileSync(portfolioPath, portfolioContent);
console.log('Update complete.');
