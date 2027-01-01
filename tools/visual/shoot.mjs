// node tools/visual/shoot.mjs <game folder> <output folder> [conditions] [views] [lvl]
import {open,match,step,shot} from './rig.mjs';import {VIEWS,place} from './views.mjs';import fs from 'node:fs';
const [,,root,out,tods='day,gold,rain,night',vs=Object.keys(VIEWS).join(','),lvl='2']=process.argv;fs.mkdirSync(out,{recursive:true});
for(const t of tods.split(',')){const g=await open(fs.realpathSync(root),{lvl});await match(g.pg,t);for(const v of vs.split(',')){await place(g.pg,v);await step(g.pg,3);const t0=Date.now();await shot(g.pg,`${out}/${t}_${v}.jpg`);console.log(t,v,Date.now()-t0)}if(g.errs.length)console.log('ERR',[...new Set(g.errs)].slice(0,5));await g.close()}
