const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'pt-econ-cms-test-'));
try{
  for(const dir of ['content','src','scripts','uploads'])fs.cpSync(path.join(root,dir),path.join(scratch,dir),{recursive:true});
  const put=(dir,name,data)=>fs.writeFileSync(path.join(scratch,'content',dir,name+'.json'),JSON.stringify(data),'utf8');
  const fixtureArticle={id:'cms-qa-entry',title_vi:'Kiểm tra bài mới',title_en:'Test new article',summary_vi:'Tóm tắt',summary_en:'Summary',body_vi:'## Ví dụ\nBài mới.',body_en:'## Example\nNew article.',topic:'BE',level:'foundation',published:true,featured:false};
  const fixtureTerm={term_en:'CMS QA term',term_vi:'Thuật ngữ kiểm tra',definition_vi:'Định nghĩa',definition_en:'Definition',example_vi:'Ví dụ',example_en:'Example',topic:'BE',published:true};
  const fixtureResource={title:'CMS QA resource',by:'Example',kind:'paper',topic:'DE',level:'foundation',description_vi:'Tài liệu kiểm tra',description_en:'Test resource',url:'https://example.com/',published:true};
  put('articles','cms-qa',fixtureArticle);put('articles','cms-qa-draft',{...fixtureArticle,id:'cms-qa-draft',title_vi:'Bản nháp bí mật thử nghiệm',published:false});put('glossary','cms-qa',fixtureTerm);put('resources','cms-qa',fixtureResource);
  const build=()=>cp.spawnSync(process.execPath,['scripts/build.cjs'],{cwd:scratch,encoding:'utf8'});
  const first=build();assert.equal(first.status,0,first.stderr);
  const getData=()=>JSON.parse(fs.readFileSync(path.join(scratch,'dist/index.html'),'utf8').match(/<script id="site-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  let d=getData();assert(d.articles.some(x=>x.id==='cms-qa-entry'));assert(!d.articles.some(x=>x.id==='cms-qa-draft'));assert(d.terms.some(x=>x.en==='CMS QA term'));assert(d.resources.some(x=>x.title==='CMS QA resource'));
  put('articles','cms-qa',{...fixtureArticle,title_en:'Edited from the CMS'});const edit=build();assert.equal(edit.status,0,edit.stderr);assert(getData().articles.some(x=>x.title.en==='Edited from the CMS'));
  put('articles','cms-qa',{...fixtureArticle,published:false});const unpublish=build();assert.equal(unpublish.status,0,unpublish.stderr);assert(!getData().articles.some(x=>x.id==='cms-qa-entry'));
  put('articles','cms-qa',{...fixtureArticle,body_en:''});const bad=build();assert.notEqual(bad.status,0);assert.match(bad.stderr,/body_en/);
  console.log('PASS: new articles, terms and resources publish; edits update; drafts and unpublished entries stay out; incomplete bilingual content is rejected.');
}finally{const tmp=path.resolve(os.tmpdir());const checked=path.resolve(scratch);if(checked.startsWith(tmp+path.sep)&&path.basename(checked).startsWith('pt-econ-cms-test-'))fs.rmSync(checked,{recursive:true,force:true})}
