const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync(
    '/Users/jerlinjoy/Wearhouse/terminal-portfolio/public/RESUME_JERLIN_V4.pdf'
);

pdf(dataBuffer)
    .then(function (data) {
        fs.writeFileSync('/tmp/parsed_resume.txt', data.text);
        console.log('PDF parsed successfully');
    })
    .catch(function (err) {
        console.error('Error parsing PDF:', err);
    });
