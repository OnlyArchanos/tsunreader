const fs = require('fs');
const files = [
  'app/random/page.js',
  'app/page.js',
  'app/manga/[id]/page.js',
  'app/library/page.js',
  'components/MangaCard.js',
  'components/HeroSection.js',
  'components/Navbar.js'
];
files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/'\/placeholder\.png'/g, "'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'");
    fs.writeFileSync(f, content);
  }
});
console.log('Fixed placeholders!');
