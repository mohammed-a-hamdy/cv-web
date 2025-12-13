const fs = require('fs');
let pdf = require('pdf-parse');
// Handle potential ESM default export in CJS
if (typeof pdf !== 'function' && pdf.default) {
    pdf = pdf.default;
}
const path = require('path');

async function extract() {
    const pdfPath = path.join(__dirname, '..', 'Mohammed Ahmed CV_251212.pdf');
    // console.log('Reading file from:', pdfPath);

    try {
        if (!fs.existsSync(pdfPath)) {
            console.error('File does NOT exist at path');
            return;
        }
        const dataBuffer = fs.readFileSync(pdfPath);
        const data = await pdf(dataBuffer);

        console.log('Text length:', data.text.length);
        console.log('Preview:', JSON.stringify(data.text.substring(0, 200)));

        fs.writeFileSync(path.join(__dirname, 'cv-text.txt'), data.text);
        console.log('Successfully saved to cv-text.txt');
    } catch (e) {
        console.error('Error extracting PDF:', e.message);
    }
}

extract();
