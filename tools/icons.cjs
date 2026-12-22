// Run from the repository root with Node and sharp 0.34.3. No runtime dependency.
const sharp = require('sharp');
const fs = require('node:fs');
const out = 'meditation/icons/';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
 <radialGradient id="bg"><stop stop-color="#38241a"/><stop offset=".69" stop-color="#201813"/><stop offset="1" stop-color="#151411"/></radialGradient>
 <linearGradient id="light" x1="20%" y1="0%" x2="78%" y2="100%"><stop stop-color="#c88a5a"/><stop offset=".24" stop-color="#ffdfaa"/><stop offset=".51" stop-color="#b97545"/><stop offset=".8" stop-color="#ffdaa1"/><stop offset="1" stop-color="#d29161"/></linearGradient>
 <path id="wave" d="M512 236 C665 148 737 280 780 418 S814 649 642 735 S393 877 279 699 S196 373 322 319 S440 277 512 236Z"/>
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
</defs>
<rect width="1024" height="1024" fill="url(#bg)"/>
<g fill="none">
 <circle cx="512" cy="512" r="366" stroke="#f6ce9a" stroke-width="14"/>
 <circle cx="512" cy="512" r="305" stroke="#dea96d" stroke-width="6" opacity=".36"/>
 <use href="#wave" stroke="#ff9e4c" stroke-width="35" filter="url(#glow)" opacity=".55"/>
 <use href="#wave" stroke="url(#light)" stroke-width="13"/>
</g>
<circle cx="512" cy="512" r="39" fill="#ffb562" filter="url(#glow)" opacity=".4"/>
<circle cx="512" cy="512" r="36" fill="#ffdeb1"/>
</svg>`;
(async () => {
 fs.writeFileSync(out+'silence.svg',svg);
 for(const size of [180,192,512,1024]) {
  await sharp(Buffer.from(svg)).resize(size).png().toFile(out+'icon-'+size+'.png');
 }
})();
