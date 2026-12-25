import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const context={window:{}};
vm.createContext(context);
for(const file of ['content.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const pages=context.window.EmbedizSite.pages;
const siteURL='https://fev20.github.io/Embediz/';
const titles=new Set();
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
for(const page of pages){
  const html=fs.readFileSync(path.join(root,page.path,'index.html'),'utf8');
  assert(html.includes('<main id="main" tabindex="-1">')&&!html.includes('<main id="main" tabindex="-1"></main>'),`Empty body: ${page.path}`);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`Expected one main heading: ${page.path}`);
  const title=html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title),`Duplicate title: ${title}`);titles.add(title);
  assert(html.includes(`<link rel="canonical" href="${siteURL+page.path}">`),`Canonical: ${page.path}`);
  assert(sitemap.includes(`<loc>${siteURL+page.path}</loc>`),`Sitemap: ${page.path}`);
  assert(!html.includes('href="#/'),`Hash navigation: ${page.path}`);
  const structured=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert(structured&&JSON.parse(structured[1])['@graph'].length>=3,`Structured data: ${page.path}`);
  for(const [,attr,raw] of html.matchAll(/\b(href|src)="([^"]+)"/g)){
    if(!raw||raw.startsWith('#')||/^(https?:|mailto:|data:)/.test(raw))continue;
    const url=new URL(raw,siteURL+page.path);
    const relative=decodeURIComponent(url.pathname.slice('/Embediz/'.length));
    assert(url.pathname.startsWith('/Embediz/'),`Outside project root: ${raw}`);
    const file=path.join(root,relative.endsWith('/')||!relative?relative+'index.html':relative);
    assert(fs.existsSync(file),`Broken ${attr} on ${page.path}: ${raw}`);
    if(url.hash && file.endsWith('.html')){
      const target=decodeURIComponent(url.hash.slice(1));
      assert(fs.readFileSync(file,'utf8').includes(`id="${target}"`),`Broken section on ${page.path}: ${raw}`);
    }
  }
}
assert(!fs.readFileSync(path.join(root,'404.html'),'utf8').includes('<link rel="canonical"'));
assert(fs.readFileSync(path.join(root,'404.html'),'utf8').includes('noindex,follow'));
assert.equal((sitemap.match(/<loc>/g)||[]).length,pages.length);
console.log(`Verified ${pages.length} complete HTML pages, local links, metadata and sitemap.`);

const study=context.window.EMBEDIZ.projects.find(p=>p.id==='secure-boot');
const [firmware,hardware]=study.topics;
assert.equal(firmware.id,'firmware');
assert.equal(hardware.id,'hardware');
for (const route of ['','projects/','projects/secure-boot/','notes/','notes/beyond-doom/','members/','resources/']){
  const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  for(const topic of study.topics){
    assert(html.includes(topic.title)&&html.includes(topic.period),`Missing ${topic.id} schedule on /${route}`);
  }
}
const studyPage=fs.readFileSync(path.join(root,'projects/secure-boot/index.html'),'utf8');
for(const topic of study.topics){
  const section=studyPage.split('id="'+topic.id+'"')[1]?.split('</section>')[0];
  assert(section?.includes(topic.summary)&&section.includes(topic.period),`Mismatched ${topic.id} details`);
}

for (const route of ['projects/','notes/','members/','resources/']){
  const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  for(const [index,topic] of study.topics.entries()){
    assert(html.includes(topic.summary),`Missing ${topic.id} topic on /${route}`);
    if(route!=='notes/') assert(html.includes('projects/secure-boot/#'+topic.id));
    if(route==='notes/'||route==='resources/') assert(html.includes('notes/beyond-doom/#note-'+index));
  }
  assert(!html.includes('명단 업데이트 예정'));
}
console.log('Verified both fields, dates and deep links across the four directories.');

const orderedProjects=Array.from(context.window.EMBEDIZ.projects,p=>p.id);
assert.deepEqual(orderedProjects,['doom-camera','secure-boot']);
const projectsDir=path.join(root,'projects');
const published=fs.readdirSync(projectsDir,{withFileTypes:true})
  .filter(item=>item.isDirectory() && fs.existsSync(path.join(projectsDir,item.name,'index.html')))
  .map(item=>item.name).sort();
assert.deepEqual(published,[...orderedProjects].sort(),'Stale or missing project page');
for(const route of ['projects','notes','members','resources']){
  const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  const headings=[...html.matchAll(/<h2\b[^>]*>Embediz (\d+)차/g)].map(match=>match[1]);
  assert.deepEqual(headings,['1','2'],`Incorrect project order on /${route}/`);
}
const listing=fs.readFileSync(path.join(projectsDir,'index.html'),'utf8');
assert.deepEqual([...listing.matchAll(/data-project-filter="([^"]+)"/g)].map(m=>m[1]),['all',...orderedProjects]);
assert.match(listing,/id="project-count"[^>]*>프로젝트 2개</);
console.log('Verified project order, filter options, project count and published directories.');
const members=fs.readFileSync(path.join(root,'members','index.html'),'utf8');
const rosters=[...members.matchAll(/<section class="team-project"[^>]*>([\s\S]*?)<\/section>/g)].map(m=>m[1]);
assert.equal(rosters.length,orderedProjects.length);
for(const [index,id] of orderedProjects.entries()){
  const roster=rosters[index];
  const group=context.window.EMBEDIZ.teams.find(team=>team.id===id);
  assert.equal((roster.match(/class="member-grid"/g)||[]).length,1);
  assert.equal((roster.match(/프로젝트 자세히 보기/g)||[]).length,1);
  assert(roster.includes(`href="../projects/${id}/">프로젝트 자세히 보기`));
  const people=[...roster.matchAll(/<h3>([^<]+)<\/h3><p class="role">([^<]+)<\/p>/g)].map(m=>[m[1],m[2]]);
  assert.deepEqual(people,Array.from(group.members,m=>[m.name,m.role]));
  assert.equal(new Set(people.map(([name])=>name)).size,people.length);
  assert.equal(people.filter(([,role])=>role==='Project Manager').length,1);
}
assert(!members.includes('펌웨어 연구팀')&&!members.includes('하드웨어 연구팀'));
console.log('Verified one roster per project, member names, roles and matching detail links.');
const notes=fs.readFileSync(path.join(root,'notes','index.html'),'utf8');
const filters=[...notes.matchAll(/data-note-filter="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(filters.slice(0,3),['전체','1차','2차']);
const notePaths=html=>[...html.matchAll(/class="note-row[^"]*"[^>]*href="[^"]*?notes\/([^"]+)"/g)].map(m=>m[1]);
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
const inOrder=orderedProjects.flatMap(id=>Array.from(context.window.EMBEDIZ.notes)
  .filter(note=>note.project===id).map(note=>note.id+'/'));
assert.equal(inOrder.length,context.window.EMBEDIZ.notes.length);
assert.deepEqual(notePaths(home),inOrder);
assert.deepEqual(notePaths(notes),inOrder.flatMap(path=>path==='beyond-doom/'
  ? Array.from(study.topics,(_,index)=>path+'#note-'+index) : [path]));
console.log('Verified home and research note links in project order.');
