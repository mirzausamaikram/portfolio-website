const fs = require('fs');
const path = require('path');

const sourceDirectories = [
    'assets',
    'css',
    'images',
    'js',
];

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist', { recursive: true });

for (const fileName of ['index.html', 'robots.txt', 'sitemap.xml']) {
    if (fs.existsSync(fileName)) {
        fs.copyFileSync(fileName, path.join('dist', fileName));
    }
}

for (const directoryName of sourceDirectories) {
    fs.cpSync(directoryName, path.join('dist', directoryName), { recursive: true });
}
