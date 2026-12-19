// Сборка объединяет модули JS, сжимает JS и CSS и копирует только публичные ресурсы.
const esbuild = require('esbuild');
const fs = require('node:fs');
fs.mkdirSync('dist', {recursive:true});
fs.copyFileSync('public/index.html','dist/index.html');
fs.cpSync('public/assets','dist/assets',{recursive:true});
esbuild.buildSync({entryPoints:['public/js/app.js','public/css/style.css'],outbase:'public',
  bundle:true,minify:true,target:'es2022',outdir:'dist',external:['/assets/*']});
console.log('Готово: dist/index.html, dist/js/app.js, dist/css/style.css');
