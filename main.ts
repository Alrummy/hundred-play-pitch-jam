const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// A postal worker turns gravity flips into a rooftop delivery gimmick.
const text = 'Name: Gravity Postman\nHook: You deliver letters in a city where gravity flips every ten seconds, so every route is a falling puzzle you solve mid-air.\nCore loop: In the first 30 seconds you grab a letter, sprint, jump, and ride a gravity flip to land on a rooftop mailbox before the parcel timer runs out.\nWhy replay: Each run shuffles which streets flip up, down or sideways and swaps the parcel\'s fragility rule, so the same block becomes a new route to master for a faster time.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
