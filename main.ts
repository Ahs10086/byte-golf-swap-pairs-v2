import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const data = readFileSync('/input/' + file, 'utf8');
writeFileSync('/output/' + file.slice(0, -2) + 'out', data.replace(/([^\n])([^\n])/gu, '$2$1'));
