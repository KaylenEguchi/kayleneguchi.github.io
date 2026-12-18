const $=s=>document.querySelector(s);
const main=$('main'), menu=$('#menu'), nav=$('nav'), viewer=$('dialog');
const categorySlug=name=>name.toLowerCase().replaceAll(' ','-');
const categories=['All','Engineering','Model Kit Builds'];
const hero=`<section class="hero"><div class="wrap">
<div class="intro"><div class="meta location"><svg width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>Surrey, BC, Canada</div>
<h1>Kaylen Eguchi</h1>
<p>I’m a mechatronics engineering student interested in mechanical design and embedded systems.</p>
<a href="#work" class="button dark"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 1h5v5H1zM10 1h5v5h-5zM1 10h5v5H1zM10 10h5v5h-5z"/></svg>Explore work</a></div></div></section>`;
function grid(cat){
return projects.filter(p=>cat==='All'||cat===p.category).map(p=>`<a href="#project/${p.id}" class="tile ${categorySlug(p.category)}"><div class="cover"><img src="${p.images[0][0]}" alt="${p.images[0][1]}"></div><div class="meta">${p.category} <i>/</i> ${p.type}</div><h3>${p.title}</h3></a>`).join('')
}
function collection(cat, showFilters = false){
return `<section class="wrap collection" id="work">${showFilters?`<div class="line"><h2>Selected work</h2><div class="filters" role="group" aria-label="Filter work">${categories.map(c=>`<button aria-pressed="${c===cat}">${c}</button>`).join('')}</div></div>`:`<h1>${cat}</h1><p class="lead">${cat==='Engineering'?'Projects in embedded systems, machine design, robotics and biomechanics.':'My Master Grade builds.'}</p>`}
<div class="grid">${grid(cat)}</div></section>`
}
function buildPage(p,next){
const count=p.images.length;
return `<article class="wrap page build"><a class="back" href="#model-kit-builds">All model kit builds</a>
<div class="build-layout">
<div class="build-info"><h1>${p.title}</h1><p class="meta">Master Grade <i>/</i> ${p.type}</p>
${count>1?`<div class="thumbs" role="group" aria-label="Choose photograph">${p.images.map(([src,alt],i)=>`<button data-frame="${i}" aria-label="Show ${alt}" aria-pressed="${i===0}"><img src="${src}" alt=""></button>`).join('')}</div>`:''}</div>
<button class="zoom feature" aria-label="Enlarge photograph"><img src="${p.images[0][0]}" alt="${p.images[0][1]}"><span aria-hidden="true">＋</span></button>
</div>
<div class="next">Next build <a href="#project/${next.id}">${next.title}</a></div></article>`
}
let activeItem=null, frame=0;
function setFrame(n){
const images=activeItem.images;
frame=(n+images.length)%images.length;
const [src,alt]=images[frame];
const img=$('.feature img') || document.querySelectorAll('.study .zoom img')[frame];
if(img.closest('.feature')){img.src=src;img.alt=alt;}
document.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.frame)===frame));
const caption=$('.project-caption');
if(caption)caption.textContent=images[frame][2] || '';
if(viewer.open)displayImage(img);
}
function displayImage(img){
$('dialog img').src=img.src;
$('dialog img').alt=img.alt;
$('#caption').textContent=activeItem.images[frame][2] || '';
$('#photo-nav').hidden=activeItem.images.length<2;
$('#counter').textContent=(frame+1)+' / '+activeItem.images.length;
}
$('#prev').onclick=()=>setFrame(frame-1);
$('#next').onclick=()=>setFrame(frame+1);
viewer.addEventListener('keydown',e=>{
 if(activeItem.images.length<2)return;
 if(e.key==='ArrowLeft')setFrame(frame-1);
 if(e.key==='ArrowRight')setFrame(frame+1);
});
function projectGallery(p){
return `<button class="zoom feature" aria-label="Enlarge project image"><img src="${p.images[0][0]}" alt="${p.images[0][1]}"><span aria-hidden="true">＋</span></button>
<p class="project-caption" aria-live="polite">${p.images[0][2] || ''}</p>
<div class="thumbs project-thumbs" role="group" aria-label="Project images">${p.images.map(([src,alt],i)=>`<button data-frame="${i}" aria-label="Show ${alt}" aria-pressed="${i===0}"><img src="${src}" alt=""></button>`).join('')}</div>`
}
function detail(p){
let group=projects.filter(item=>item.category===p.category),next=group[(group.indexOf(p)+1)%group.length];
if(p.category==="Model Kit Builds")return buildPage(p,next);
return `<article class="wrap page"><a class="back" href="#${categorySlug(p.category)}">All ${p.category==='Engineering'?'engineering projects':'model kit builds'}</a>
<h1>${p.title}</h1><p class="lead">${p.intro}</p>
<div class="study"><div>${p.images.length>2?projectGallery(p):p.images.map(([src,alt],index)=>`<button data-index="${index}" class="zoom" aria-label="Enlarge ${alt}"><img src="${src}" alt="${alt}"><span aria-hidden="true">＋</span></button>`).join('')}
${p.sample?`<small>Illustration of an STM32 board. The project PCB is not pictured.</small>`:''}</div>
<div><dl>${Object.entries(p.specs).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${p.notes.map(([key,value])=>`<h3>${key}</h3><p>${value}</p>`).join('')}</div></div>
<div class="next">Next ${p.category==='Model Kit Builds'?'build':'project'} <a href="#project/${next.id}">${next.title}</a></div></article>`
}
const about=`<section class="wrap page about"><div><h1>About me</h1><p class="lead">I’m Kaylen Eguchi, a mechatronics engineering student based in Surrey, BC.</p><p>In my free time, I like to cook and go to the gym. I also play CS2 on a team. When I have time, I like to build and paint models.</p><a class="button dark" href="#resume">View résumé</a></div><img class="about-portrait" src="photos/about-portrait.webp" alt="Portrait of Kaylen Eguchi" width="1536" height="1478"></section>`;
function resume(){
return `<article class="wrap page cv">
<div class="line"><h1>Kaylen Eguchi</h1><div class="cv-actions"><button class="button" onclick="window.print()">Print</button><a class="button dark" href="KaylenEguchiResumeElec.pdf" download>Download PDF</a></div></div>
<address><a href="mailto:kwa146@sfu.ca">kwa146@sfu.ca</a><span>Surrey, British Columbia</span><a href="https://www.linkedin.com/in/kaylen-eguchi-3a1a9931b/" target="_blank" rel="noopener noreferrer">LinkedIn</a></address>
<section><h2>Technical Skills</h2>
<dl class="skills">
<div><dt>Software</dt><dd>SolidWorks, 3D modelling and printing, FEA, MATLAB, RStudio, C, Python (OpenCV)</dd></div>
<div><dt>Embedded &amp; PCB</dt><dd>STM32, PlatformIO, KiCad, Raspberry Pi (Linux, GPIO/PWM)</dd></div>
<div><dt>Mechanical</dt><dd>MIG welding, engineering drawing</dd></div>
<div><dt>Laboratory</dt><dd>Fluid mechanics, circuitry (8051 MCU, assembly language), sensor integration (ultrasonic sensors and cameras)</dd></div>
</dl></section>
<section><h2>Education</h2>
<div class="entry"><h3>BASc, Mechatronic Systems Engineering</h3><span>2024 to present</span></div>
<p>Simon Fraser University, Surrey, BC</p>
<ul><li>Siemens Mechatronic Systems Certification Program (SMSCP), Level 1</li></ul>
<div class="entry"><h3>Engineering Certificate</h3><span>2022 to 2024</span></div>
<p>Capilano University, North Vancouver, BC</p></section>
<section><h2>Projects</h2>
<div class="entry"><h3><a href="#project/midi">Four-Channel MIDI Sound Platform</a></h3><span>Fall 2026</span></div>
<p>Personal Project</p>
<ul>
<li>Analyzed a four-channel STM32 MIDI sound platform with a project partner to rebuild it on a more efficient and durable PCB using PlatformIO in Visual Studio Code.</li>
<li>Selected and created component footprints in KiCad and coordinated PCB layout details with my project partner.</li>
</ul>
<div class="entry"><h3><a href="#project/fan">8051 Fan Speed Controller</a></h3><span>Fall 2026</span></div>
<p>Sequential Logic &amp; Microcontrollers, SFU</p>
<ul>
<li>Programmed an 8051 microcontroller in assembly language to control a brushless DC fan’s speed using timer-based PWM, with speed settings selected through a DIP switch.</li>
<li>Measured fan RPM through interrupt-driven tachometer pulse counting and displayed it on three seven-segment displays using software-controlled time-division multiplexing.</li>
</ul>
<div class="entry"><h3><a href="#project/hydraulic-jack">Hydraulic Car Jack</a></h3><span>Sep to Dec 2025</span></div>
<p>Machine Design, SFU</p>
<ul>
<li>Calculated hydraulic cylinder sizing and load capacity to meet target lifting specifications with a factor of safety of 2.</li>
<li>Performed FEA in SolidWorks to evaluate stress distribution and deformation and verify safety factors under load.</li>
</ul>
<div class="entry"><h3><a href="#project/robot">Autonomous Robot Platform</a></h3><span>Spring 2025</span></div>
<p>MSE 112, Simon Fraser University</p>
<ul>
<li>Helped assemble, test and troubleshoot a Raspberry Pi robot with a three-joint arm for picking up and moving objects.</li>
<li>The team’s Python-based system used GPIO motor control, line tracking, LiDAR and machine learning for face recognition.</li>
</ul></section>
<section><h2>Interests &amp; Hobbies</h2>
<ul>
<li><strong>Gundam model building</strong> · Build planning, surface preparation, airbrushing and selection of adhesives, primers and paints for polystyrene and ABS parts</li>
<li><strong>Piano</strong> · Self-taught</li>
<li><strong>Bodybuilding</strong> · Strength training and progress tracking</li>
</ul></section>
</article>`
}
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.onkeydown=e=>{if(e.key==='Escape')toggleMenu(false)};
function render(){
if(viewer.open)viewer.close();
toggleMenu(false);
const route=location.hash==='#gunpla'?'model-kit-builds':location.hash.slice(1)||'home', item=projects.find(p=>route==='project/'+p.id), cat=categories.find(c=>categorySlug(c)===route);
activeItem=item;frame=0;
const current=item?categorySlug(item.category):route==='work'?'home':route;
document.querySelectorAll('header a').forEach(a=>a.hash==='#'+current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
main.innerHTML=item?detail(item):cat?collection(cat):route==='about'?about:route==='resume'?resume():hero+collection('Engineering', true);
document.title=(item?.title||cat||({about:'About',resume:'Résumé'})[route]||'Engineering & Model Kit Builds')+' | Kaylen Eguchi';
if(route==='work')$('#work').scrollIntoView();else window.scrollTo(0,0);
}
main.onclick=e=>{
const thumb=e.target.closest('[data-frame]');
if(thumb){setFrame(Number(thumb.dataset.frame));return}
const filter=e.target.closest('.filters button'), zoom=e.target.closest('.zoom');
if(filter){document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===filter));$('.grid').innerHTML=grid(filter.textContent)}
if(zoom){if(zoom.hasAttribute('data-index'))frame=Number(zoom.dataset.index);displayImage(zoom.querySelector('img'));viewer.showModal()}
}
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('#close'))viewer.close()};
window.onhashchange=render;
render();
