// SPDX-License-Identifier: GPL-3.0-or-later
// Convert FrankieT19's slot. advance fallback artwork to SuperFW shelf BMPs.
const fs=require('fs'),src=fs.readFileSync('slot-advance/common/slot_assets.h','utf8')
const root='SD_CARD/SYSTEM/SLOT/'
for(const name of ['GBA','GB','GBC']){
 const w=name==='GBA'?120:104,h=w===120?71:112
 const a=src.split('slot_fallback_'+name.toLowerCase()+'[')[1].split('};')[0].match(/0x[0-9a-f]+/gi).map(Number)
 if(a.length!==w*h)throw Error(name)
 const b=Buffer.alloc(54+w*h*2)
 b.write('BM')
 for(const [i,v] of [[2,b.length],[10,54],[14,40],[18,w],[22,h],[26,0x100001],[34,b.length-54]])b.writeUInt32LE(v,i)
 a.forEach((p,i)=>b.writeUInt16LE(p===32768?31775:((p&31)<<10)|(p&992)|(p>>10),54+2*((h-1-Math.floor(i/w))*w+i%w)))
 fs.mkdirSync(root+'CARTS/'+name,{recursive:true})
 fs.mkdirSync('SD_CARD/Games/'+name,{recursive:true})
 fs.writeFileSync(root+name+'.bmp',b)
 console.log(name,b.length)
}
