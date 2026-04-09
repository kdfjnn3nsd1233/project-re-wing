const fs = require('fs');
let lines = fs.readFileSync('src/constants.ts', 'utf-8').split('\n');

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

let currentBird = '';
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(/name:\s*'([^']+)'/);
  if (match) {
    currentBird = match[1];
    if (routesToAdd[currentBird]) {
      // Check if routePoints already exists in the next few lines
      let hasRoute = false;
      for (let j = 1; j < 15; j++) {
        if (lines[i+j] && lines[i+j].includes('routePoints:')) {
          hasRoute = true;
          break;
        }
      }
      if (!hasRoute) {
        lines.splice(i + 1, 0, routesToAdd[currentBird]);
      }
    }
  }
}

fs.writeFileSync('src/constants.ts', lines.join('\n'));
