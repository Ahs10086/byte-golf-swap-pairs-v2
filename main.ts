fs = require('fs'), f = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/' + f.slice(0, -2) + 'out', (fs.readFileSync('/input/' + f) + '').replace(/([^\n])([^\n])/gu, '$2$1'))