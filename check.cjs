// Offline structural and interaction tests. This small DOM simulation does not render CSS.
// Run node check.cjs for the site or node check.cjs <preview.html> for a trusted export.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {resolveObjectURL} = require('node:buffer');
const read = name => fs.readFileSync(path.resolve(__dirname,name), 'utf8');
const preview = Boolean(process.argv[2]);
const source = read(process.argv[2] || 'public/index.html');
const html = source.split('<script>')[0];
const css = preview ? [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n') : read('public/style.css');
const js = preview ? source.split('<script>').pop().split('</script>')[0] : read('public/work.js');
assert.equal(JSON.parse(read('vercel.json')).outputDirectory,'public');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate element ID');
function resource(url) {
  if (url.startsWith('#')) return assert.ok(ids.includes(url.slice(1)),url);
  if (/^(?:https:|data:)/.test(url)) return;
  if (preview) return assert.ok(url.startsWith('data:'),'Expected embedded asset: '+url.slice(0,70));
  assert.ok(fs.statSync(path.resolve(__dirname,'public',url)).size>0,url);
}
for (const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) resource(url);
const headings = [...html.matchAll(/<h2[^>]*>([^<]+)/g)].map(m=>m[1].trim());
assert.deepEqual(headings,['What I Would Bring to Your Organization','About Me','Core Competencies','Selected Projects','Contacts']);
const groups = {all:'All',pm:'Project Management',analysis:'Data Analysis',engineering:'Data Engineering',ml:'Machine Learning'};
const expected = {
  faan: ['pm','Devinz-craft-Portfolio#work-experienece'],
  gifts: ['pm','Developing-a-Black-Friday-Python-Scraper-for-a-Non-Profit-Charity-Organization'],
  pizza: ['analysis','Pizza_Hub','pizza-sales.png','pizza-products.png'],
  regional: ['analysis','-Regional_Sales_Analysis.','regional.png'],
  fashion: ['analysis','Fashion_Sales_Dashbard','fashion.png'],
  furniture: ['analysis','Furniture_Sales_Dashboard','furniture.png'],
  layoffs: ['engineering','MYSQL_PROJECTS-'],
  social: ['engineering','Udacity-Investigating-WeRateDogs-Twitters-page-'],
  income: ['ml','Income-Classifier'],
  clusters: ['ml','K-Means---Hierarchical-Clustering-']
};

class Stub {
  constructor(tag='',attrs='',label='') {
    this.tagName = tag.toUpperCase();
    this.textContent = label;
    this.events = {};
    this.dataset = {};
    this.attrs = {};
    this.style = {};
    this.hidden = /\bhidden\b/.test(attrs);
    this.children = [];
    for (const [,name,value] of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) this.setAttribute(name,value);
    this.classes = new Set((this.attrs.class || '').split(/\s+/));
    this.classList = {
      contains: name => this.classes.has(name),
      add: name => this.classes.add(name),
      remove: name => this.classes.delete(name),
      toggle: (name,on=!this.classes.has(name)) => {
        if (on) this.classes.add(name); else this.classes.delete(name);
        return on;
      }
    };
  }
  addEventListener(name,fn) { (this.events[name] ||= []).push(fn); }
  fire(name,extra={}) { for (const fn of this.events[name] || []) fn({target:this,preventDefault(){},...extra}); }
  setAttribute(name,value) {
    this.attrs[name] = String(value);
    if (name.startsWith('data-')) this.dataset[name.slice(5)]=value;
    if (['href','id','src','alt'].includes(name)) this[name]=value;
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  removeAttribute(name) { delete this.attrs[name]; }
  replaceChildren(...children) { this.children=children; }
  querySelectorAll(selector) { return this.children.filter(child=>child.tagName===selector.toUpperCase()); }
  showModal() { this.open=true; }
  close() { this.open=false; this.fire('close'); }
  click() { this.fire('click'); }
  focus() { doc.activeElement=this; }
  contains(t) { return this===t || this.children.includes(t); }
  getBoundingClientRect() { return {top:300,bottom:600}; }
  scrollIntoView() {}
}
const nodes={};
for (const [,tag,attrs,id] of html.matchAll(/<([\w-]+)([^>]*?\sid="([^"]+)"[^>]*)>/g)) nodes['#'+id]=new Stub(tag,attrs);
nodes['.skip']=new Stub('a',html.match(/<a (class="skip"[^>]*)>/)[1]);
nodes['#study-name']=new Stub('h1');
const get = selector => { assert.ok(nodes[selector],'Missing '+selector);return nodes[selector]; };
const filters=[...html.matchAll(/<button ([^>]*data-group="[^"]+"[^>]*)>([^<]+)<\/button>/g)].map(m=>new Stub('button',m[1],m[2]));
const skills=[...html.matchAll(/<a (class="skill-link"[^>]*)>/g)].map(m=>new Stub('a',m[1]));
const navLinks=[...html.split('<nav ')[1].split('</nav>')[0].matchAll(/<a ([^>]*)>([^<]+)<\/a>/g)].map(m=>m[1].includes('id="first-link"')?get('#first-link'):new Stub('a',m[1],m[2]));
for(const a of navLinks) a.hash=a.href;
get('#nav').children=navLinks;
assert.deepEqual(navLinks.map(link=>link.href),['#value','#about','#competencies','#work','#contact']);
assert.deepEqual(filters.map(f=>f.dataset.group),Object.keys(groups));
assert.deepEqual(filters.map(f=>f.textContent),Object.values(groups));
assert.deepEqual(skills.map(f=>f.dataset.group),Object.keys(groups).slice(1));
assert.ok(skills.every(link=>link.href==='#work'));
const sources=[...html.matchAll(/<a (data-id="[^"]+"[^>]*)>([^<]+)<\/a>/g)].map(m=>new Stub('a',m[1],m[2]));
get('#projects').children=sources;
const byId=Object.fromEntries(sources.map(link=>[link.dataset.id,link]));
assert.deepEqual(Object.keys(byId).sort(),Object.keys(expected).sort());
for (const [id,[group,repo]] of Object.entries(expected)) {
  assert.equal(byId[id].href,'https://github.com/Devinz-craft/'+repo);
  assert.equal(byId[id].dataset.group,group);
}

const doc = new Stub();
doc.documentElement = new Stub('html');
doc.documentElement.scrollHeight=3500;
doc.body=get('#top');
doc.title=html.match(/<title>([^<]+)/)[1];
doc.querySelector = get;
doc.querySelectorAll = s=>{
  const list={'.filters button':filters,'.skill-link':skills,'#nav a':navLinks}[s];
  assert.ok(list,'Unexpected selector: '+s);
  return list;
};
doc.createElement = name => new Stub(name);
const win = new Stub();
const state = new Map();
const storage={getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,String(v))};
const raf=fn=>fn(0);
Object.assign(win,{document:doc,location:{hash:''},localStorage:storage,scrollY:0,innerHeight:780,
  matchMedia:()=>Object.assign(new Stub(),{matches:false}),scrollTo(){},requestAnimationFrame:raf});
const env={document:doc,window:win,location:win.location,localStorage:storage,matchMedia:win.matchMedia,
  requestAnimationFrame:raf,URL,Blob,atob,Uint8Array};
vm.runInNewContext(js,env,{filename:'work.js',timeout:4000});
const cards=get('#projects').children;
assert.equal(cards.length,10);
assert.deepEqual(cards.map(c=>c.dataset.id).sort(),Object.keys(expected).sort());
function checkGroup(group) {
  const shown=Object.keys(expected).filter(id=>group==='all'||expected[id][0]===group);
  assert.deepEqual(cards.filter(c=>!c.hidden).map(c=>c.dataset.id).sort(),shown.sort(),group);
  const pressed=filters.filter(f=>f.attrs['aria-pressed']==='true');
  assert.deepEqual(pressed.map(f=>f.dataset.group),[group]);
}
checkGroup('all');
for (const trigger of [...filters,...skills]) {
  trigger.click();
  checkGroup(trigger.dataset.group);
}
filters[0].click();
function navigate(hash) {
  win.location.hash=hash;
  win.fire('hashchange');
}
assert.ok(win.events.hashchange,'No hashchange handler');
assert.equal(get('#close').href,'#work');
const seen=new Set();
for (const card of cards) {
  const {id,group}=card.dataset;
  const link=byId[id];
  assert.equal(card.tagName,'A');
  assert.equal(card.href,'#project/'+id);
  assert.equal(group,link.dataset.group);
  assert.ok(card.innerHTML.includes(link.textContent),id+' card heading');
  assert.doesNotMatch(card.innerHTML,/undefined|NaN|Infinity/);
  navigate(card.href);
  assert.equal(get('#study').hidden,false);
  assert.equal(get('#main').hidden,true);
  assert.equal(get('.skip').href,'#study');
  assert.equal(doc.activeElement,get('#study-name'));
  assert.equal(navLinks.find(a=>a.getAttribute('aria-current')==='location').hash,'#work');
  const content=get('#study-body').innerHTML;
  assert.ok(content.includes('id="study-name"'));
  assert.ok(content.includes(groups[group]));
  assert.ok(content.includes('Skills and tools'));
  assert.ok(content.includes(link.textContent),id+' project heading');
  assert.ok(content.includes('href="'+link.href+'"'),id+' original source');
  assert.doesNotMatch(content,/undefined|NaN|Infinity/);
  const images=[...content.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map(m=>m[1]);
  const names=expected[id].slice(2);
  assert.equal(images.length,names.length,id+' dashboard count');
  images.forEach((url,i)=>{
    const name=names[i];
    const file=fs.readFileSync(path.resolve(__dirname,'public/assets',name));
    assert.equal(file.toString('hex',0,8),'89504e470d0a1a0a',name);
    if (!preview) assert.equal(url,'assets/'+name);
    else if (url.startsWith('blob:')) assert.equal(resolveObjectURL(url).size,file.length,name);
    else assert.ok(url==='data:image/png;base64,'+file.toString('base64'),name);
    const button = new Stub('button');
    assert.equal([...content.matchAll(/class="enlarge"/g)].length,images.length);
    button.querySelector = selector => {
      assert.equal(selector,'img');
      return {src:url,alt:name};
    };
    get('#study-body').fire('click',{target:{closest:s=>s==='.enlarge'?button:null}});
    assert.equal(get('#zoom').open,true);
    assert.equal(get('#zoom-image').src,url);
    assert.equal(doc.activeElement,get('#zoom-close'));
    get('#zoom-close').click();
    assert.equal(get('#zoom').open,false);
    seen.add(url);
  });
  navigate(get('#close').href);
  assert.equal(get('.skip').href,'#main');
  assert.equal(get('#main').hidden,false);
  assert.equal(get('#study').hidden,true);
}
assert.equal(seen.size,5);
get('#menu').click();
assert.equal(get('#menu').attrs['aria-expanded'],'true');
assert.equal(doc.activeElement,get('#first-link'));
doc.fire('keydown',{key:'Escape'});
assert.equal(get('#menu').attrs['aria-expanded'],'false');
assert.equal(doc.activeElement,get('#menu'));
for (const [control,target,name] of [['#theme',doc.documentElement,'dark'],['#pause',get('#workflow'),'paused']]) {
  const initial=target.classList.contains(name);
  get(control).click();
  assert.equal(target.classList.contains(name),!initial,control);
  get(control).click();
  assert.equal(target.classList.contains(name),initial,control);
}
win.scrollY=doc.documentElement.scrollHeight-win.innerHeight;
win.fire('scroll');
assert.equal(navLinks.find(a=>a.getAttribute('aria-current')==='location').hash,'#contact');
for (const [,url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) resource(url);
assert.equal(css.split('{').length,css.split('}').length);
assert.ok(css.includes('prefers-reduced-motion'));
console.log((preview?'Preview':'Site')+' passed: five sections, five filters, four competency links, ten project routes and sources, five dashboards, mobile menu and Escape, theme and motion controls.');
