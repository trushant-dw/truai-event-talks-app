const fs = require('fs');
const path = require('path');

// Read template HTML
const htmlTemplatePath = path.join(__dirname, 'template.html');
let htmlContent = fs.readFileSync(htmlTemplatePath, 'utf8');

// Read CSS
const cssPath = path.join(__dirname, 'style.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

// Read JavaScript
const jsPath = path.join(__dirname, 'script.js');
const jsContent = fs.readFileSync(jsPath, 'utf8');


// Inject CSS and JS into HTML
htmlContent = htmlContent.replace('<style id="inlined-css"></style>', `<style>${cssContent}</style>`);
htmlContent = htmlContent.replace('<script id="inlined-js"></script>', `<script>${jsContent}</script>`);

// Write the final index.html
const outputPath = path.join(__dirname, 'index.html');
fs.writeFileSync(outputPath, htmlContent, 'utf8');

console.log('index.html generated successfully!');
