const fs = require('fs');
const path = require('path');

const pdfPath = path.join(__dirname, '..', 'Mohammed Ahmed CV_251212.pdf');
console.log('Path:', pdfPath);

try {
    const stats = fs.statSync(pdfPath);
    console.log('File size:', stats.size);
    console.log('File exists and is accessible.');
} catch (e) {
    console.log('Error accessing file:', e.message);
}
