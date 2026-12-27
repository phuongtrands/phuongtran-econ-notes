const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
const chunks=[...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)];
const data=JSON.parse(chunks[0][1]);
function published(dir){return fs.readdirSync(path.join(root,'content',dir)).filter(x=>x.endsWith('.json')).map(x=>JSON.parse(fs.readFileSync(path.join(root,'content',dir,x),'utf8'))).filter(x=>x.published===true)}
assert.equal(data.articles.length,published('articles').length);
assert.equal(data.terms.length,published('glossary').length);
assert.equal(data.resources.length,published('resources').length);
assert.equal(html.includes('\uFFFD'),false);
const nodes={};function node(s){return nodes[s]??={innerHTML:'',textContent:'',value:'',setAttribute(){},addEventListener(){},classList:{toggle(){}}}}
node('#site-data').textContent=chunks[0][1];const loc={hash:'#home'};
const context=vm.createContext({document:{querySelector:node,documentElement:{},querySelectorAll:()=>[]},window:{addEventListener(){},scrollTo(){}},location:loc,localStorage:{getItem(){return null},setItem(){}},URL,URLSearchParams,Intl,console});
vm.runInContext(chunks[1][1],context);const run=x=>vm.runInContext(x,context);
assert.match(node('#content').innerHTML,/Hiểu hành vi,/);run("setLang('en')");assert.match(node('#content').innerHTML,/Understanding behavior,/);assert.equal(node('#adminLink').textContent,'Content management');
loc.hash='#glossary';run('route()');assert.equal(node('#count').textContent,`${data.terms.length} results`);
loc.hash='#resources';run('route()');assert.equal(node('#count').textContent,`${data.resources.length} results`);
run("filters.kind='guide';renderList()");assert.equal(node('#count').textContent,`${data.resources.filter(x=>x.kind==='guide').length} results`);
run("filters.kind='all';filters.topic='DE';renderList()");assert.equal(node('#count').textContent,`${data.resources.filter(x=>x.topic==='DE').length} results`);
if(data.articles.length){loc.hash='#article/'+data.articles[0].id;run('route()');assert.match(node('#content').innerHTML,/article-body/)}
assert.equal(run("inlineMd('**bold** and *italic*')"),'<strong>bold</strong> and <em>italic</em>');
assert.match(run("paragraphize('## Heading\\nText\\n\\n- Item 1\\n- Item 2')"),/<h2>Heading<\/h2><p>Text<\/p><ul><li>Item 1<\/li><li>Item 2<\/li><\/ul>/);
assert.equal(run("mediaUrl('/uploads/chart.png')"),'uploads/chart.png');
assert.equal(run("mediaUrl('/uploads/../private.png')"),'');
assert.equal(run("inlineMd('[unsafe](javascript:alert)')"),'unsafe');
assert.match(run("inlineMd('<script>alert(1)</script>')"),/&lt;script&gt;/);
const admin=fs.readFileSync(path.join(root,'dist/admin/index.html'),'utf8');
assert.match(admin,/https:\/\/app\.pagescms\.org\//);
new Function(admin.match(/<script>([\s\S]*?)<\/script>/)[1]);
console.log('PASS: published content counts, both languages, glossary, resource filtering, article reading, safe Markdown and image links, CMS entry.');
