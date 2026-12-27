const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const topics=['BE','BF','HH','DE','Method'], levels=['foundation','intermediate','advanced'], kinds=['paper','book','guide','course','video','podcast','report'];
const errors=[];
function from(dir){return fs.readdirSync(path.join(root,'content',dir)).filter(f=>f.endsWith('.json')).sort().map(f=>{const file=path.join(root,'content',dir,f);try{return {...JSON.parse(fs.readFileSync(file,'utf8')),_file:`${dir}/${f}`}}catch(e){errors.push(`${dir}/${f}: ${e.message}`);return {_file:f,published:false}}});}
function requireText(x,...keys){for(const key of keys)if(typeof x[key]!=='string'||!x[key].trim())errors.push(`${x._file}: thiếu nội dung ${key}`);}
function choice(x,key,values){if(!values.includes(x[key]))errors.push(`${x._file}: ${key} không hợp lệ`)}
function validateURL(x,{optional=false}={}){if(optional&&!x.url)return;try{if(!['http:','https:'].includes(new URL(x.url).protocol))throw Error()}catch{errors.push(`${x._file}: URL phải bắt đầu bằng http:// hoặc https://`)}}
const pair=(a,b)=>({vi:a||'',en:b||''});
const manual=x=>Number.isFinite(Number(x.order))&&x.order!==null&&x.order!==''?Number(x.order):1000;
const date=x=>typeof x.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)?x.date:'';
const articleRows=from('articles').filter(x=>x.published===true);const ids=new Set();
for(const x of articleRows){requireText(x,'id','title_vi','title_en','summary_vi','summary_en','body_vi','body_en');choice(x,'topic',topics);choice(x,'level',levels);validateURL(x,{optional:true});if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.id||''))errors.push(`${x._file}: mã đường dẫn không hợp lệ`);if(ids.has(x.id))errors.push(`${x._file}: mã đường dẫn trùng lặp ${x.id}`);ids.add(x.id);if(x.date&&!date(x))errors.push(`${x._file}: ngày đăng phải có dạng YYYY-MM-DD`);if(x.cover&&!String(x.cover).startsWith('/uploads/')&&!/^https?:\/\//.test(x.cover))errors.push(`${x._file}: đường dẫn ảnh minh họa không hợp lệ`);}
articleRows.sort((a,b)=>date(b).localeCompare(date(a))||manual(a)-manual(b)||a._file.localeCompare(b._file));
const articles=articleRows.map(a=>({id:a.id,topic:a.topic,level:a.level,title:pair(a.title_vi,a.title_en),summary:pair(a.summary_vi,a.summary_en),body:pair(a.body_vi,a.body_en),author:a.author||'',source:a.source||'',url:a.url||'',date:date(a),featured:a.featured===true,cover:a.cover||'',coverAlt:pair(a.cover_alt_vi,a.cover_alt_en)}));
const termRows=from('glossary').filter(x=>x.published===true);
for(const x of termRows){requireText(x,'term_en','term_vi','definition_vi','definition_en','example_vi','example_en');choice(x,'topic',topics)}
const terms=termRows.map(x=>({en:x.term_en,vi:x.term_vi,topic:x.topic,def:pair(x.definition_vi,x.definition_en),example:pair(x.example_vi,x.example_en)}));
const resourceRows=from('resources').filter(x=>x.published===true).sort((a,b)=>manual(a)-manual(b)||a._file.localeCompare(b._file));
for(const x of resourceRows){requireText(x,'title','description_vi','description_en','url');choice(x,'kind',kinds);choice(x,'topic',topics);choice(x,'level',levels);validateURL(x)}
const resources=resourceRows.map(x=>({title:x.title,by:x.by||'',kind:x.kind,topic:x.topic,level:x.level,desc:pair(x.description_vi,x.description_en),url:x.url}));
if(errors.length){console.error('Không thể xuất bản. Hãy chỉnh sửa các mục sau:\n'+errors.join('\n'));process.exit(1)}
fs.mkdirSync(dist,{recursive:true});
const json=JSON.stringify({articles,terms,resources}).replace(/</g,'\\u003c');
const template=fs.readFileSync(path.join(root,'src/index.template.html'),'utf8');
if(!template.includes('__SITE_DATA__'))throw Error('Missing content placeholder');
fs.writeFileSync(path.join(dist,'index.html'),template.replace('__SITE_DATA__',()=>json),'utf8');
fs.mkdirSync(path.join(dist,'admin'),{recursive:true});
fs.copyFileSync(path.join(root,'src/admin/index.html'),path.join(dist,'admin/index.html'));
fs.writeFileSync(path.join(dist,'.nojekyll'),'');
function copyMedia(from,to){fs.mkdirSync(to,{recursive:true});for(const e of fs.readdirSync(from,{withFileTypes:true})){if(e.name.startsWith('.'))continue;const a=path.join(from,e.name),b=path.join(to,e.name);if(e.isDirectory())copyMedia(a,b);else if(e.isFile()&&/\.(png|jpe?g|webp|gif)$/i.test(e.name))fs.copyFileSync(a,b)}}
copyMedia(path.join(root,'uploads'),path.join(dist,'uploads'));
console.log(`Đã tạo website: ${articles.length} bài viết, ${terms.length} thuật ngữ, ${resources.length} nguồn tài liệu.`);
