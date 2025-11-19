import fs from 'fs';
import PNG from 'png-js';

const png = PNG.load('./assests/map.png');

png.decode((data) => {
  const IMAGE_WIDTH = png.width;
  const result = {};

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const pixelIndex = i / 4;
    const x = pixelIndex % IMAGE_WIDTH;
    const y = Math.floor(pixelIndex / IMAGE_WIDTH);

    if (r === 0 && g === 255 && b === 0) {
      if(result[y]){
        result[y].push(x);
      }else{
        result[y] = [x];
      }
    }
  }

  console.log(`Found ${result.length} wall pixels`);
  fs.writeFileSync(
    './mapBounds.js',
    'export const mapBounds = ' + JSON.stringify(result),
  );
});
