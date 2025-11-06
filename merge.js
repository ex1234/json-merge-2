import { readFileSync } from 'fs'
const files = process.argv.slice(2)
if(!files.length){ console.log('Usage: node merge.js a.json b.json ...'); process.exit(1) }
const out = {}
for(const f of files){ Object.assign(out, JSON.parse(readFileSync(f,'utf-8'))) }
console.log(JSON.stringify(out,null,2))
