import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const engine=resolve(root,'vendor/open-design');
const revision='10f3f96e7d3cadcadd25b2b2f3a188c96877be0e';
if(!existsSync(resolve(engine,'package.json')))throw Error('Inicializa primero los submódulos de TELAR.');
if(execFileSync('git',['-C',engine,'rev-parse','HEAD'],{encoding:'utf8'}).trim()!==revision)throw Error('Revisión del motor no verificada; no se aplicaron cambios.');
const patches=[
['apps/web/app/layout.tsx',"title: 'OpenDesign'","title: 'TELAR — Teje ideas. Crea universos.'"],
['apps/web/app/layout.tsx',"<html lang='en'","<html lang='es-MX'"],
['apps/web/src/i18n/index.tsx',"if (typeof window === 'undefined') return 'en';","if (typeof window === 'undefined') return 'es-ES';"],
['apps/web/src/i18n/index.tsx',`  const hostOsLocale = readDesktopHostOsLocale();
  if (hostOsLocale) {
    const fromHost = resolveSystemLocale([hostOsLocale]);
    if (fromHost) return fromHost;
  }
  const detected = resolveSystemLocale(
    navigator.languages?.length ? navigator.languages : [navigator.language],
  );
  return detected ?? 'en';`, "  return 'es-ES'; // TELAR: default Spanish; explicit user selection still wins."],
];
const changes=new Map();
for(const [file,from,to] of patches){const p=resolve(engine,file);let content=changes.get(p)??readFileSync(p,'utf8');if(content.includes(to))continue;if(content.split(from).length!==2)throw Error('Ancla de parche no coincide: '+file);changes.set(p,content.replace(from,to));}
for(const [p,c] of changes)writeFileSync(p,c);
console.log('TELAR wrapper applied; original engine revision preserved. Spanish uses bundled es-ES; manual locale selection preserved.');
