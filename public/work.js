// Figures come from the linked project files. See CONTENT.md for source notes.
const studies = [
  {
    id: "faan",
    title: "FAAN construction planning",
    tools: ["Internship", "Scheduling", "Cost tracking"],
    question: "How could the project team check spending against work on site?",
    method: "As a project management intern at the Federal Airports Authority of Nigeria, I checked expenses against purchase orders and helped update construction schedules. I also prepared reports on progress, budget use and labour.",
    result: "My part in the post-construction review was to look at time, cost and quality together. That meant checking what the team delivered alongside how long it took and what it cost.",
    linkLabel: "View work history",
    images: [],
    colors: ["#ffdfcb","#832b0c"],
    label: "PROJECT REVIEW",
    chart() {
      return ["Schedule","Budget","Quality"].map((item,i)=>{
        const y=85+i*62;
        return '<path d="M32 '+(y+26)+'H389" stroke="#e7ad8d"/>'+
          '<circle cx="48" cy="'+y+'" r="17" fill="#f6602c"/>'+
          '<path d="M40 '+y+'l6 6 10-12" stroke="#fff8ee" stroke-width="3" fill="none" stroke-linecap="round"/>'+
          text(84,y+7,item,23,"start",620,"-.03em")+
          text(390,y+5,["Update timelines","Check expenses","Review site work"][i],15,"end");
      }).join("");
    }
  },
  {
    id: "gifts",
    title: "Holiday gift sourcing",
    tools: ["Requirements", "Python", "CSV"],
    question: "How can a charity shortlist holiday gifts within a $35 limit?",
    method: "I translated the charity’s brief into buying criteria. Gifts needed to suit children aged 5 to 12, stay within budget and arrive on time. I used Python to filter Macy’s listings by price and save product names and prices in a CSV file.",
    result: "The notebook shows 54 candidate products at $35 or less. The next step for a buyer would be to check which items were suitable toys, available in bulk and deliverable on time.",
    images: [],
    colors: ["#d9eade","#194a39"],
    label: "PURCHASING BRIEF",
    chart() {
      return '<path d="M210 68V219" stroke="#91b8a5"/>'+
        text(29,161,"$35",78,"start",640,"-.075em")+text(32,197,"Price limit per item",15)+
        text(241,161,"54",78,"start",640,"-.075em")+text(246,197,"Items to review",15);
    }
  },
  {
    id: "social",
    title: "WeRateDogs data preparation",
    tools: ["Data cleaning", "Dataset integration"],
    question: "How can three separate datasets support one analysis of engagement?",
    method: "I gathered, assessed and cleaned three datasets for the WeRateDogs account. I combined the records into one dataset and documented the cleaning decisions in a separate report.",
    result: "With the records together, I could compare post characteristics with retweet and favourite counts. I kept the analysis and the data preparation notes separate so readers could trace the findings back to the source data.",
    images: [],
    colors: ["#f9e6c8","#764405"],
    label: "DATA PREPARATION",
    chart() {
      const branches=[91,155,219].map((y,i)=>
        '<rect x="30" y="'+(y-22)+'" width="115" height="44" rx="8" fill="#f0cc91"/>'+
        text(87,y+5,"Source "+(i+1),16,"middle",550)+
        '<path d="M145 '+y+'H180Q193 '+y+' 193 155" stroke="currentColor" stroke-width="1.6" fill="none"/>'
      ).join("");
      return branches+'<path d="M193 155h45m-8-7 8 7-8 7" stroke="currentColor" stroke-width="2" fill="none"/>'+
        '<rect x="251" y="124" width="141" height="62" rx="9" fill="#f2b14e"/>'+text(321,160,"One dataset",17,"middle",620);
    }
  },
  {
    id: "clusters",
    title: "Customer segmentation",
    tools: ["Python", "K-means", "PCA"],
    question: "Which customers have similar patterns of credit card usage?",
    method: "I removed customer identifiers, handled missing values and put the numerical features on comparable scales. I explored hierarchical clustering and used principal component analysis to visualise the data in two dimensions.",
    result: "I used K-means to assign records to four groups. Four was the setting for this experiment. Comparing the groups’ spending and repayment patterns would help establish how useful those labels are.",
    images: [],
    colors: ["#dedff5","#3c3783"],
    label: "CUSTOMER SEGMENTATION",
    chart() {
      const blocks=["#554abd","#8275cd","#a89fe2","#bdb9ef"].map((color,i)=>
        '<rect x="'+(248+(i%2)*73)+'" y="'+(77+Math.floor(i/2)*73)+'" width="64" height="64" rx="'+(i===0||i===3?32:8)+'" fill="'+color+'"/>'
      ).join("");
      return text(28,170,"4",110,"start",650,"-.06em")+text(34,206,"K-means clusters",18)+blocks;
    }
  },
  {
    id: "pizza",
    title: "Pizza Hub sales",
    tools: ["SQL", "Power BI", "Excel"],
    question: "When should a restaurant plan for a rush?",
    method: "I cleaned the order data in SQL and calculated the sales totals before bringing them into Power BI. I used two dashboard views to compare demand by day, month, pizza size and product.",
    result: "Friday was the busiest day of the week, with about 3,500 orders across the year. July led the months with 1,935 orders. Large pizzas accounted for 45.89% of sales.",
    images: [["pizza-sales.png", "Order trends by weekday, month, category and size"], ["pizza-products.png", "Best and worst sellers by revenue, volume and orders"]],
    colors: ["#ffdfcb", "#9b310d"],
    label: "ORDERS BY WEEKDAY",
    chart() {
      return [2.6,2.8,3,3,3.2,3.5,3.2].map((v,i) => {
        const x = 33 + i*52, h = v*37;
        return '<rect x="'+x+'" y="'+(215-h)+'" width="40" height="'+h+'" rx="4" fill="'+(i===5?'#ed4b13':'#f9a77d')+'"/>'+
          text(x+20,239,['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i],14,'middle')+
          (i===5?text(x+20,72,'3.5K',17,'middle',680):'');
      }).join("");
    }
  },
  {
    id: "income",
    title: "Income classification",
    tools: ["Python", "scikit-learn"],
    question: "Does the model work equally well for both income groups?",
    method: "I trained a random forest to predict whether annual income exceeded $50,000. I compared 24 model configurations using five-fold cross-validation and scored each with macro F1, which gives both groups equal weight.",
    result: "The tuned model classified 87% of 9,045 test records correctly. It identified 95% of the lower income group but only 63% of the higher income group. Overall accuracy hid that gap.",
    images: [],
    colors: ["#e5e1fb", "#372379"],
    label: "TEST ACCURACY",
    chart() {
      const dots = Array.from({length:100},(_,i)=>'<circle cx="'+(239+(i%10)*16.6)+'" cy="'+(76+Math.floor(i/10)*16.6)+'" r="6.2" fill="'+(i<87?'#7153d5':'#c2b8e8')+'"/>').join("");
      return text(26,169,'87%',88,'start',630,'-.082em')+text(32,199,'9,045 test records',15)+dots;
    }
  },
  {
    id: "regional",
    title: "Regional sales",
    tools: ["Excel"],
    question: "Which region generated the most sales?",
    method: "I organised transactions from 2014 to 2017 by region, product and customer. I calculated margins and built an Excel dashboard so readers could compare revenue and profit across those groups.",
    result: "The West led with about $3.6 million in sales, just ahead of the East at $3.4 million. Across all regions, technology generated the most revenue at about $4.08 million.",
    images: [["regional.png", "Sales by region, category, customer and product"]],
    colors: ["#d7eade", "#134b38"],
    label: "SALES BY REGION",
    chart() {
      return ['West','East','Central','South'].map((label,i)=>{
        const y=85+i*43, v=[3.6,3.4,2.5,2][i];
        return text(30,y+5,label,16)+'<rect x="109" y="'+(y-12)+'" rx="4" width="'+(v*57)+'" height="24" fill="'+(i?'#83bca6':'#147550')+'"/>'+text(393,y+5,'$'+v.toFixed(1)+'M',16,'end',600);
      }).join("");
    }
  },
  {
    id: "layoffs",
    title: "Global layoffs",
    tools: ["SQL", "MySQL"],
    question: "How did reported layoffs accumulate between March 2020 and March 2023?",
    method: "I made a staging copy of the data, removed duplicates and standardised industry names, countries and dates. Where another entry for the same company supplied a missing industry, I matched those records with a self-join.",
    result: "I used window functions to calculate running monthly totals and rank companies within each year. The US recorded the most layoffs in this dataset, and the reported total for the first three months of 2023 exceeded 125,000 worldwide.",
    images: [],
    colors: ["#dae9fa", "#163c71"],
    label: "REPORTED LAYOFFS",
    chart() {
      return text(26,148,'125,000+',76,'start',620,'-.075em')+text(32,184,'January – March 2023',18)+
        '<path d="M32 221H390" stroke="currentColor"/>'+Array.from({length:37},(_,i)=>'<path d="M'+(32+i*(358/36))+' 221v'+(i%12===0?'-17':'-6')+'" stroke="currentColor" stroke-width="1.5"/>').join("");
    }
  },
  {
    id: "fashion",
    title: "Fashion House sales",
    tools: ["Excel"],
    question: "When did sales peak, and which store sold the most?",
    method: "I built an Excel dashboard covering about 62,800 items sold. I compared sales across stores, product categories and sales representatives, then checked how sales varied from month to month.",
    result: "December had the highest sales. Across the full reporting period, Freeport was the leading store and women’s bags were the largest product category.",
    images: [["fashion.png", "Fashion sales by product, store and month"]],
    colors: ["#f8e0e7", "#832741"],
    label: "SALES BY CATEGORY",
    chart() {
      const values = [753.5,1008];
      const colors = ['#ac2f5c','#e795ad'];
      let start=0;
      const segments = values.map((v,i)=>{
        const n = v/1761.5*100;
        const ring = '<circle transform="rotate(-90 122 151)" cx="122" cy="151" r="69" pathLength="100" fill="none" stroke="'+colors[i]+'" stroke-width="38" stroke-dasharray="'+n+' 100" stroke-dashoffset="'+(-start)+'"/>';
        start+=n;
        return ring+'<circle cx="244" cy="'+(132+i*35)+'" r="6" fill="'+colors[i]+'"/>'+text(261,137+i*35,["Women’s bags","All other items"][i],15);
      }).join("");
      return segments+text(122,158,'$1.76B',24,'middle',620,'-.04em');
    }
  },
  {
    id: "furniture",
    title: "Furniture orders",
    tools: ["Excel"],
    question: "Did selling more furniture translate into higher profit?",
    method: "I compared annual sales, volume and profit in Excel, then broke down orders by furniture category, shipping method, delivery time and US location.",
    result: "The number of items sold rose 11% year over year, while profit fell 57%. Standard shipping made up nearly 59% of orders, and four days was the most common delivery time.",
    images: [["furniture.png", "Furniture sales, profit and shipping times"]],
    colors: ["#f6ebbd", "#634709"],
    label: "DELIVERY TIME IN DAYS",
    chart() {
      return [5,4,15,9,28,22,11,6].map((v,i)=>{
        const x=45+47*i, y=211-v*4.5;
        return '<path d="M'+x+' 214V'+y+'" stroke="#bf9e3c" stroke-width="2.5"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(i===4?'#543b06':'#bf9e3c')+'"/>'+text(x,239,i,15,'middle')+(i===4?text(x,65,'28%',17,'middle',650):'');
      }).join("");
    }
  }
];

function text(x,y,value,size,anchor='start',weight=500,spacing='0') {
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" font-weight="'+weight+'" letter-spacing="'+spacing+'">'+value+'</text>';
}
function visual(study) {
  const [bg,ink] = study.colors;
  return '<span class="art" aria-hidden="true" style="background:'+bg+';color:'+ink+'">'+
    '<svg viewBox="0 0 420 266" fill="currentColor"><text x="30" y="37" class="small" font-size="14" font-weight="600">'+study.label+'</text>'+
    study.chart()+'</svg></span>';
}
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const wrap = one('#projects');
const sources = Array.from(wrap.querySelectorAll('a'));
const filters = all('.filters button');
const groupName = group => filters.find(f => f.dataset.group === group).textContent;
const chips = study => '<span class="chips">'+study.tools.map(t=>'<span>'+t+'</span>').join('')+'</span>';
function imageUrl(file) { return 'assets/' + file; }

const order = ['pizza','faan','layoffs','furniture','gifts','social','income','fashion','clusters','regional'];
const cards = order.map(id => {
  const source = sources.find(a => a.dataset.id === id);
  const study = studies.find(s => s.id === id);
  const card = document.createElement('a');
  card.href = '#project/'+id;
  card.dataset.id = id;
  card.dataset.group = source.dataset.group;
  card.className = 'project panel'+(id === 'pizza' || id === 'income' ? ' featured' : '');
  const cover = study.images.length
    ? '<span class="cover"><img loading="lazy" src="'+imageUrl(study.images[0][0])+'" alt=""></span>'
    : visual(study);
  card.innerHTML = cover+'<span class="card-info"><span class="category">'+groupName(card.dataset.group)+'</span>'+
    '<strong>'+study.title+arrow+'</strong><span class="question">'+study.question+'</span>'+chips(study)+'</span>';
  return card;
});
wrap.replaceChildren(...cards);

function showGroup(group) {
  const current = filters.find(button=>button.dataset.group===group);
  if (!current) return;
  for (const button of filters) button.setAttribute('aria-pressed',String(current===button));
  cards.forEach(card=>{card.hidden = group!=='all' && card.dataset.group!==group});
  const count = cards.filter(card=>!card.hidden).length;
  wrap.dataset.filter = group;
  one('#status').textContent = groupName(group)+' · '+count+' projects';
}
for (const trigger of [...filters, ...all('.skill-link')]) {
  trigger.addEventListener('click',()=>showGroup(trigger.dataset.group));
}
showGroup('all');

const zoom = one('#zoom');
const detail = one('#study');
const main = one('#main');
const body = one('#study-body');
const title = document.title;
function renderStudy(study) {
  const source = sources.find(a=>a.dataset.id===study.id);
  const gallery = study.images.map(([file,description])=>
    '<figure><button type="button" class="enlarge" aria-label="Enlarge '+description+'">'+
    '<img src="'+imageUrl(file)+'" alt="'+description+'"></button><figcaption>'+description+' · Select to enlarge</figcaption></figure>'
  ).join('');
  body.innerHTML = '<p class="category">'+groupName(source.dataset.group)+'</p>'+
    '<h1 id="study-name" tabindex="-1">'+study.title+'</h1><p class="lead">'+study.question+'</p>'+
    '<div class="detail-grid"><div><h2>Approach</h2><p>'+study.method+'</p>'+
    '<h2>'+(study.id==='faan'?'Project review':'Findings')+'</h2><p>'+study.result+'</p></div>'+
    '<aside class="panel"><h3>Skills and tools</h3>'+chips(study)+
    '<a class="button" target="_blank" rel="noopener" href="'+source.href+'">'+(study.linkLabel || 'View on GitHub')+' '+arrow+'</a></aside></div>'+
    '<div class="gallery">'+(gallery || visual(study))+'</div>';
  document.title = study.title+' — Daniel Obioha';
}
body.addEventListener('click',event=>{
  const button = event.target.closest('.enlarge');
  if (!button) return;
  const img = button.querySelector('img');
  one('#zoom-image').src = img.src;
  one('#zoom-image').alt = img.alt;
  zoom.showModal();
  one('#zoom-close').focus();
});
one('#zoom-close').addEventListener('click',()=>zoom.close());
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});

