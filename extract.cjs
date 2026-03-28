const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('./resume.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('./resume.txt', data.text);
    console.log("PDF extraction complete.");
}).catch(function(err) {
    console.error("Error reading PDF:", err);
});
