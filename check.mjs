import { existsSync } from 'node:fs';

if (!existsSync('README.md')) throw new Error('README.md is missing');
console.log('ok');