const navLinks = all('#nav a');
const sections = ['value','about','competencies','work','contact'].map(id=>one('#'+id));
function highlightNav() {
  const active = main.hidden ? 'work' : sections.filter(el=>el.getBoundingClientRect().top<=125).pop()?.id;
  const bottom = window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-2;
  for (const link of navLinks) {
    if (link.hash==='#'+(bottom?'contact':active)) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function route() {
  const hash = window.location.hash;
  const study = studies.find(s=>hash==='#project/'+s.id);
  const returning = main.hidden;
  if (zoom.open) zoom.close();
  main.hidden = Boolean(study);
  detail.hidden = !study;
  one('.skip').href = study ? '#study' : '#main';
  if (study) {
    renderStudy(study);
    window.scrollTo({top:0,behavior:'instant'});
    one('#study-name').focus({preventScroll:true});
  } else {
    document.title = title;
    if (returning) {
      const target = sections.find(el=>'#'+el.id===hash);
      if (target) {
        target.scrollIntoView({behavior:'instant'});
        target.focus({preventScroll:true});
      } else window.scrollTo({top:0,behavior:'instant'});
    }
  }
  highlightNav();
}
window.addEventListener('hashchange',route);
window.addEventListener('scroll',highlightNav,{passive:true});
window.addEventListener('resize',highlightNav);
route();

const menu = one('#menu');
const nav = one('#nav');
function toggleMenu(isOpen) {
  nav.classList.toggle('open',isOpen);
  menu.setAttribute('aria-expanded',String(isOpen));
  menu.setAttribute('aria-label',isOpen?'Close menu':'Open menu');
}
menu.addEventListener('click',()=>{
  const open = !nav.classList.contains('open');
  toggleMenu(open);
  if (open) one('#first-link').focus({preventScroll:true});
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
window.matchMedia('(min-width: 881px)').addEventListener('change',()=>toggleMenu(false));

const theme = one('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  theme.title = dark?'Switch to light mode':'Switch to night mode';
  theme.setAttribute('aria-label',theme.title);
}
try { setTheme(window.localStorage.getItem('daniel-theme')==='dark'); } catch { setTheme(false); }
theme.addEventListener('click',()=>{
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try {window.localStorage.setItem('daniel-theme',dark?'dark':'light')} catch {}
});
const pause = one('#pause');
const workflow = one('#workflow');
pause.addEventListener('click',()=>{
  const paused = !workflow.classList.contains('paused');
  workflow.classList.toggle('paused',paused);
  pause.title = paused?'Play animation':'Pause animation';
  pause.setAttribute('aria-label',pause.title);
});
