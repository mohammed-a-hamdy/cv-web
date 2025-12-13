const fs = require('fs');
const PDFParser = require("pdf2json");
const path = require('path');

const pdfParser = new PDFParser(this, 1); // 1 = text only

pdfParser.on("pdfParser_dataError", errData => console.error(errData.parserError));
pdfParser.on("pdfParser_dataReady", pdfData => {
    const rawText = pdfParser.getRawTextContent();
    console.log('Extracted Text Length:', rawText.length);
    fs.writeFileSync(path.join(__dirname, 'cv-text.txt'), rawText);
    fs.writeFileSync(path.join(__dirname, 'cv-data.json'), JSON.stringify(pdfData));
    console.log('Saved to cv-text.txt and cv-data.json');
});

const pdfPath = path.join(__dirname, '..', 'Mohammed Ahmed CV_251212.pdf');
pdfParser.loadPDF(pdfPath);
