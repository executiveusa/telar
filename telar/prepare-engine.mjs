import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const engine=resolve(root,'vendor/open-design');
const revision='10f3f96e7d3cadcadd25b2b2f3a188c96877be0e';
if(!existsSync(resolve(engine,'package.json')))throw Error('Inicializa primero los submódulos de TELAR.');
if(execFileSync('git',['-C',engine,'rev-parse','HEAD'],{encoding:'utf8'}).trim()!==revision)throw Error('Revisión del motor no verificada; no se aplicaron cambios.');
const localeScript="(function(){try{var k='open-design:locale',s='open-design:locale-source';if(localStorage.getItem(s)!=='manual'||!localStorage.getItem(k)){localStorage.setItem(k,'es-ES');localStorage.setItem(s,'manual')}}catch(e){}})();";
const patches=[
['apps/web/app/layout.tsx',"title: 'OpenDesign'","title: 'TELAR — Teje ideas. Crea universos.'"],
['apps/web/app/layout.tsx',"<html lang='en'","<html lang='es-ES'"],
['apps/web/app/layout.tsx',"<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />","<script dangerouslySetInnerHTML={{ __html: "+JSON.stringify(localeScript)+" }} />\n        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />"],
['apps/web/src/i18n/locales/es-ES.ts',"'app.brand': 'OpenDesign'","'app.brand': 'TELAR'"],
['apps/web/src/i18n/locales/es-ES.ts',"'settings.welcomeTitle': 'Te damos la bienvenida a OpenDesign'","'settings.welcomeTitle': 'Te damos la bienvenida a TELAR'"],
];
const changes=new Map();
for(const [file,from,to] of patches){const p=resolve(engine,file);let content=changes.get(p)??readFileSync(p,'utf8');if(content.includes(to))continue;if(content.split(from).length!==2)throw Error('Ancla de parche no coincide: '+file);changes.set(p,content.replace(from,to));}
for(const [p,c] of changes)writeFileSync(p,c);
console.log('TELAR wrapper applied; original engine revision preserved. Spanish uses bundled es-ES; manual locale selection preserved.');
