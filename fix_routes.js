const fs = require('fs');
let content = fs.readFileSync('src/constants.ts', 'utf-8');

const routesToAdd = {
  '家燕': '    routePoints: [[100, 15], [110, 25], [116, 40]],',
  '白鹤': '    routePoints: [[140, 70], [125, 45], [116, 29]],',
  '东方白鹳': '    routePoints: [[135, 50], [120, 33], [116, 29]],',
  '大天鹅': '    routePoints: [[105, 48], [118, 38], [111, 34]],',
  '黑脸琵鹭': '    routePoints: [[122, 39], [120, 33], [120, 23], [110, 19]],',
  '大红鹳': '    routePoints: [[36, -0.3], [36, -2.5]],',
  '雪鸮': '    routePoints: [[-100, 70], [-90, 50], [-80, 45]],',
  '游隼': '    routePoints: [[-110, 65], [-90, 30], [-70, 0], [-60, -30]],',
  '大滨鹬': '    routePoints: [[170, 65], [120, 33], [130, -15], [120, -30]],'
};

for (const [bird, route] of Object.entries(routesToAdd)) {
  const regex = new RegExp(`(name:\\s*'${bird}',\\s*latinName:\\s*'[^']+',\\s*illustration:\\s*'[^']+',\\s*avatar25d:\\s*'[^']+',)`);
  content = content.replace(regex, `$1\n${route}`);
}

fs.writeFileSync('src/constants.ts', content);
