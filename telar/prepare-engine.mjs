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
['apps/web/app/layout.tsx',"icon: '/app-icon.png'","icon: '/telar-icon.svg'"],
['apps/web/app/layout.tsx',"apple: '/app-icon.png'","apple: '/telar-icon.svg'"],
['apps/web/app/layout.tsx',"themeColor: '#f7f7f7'","themeColor: '#eae4d8'"],
['apps/web/src/i18n/locales/en.ts',"'app.brand': 'OpenDesign'","'app.brand': 'TELAR'"],
['apps/web/src/i18n/locales/en.ts',"'settings.welcomeTitle': 'Welcome to OpenDesign'","'settings.welcomeTitle': 'Welcome to TELAR'"],
['apps/web/src/i18n/locales/en.ts',"'settings.onboardingCloudTitle': 'Welcome to OpenDesign'","'settings.onboardingCloudTitle': 'Welcome to TELAR'"],
['apps/web/src/i18n/locales/es-ES.ts',"'settings.onboardingCloudTitle': 'Te damos la bienvenida a OpenDesign'","'settings.onboardingCloudTitle': 'Te damos la bienvenida a TELAR'"],
['apps/web/src/i18n/locales/en.ts',"'settings.onboardingCreateBody': 'Describe the site, app, deck, image, or video you want. OpenDesign will create a project and keep the work editable.'","'settings.onboardingCreateBody': 'Describe the site, app, deck, image, or video you want. TELAR will create a project and keep the work editable.'"],
['apps/web/src/i18n/locales/es-ES.ts',"'settings.onboardingCreateBody': 'Describe el sitio web, la app, la presentación, la imagen o el vídeo que quieres. OpenDesign creará un proyecto y mantendrá el trabajo editable.'","'settings.onboardingCreateBody': 'Describe el sitio web, la aplicación, la presentación, la imagen o el video que quieres. TELAR creará un proyecto y mantendrá el trabajo editable.'"],
['apps/web/app/layout.tsx',"title: 'OpenDesign'","title: 'TELAR — El diseño sigue siendo tuyo.'"],
['apps/web/app/layout.tsx',"<html lang='en'","<html lang='es-ES'"],
['apps/web/app/layout.tsx',"<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />","<script dangerouslySetInnerHTML={{ __html: "+JSON.stringify(localeScript)+" }} />\n        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />"],
['apps/web/src/i18n/locales/es-ES.ts',"'app.brand': 'OpenDesign'","'app.brand': 'TELAR'"],
['apps/web/src/i18n/locales/es-ES.ts',"'settings.welcomeTitle': 'Te damos la bienvenida a OpenDesign'","'settings.welcomeTitle': 'Te damos la bienvenida a TELAR'"],
];
const changes=new Map();
for(const [file,from,to] of patches){const p=resolve(engine,file);let content=changes.get(p)??readFileSync(p,'utf8');if(content.includes(to))continue;if(content.split(from).length!==2)throw Error('Ancla de parche no coincide: '+file);changes.set(p,content.replace(from,to));}
const brandRoot=resolve(root,'telar/public/brand');
const assets=['telar.svg','telar-icon.svg','telar-loading-intro.svg'].map(name=>[resolve(engine,'apps/web/public',name),readFileSync(resolve(brandRoot,name),'utf8')]);
for(const [p,c] of changes)writeFileSync(p,c);
for(const [p,c] of assets)writeFileSync(p,c);
console.log('TELAR wrapper applied; original engine revision preserved. Spanish uses bundled es-ES; manual locale selection preserved.');
