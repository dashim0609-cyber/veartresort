const fs=require('fs'),path=require('path'),assert=require('assert/strict'),vm=require('vm');
const root=path.join(__dirname,'..');
const pages=fs.readdirSync(root).filter(f=>f.endsWith('.html')&&!f.startsWith('preview-'));
assert.equal(pages.length,19);
let header;
for(const file of pages){
const html=fs.readFileSync(path.join(root,file),'utf8');
const current=html.match(/<header[\s\S]*?<\/header>/)?.[0];assert(current,`header ${file}`);if(header)assert.equal(current,header,`shared header ${file}`);else header=current;
assert(!html.includes('Листайте — здесь собран ваш'));
assert(html.includes('revisions.css?v=20261223b'));
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
const ref=m[1];if(/^(?:https?:|tel:|mailto:)/.test(ref))continue;
const [filepart,anchor]=ref.split('#');const name=filepart.split('?')[0];assert(fs.existsSync(path.join(root,name)),`${file}: missing ${name}`);
if(anchor){const target=fs.readFileSync(path.join(root,name),'utf8');assert(target.includes(`id="${anchor}"`),`${file}: missing anchor ${anchor}`)}
}
const stack=[];const voids=new Set(['meta','link','img','input','br','hr','source','area','wbr','col']);
for(const t of html.matchAll(/<(\/)?([a-z][\w-]*)\b[^>]*>/gi)){let name=t[2].toLowerCase();if(voids.has(name)||t[0].endsWith('/>'))continue;if(t[1])assert.equal(stack.pop(),name,`${file}: tag mismatch ${name}`);else stack.push(name)}assert.equal(stack.length,0,`${file}: unclosed tags`);
}
for(const cssName of ['styles.css','revisions.css']){const css=fs.readFileSync(path.join(root,cssName),'utf8');for(const m of css.matchAll(/url\(['"]?([^)'"\s]+)/g)){if(m[1].startsWith('http'))continue;assert(fs.existsSync(path.join(root,m[1])),`missing CSS asset ${m[1]}`)}}
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.equal((home.match(/class="room-card reasons-slide/g)||[]).length,14);
const stub={classList:{toggle(){},remove(){}},addEventListener(){}};
vm.runInNewContext(fs.readFileSync(path.join(root,'script.js'),'utf8'),{document:{body:stub,querySelector(){return null},querySelectorAll(){return []},addEventListener(){}},location:{pathname:'/veartresort/contacts.html'}});
console.log(`PASS: ${pages.length} pages, shared navigation, relative files and anchors, HTML nesting, CSS assets, 14 slides, inner-page JS initialization.`);
