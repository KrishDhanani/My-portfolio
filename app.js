const $ = s => document.querySelector(s);
const element = (tag, cls, text) => {const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const art = n => {
 const patterns = [
 '<g fill="none" stroke="#59e8d0" stroke-width="1.3"><path d="M75 48 L112 22 L149 48 L112 73 Z M112 22 L112 73 M149 48 L187 25 L224 48 L187 72 Z M187 25 L187 72 M112 22 L187 25 M112 73 L187 72"/></g>',
 '<g fill="none" stroke="#59e8d0" stroke-width="1.3"><circle cx="150" cy="45" r="28"/><circle cx="150" cy="45" r="18"/><circle cx="150" cy="45" r="7"/><path d="M100 45 H200 M150 8 V82 M125 20 L175 70 M175 20 L125 70"/></g>',
 '<g fill="none" stroke="#59e8d0" stroke-width="1.5"><path d="M70 66 L100 48 L122 55 L148 29 L174 38 L200 18 L230 26"/><path opacity=".5" d="M70 74 H230 M70 55 H230 M70 36 H230"/></g>'
 ];
 return '<svg viewBox="0 0 300 90" aria-hidden="true">'+patterns[n%3]+'</svg>';
};
const grid=$('#projectgrid'), filters=$('#filters'), dialog=$('#detail');
function showDetail(p){
 const box=$('#detailbody');box.replaceChildren();
 box.append(element('div','kicker',p.code || 'PROJECT'),element('h2','',p.name));
 const problem=element('section','detail-section detail-problem');
 problem.append(element('div','detail-label','01 / THE PROBLEM'),element('h3','','What needed solving'),element('p','',p.problem||p.description));
 const approach=element('section','detail-section detail-approach');
 approach.append(element('div','detail-label','02 / THE APPROACH'),element('h3','','How it was built'));
 if(p.image){const figure=element('figure','detail-figure'),link=element('a','detail-image-link'),img=element('img','detail-image');link.href=p.image;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label','Open full-size image');img.src=p.image;img.alt=p.imageAlt||'';link.append(img);figure.append(link);if(p.imageCaption)figure.append(element('figcaption','',p.imageCaption));approach.append(figure)}
 (p.gallery||[]).forEach(item=>{const figure=element('figure','detail-figure'),link=element('a','detail-image-link'),img=element('img','detail-image');link.href=item.src;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label','Open full-size image');img.src=item.src;img.alt=item.alt||'';img.loading='lazy';link.append(img);figure.append(link);if(item.caption)figure.append(element('figcaption','',item.caption));approach.append(figure)});
 approach.append(element('p','',p.details||p.description));
 if(p.contribution)approach.append(element('div','contribution',p.contribution));
 const tags=element('div','tags');(p.stack||[]).forEach(s=>tags.append(element('span','tag',s)));approach.append(tags);
 box.append(problem,approach);
 const links=element('div','actions detail-links');
 if(p.url){const a=element('a','primary','View source ↗');a.href=p.url;a.target='_blank';a.rel='noopener';links.append(a)}
 if(p.liveUrl){const a=element('a','secondary','Live demo ↗');a.href=p.liveUrl;a.target='_blank';a.rel='noopener';links.append(a)}
 else links.append(element('span','secondary live-pending','Live demo · coming soon'));
 box.append(links);
 dialog.showModal();
}
function showAbout(){
 const box=$('#detailbody');box.replaceChildren();
 box.append(element('div','kicker','ABOUT ME'),element('h2','','AI with a practical purpose.'));
 box.append(element('p','','I’m an AI engineering master’s student at THWS in Germany, with a background in computer engineering and backend development. I build practical systems that connect AI with useful products—from retrieval tools that answer with sources, to assistants that automate workflows, and sensor-based applications.'));
 box.append(element('p','','I also work with computer vision, including preparing data and training models. Across my projects, I enjoy taking an idea from the problem and experiments through to a working application, with thoughtful APIs and clear interfaces.'));
 dialog.showModal();
}
function render(){
 filters.replaceChildren();grid.replaceChildren();
 ['All',...new Set(portfolio.projects.map(p=>p.category))].forEach(c=>{
 const b=element('button','filter',c);b.type='button';b.onclick=()=>{const index=c==='All'?0:portfolio.projects.findIndex(p=>p.category===c);grid.children[index]?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'})};filters.append(b);
 });
 portfolio.projects.forEach((p,i)=>{
 const step=element('article','project-step');step.id=`project-${i+1}`;step.dataset.projectIndex=i;
 const b=element('button','card');const image=element('div','card-art');image.classList.add('project-visual',`visual-${p.category.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,`project-art-${i+1}`);image.setAttribute('aria-hidden','true');image.innerHTML=`<div class="visual-orbit orbit-a"></div><div class="visual-orbit orbit-b"></div><div class="visual-core">${['✳','◉','⌘','⌁','◈'][i%5]}</div><span class="visual-node node-a"></span><span class="visual-node node-b"></span><span class="visual-node node-c"></span><span class="visual-code">${p.code||'PROJECT'}</span><span class="visual-mark">${String(i+1).padStart(2,'0')}</span>`;
 b.append(image,element('div','code',p.code||'PROJECT'),element('h3','',p.name),element('p','',p.description));
 if(p.contribution)b.append(element('div','contribution',p.contribution));
 const tags=element('div','tags');p.stack.forEach(s=>tags.append(element('span','tag',s)));b.append(tags,element('div','card-foot','View case study ↗'));b.onclick=()=>showDetail(p);step.append(element('div','step-label',`NEURON ${String(i+1).padStart(2,'0')} / ${String(portfolio.projects.length).padStart(2,'0')}`),b);grid.append(step);
 });
 grid.firstElementChild?.classList.add('active');
}
render();
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
portfolio.journey.forEach(j=>{const row=element('div','entry'),body=element('div');body.append(element('h3','',j.title),element('p','',j.place));if(j.description)body.append(element('p','',j.description));row.append(element('div','date',j.date),body);$('#timeline').append(row)});
portfolio.competitions.forEach(c=>{const row=element('article','event'),body=element('div');body.append(element('h3','',c.name),element('p','',c.description));row.append(element('span','event-label',c.result),body);$('#events').append(row)});
const skillList=$('#skill-list');portfolio.skills.forEach(group=>{
 const card=element('article','skill-group');
 card.append(element('h3','',group.name),element('p','skill-source',group.source));
 const items=element('div','skill-items');group.items.forEach(s=>items.append(element('span','skill-item',s)));card.append(items);
 if(group.note)card.append(element('p','skill-note',group.note));
 skillList.append(card);
});
$('.menu').onclick=()=>{const open=$('#navlinks').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open))};
document.querySelectorAll('.navlinks a').forEach(a=>a.onclick=()=>{$('#navlinks').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});
const canvas=$('#field'),ctx=canvas.getContext('2d'),visual=$('#visual');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let width=0,height=0,angle=.12,targetX=0,targetY=0,frame=0,visible=true,time=0;
const avatarCanvas=document.querySelector('.digital-person canvas');
const buildStart=performance.now()+1050;
const buildDuration=5000;
const projectNodes=[10,37,65,99,128,115,82,52,22];
const sectionInfo=[
 {name:'Projects',description:'Explore the problems behind my AI, backend, and hardware work. Each neuron opens a project and the decisions that shaped it.',color:'#ff91d8'},
 {name:'Journey',description:'From computer engineering in India to backend development and an AI master’s in Germany, these steps shaped how I build.',color:'#5be5d1'},
 {name:'Skills',description:'A toolkit built through practical projects: retrieval and local models, APIs and data, interfaces, and connected devices.',color:'#a997ff'},
 {name:'Competitions',description:'A place for the challenges that pushed me to turn ideas into working systems and present them under pressure.',color:'#ffc36c'},
 {name:'Contact',description:'If you are building something in AI or backend engineering, I would be glad to hear about the problem and explore it together.',color:'#81baff'}
];
const sectionAt=index=>Math.min(sectionInfo.length-1,Math.max(0,index-portfolio.projects.length+1));
let activeProject=0,scrollProgress=0,furthestJourney=0,furthestSection=0,projectHitPositions=[];
const points=Array.from({length:148},(_,i)=>{const y=1-2*(i+.5)/148,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return [Math.cos(a)*r,y,Math.sin(a)*r]});
const edges=[];
for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j],d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(d<.32)edges.push([i,j,d])}
const routes=projectNodes.slice(0,-1).map((start,i)=>{
 const end=projectNodes[i+1],previous=new Map([[start,-1]]),queue=[start];
 for(let head=0;head<queue.length&&!previous.has(end);head++){
  const node=queue[head];
  edges.forEach(([a,b])=>{const next=a===node?b:b===node?a:-1;if(next>=0&&!previous.has(next)){previous.set(next,node);queue.push(next)}});
 }
 const path=[end];while(path[0]!==start&&previous.has(path[0]))path.unshift(previous.get(path[0]));return path;
});
const nodeAngles=projectNodes.map(index=>Math.atan2(points[index][0],points[index][2]));
for(let i=1;i<nodeAngles.length;i++)while(nodeAngles[i]<nodeAngles[i-1]+.5)nodeAngles[i]+=Math.PI*2;
const projectPreview=element('div','network-preview');visual.append(projectPreview);
const digitalPerson=element('div','digital-person');
digitalPerson.setAttribute('role','button');
digitalPerson.setAttribute('tabindex','0');
digitalPerson.setAttribute('aria-label','Open About Me');
digitalPerson.title='Click to learn about me';
digitalPerson.addEventListener('click',showAbout);
digitalPerson.addEventListener('keydown',e=>{if(e.target===digitalPerson&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showAbout()}});
const cvDownload=element('a','avatar-cv-download','Download CV ↓');
cvDownload.href='./Krish-Dhanani-CV.pdf';
cvDownload.download='Krish-Dhanani-CV.pdf';
cvDownload.addEventListener('click',e=>e.stopPropagation());
digitalPerson.append(cvDownload);
visual.append(digitalPerson);
const enterNeuron=element('button','enter-neuron');enterNeuron.type='button';enterNeuron.setAttribute('aria-label','Enter the project network');
enterNeuron.append(element('span','enter-neuron-tip','ENTER THE NETWORK ↗'));visual.append(enterNeuron);
const sectionHud=element('div','network-section');
const sectionMarkers=sectionInfo.map((section,i)=>{const marker=element('a','network-section-item');marker.href=i===0?'#project-1':`#network-${section.name.toLowerCase()}`;marker.style.setProperty('--marker-color',section.color);marker.setAttribute('aria-label',`Go to ${section.name}`);marker.append(element('span','network-section-number',`0${i+1} / 0${sectionInfo.length}`),element('span','network-section-title',section.name),element('span','network-section-description',section.description));marker.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();document.querySelector(marker.getAttribute('href'))?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'})});sectionHud.append(marker);return marker});
visual.append(sectionHud);
const projectCards=[...grid.querySelectorAll('.project-step .card')];
projectCards.forEach((card,i)=>{card.classList.add('network-card');card.dataset.projectIndex=i;projectPreview.append(card)});
function addNetworkSection(name,content){
 const step=element('article','project-step section-step');step.id=`network-${name.toLowerCase()}`;step.setAttribute('aria-label',name);
 const card=element('div','card network-card section-card');card.append(content);projectPreview.append(card);projectCards.push(card);grid.append(step);
}
const journeyContent=element('div');journeyContent.append(element('div','code','02 / JOURNEY'),element('h3','','My journey'));
portfolio.journey.forEach(item=>{const row=element('div','network-list-item');row.append(element('span','',item.date),element('strong','',item.title),element('p','',item.place));if(item.description)row.append(element('p','',item.description));journeyContent.append(row)});
addNetworkSection('Journey',journeyContent);
const skillsContent=element('div');skillsContent.append(element('div','code','03 / SKILLS'),element('h3','','Skills in practice'));
portfolio.skills.forEach(group=>{const row=element('div','network-list-item');row.append(element('strong','',group.name),element('p','',group.items.join(' · ')));skillsContent.append(row)});
addNetworkSection('Skills',skillsContent);
const competitionContent=element('div');competitionContent.append(element('div','code','04 / COMPETITIONS'),element('h3','','Competition arena'));
portfolio.competitions.forEach(item=>{const row=element('div','network-list-item');row.append(element('span','',item.result),element('strong','',item.name),element('p','',item.description));competitionContent.append(row)});
addNetworkSection('Competitions',competitionContent);
const contactContent=element('div');contactContent.append(element('div','code','05 / CONTACT'),element('h3','','Let’s connect'),element('p','','Interested in AI engineering or backend collaboration? Reach out.'));
const contactLinks=element('div','network-contact-links');[['Email me ↗','https://mail.google.com/mail/?view=cm&fs=1&to=krishdhanani7433%40gmail.com'],['GitHub ↗','https://github.com/KrishDhanani'],['LinkedIn ↗','https://www.linkedin.com/in/krish-dhanani/']].forEach(([label,url])=>{const link=element('a','',label);link.href=url;link.target='_blank';link.rel='noopener';contactLinks.append(link)});contactContent.append(contactLinks);
addNetworkSection('Contact',contactContent);
const previewLabel=element('div','network-preview-label');projectPreview.prepend(previewLabel);
const signals=Array.from({length:24},(_,i)=>({edge:(i*17)%edges.length,phase:(i/24),speed:.0015+(i%4)*.00035}));
function resize(){const r=visual.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);width=r.width;height=r.height;canvas.width=width*d;canvas.height=height*d;ctx.setTransform(d,0,0,d,0,0);draw(false)}
function draw(loop=true){
 if(!width||!height)return;
 ctx.clearRect(0,0,width,height);
 const expanded=document.body.classList.contains('exploring');
 const cx=width*(expanded?.39:.53),cy=height*.5,r=Math.min(width*(expanded?.48:.39),height*(expanded?.48:.42));
 const progress=reduced.matches||expanded?1:Math.max(0,Math.min(1,(performance.now()-buildStart)/buildDuration));
 const visibleNodes=1+Math.floor(progress*(points.length-1));
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,r*1.52);glow.addColorStop(0,'rgba(96,83,225,.34)');glow.addColorStop(.42,'rgba(31,197,196,.18)');glow.addColorStop(.72,'rgba(242,96,183,.08)');glow.addColorStop(1,'rgba(71,122,135,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
 const journey=scrollProgress*(projectNodes.length-1),segment=Math.min(projectNodes.length-2,Math.floor(journey)),blend=Math.max(0,Math.min(1,journey-segment));
 const eased=blend*blend*(3-2*blend);
 const ax=(expanded?nodeAngles[segment]+(nodeAngles[segment+1]-nodeAngles[segment])*eased:angle)+(expanded?targetX*.18:targetX);
 const aimY=expanded?points[projectNodes[segment]][1]*(1-eased)+points[projectNodes[segment+1]][1]*eased:0;
 const ay=.14-aimY*.42+(expanded?targetY*.12:targetY),ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay);
 const projected=points.map(([x,y,z])=>{const xx=x*ca-z*sa,zz=x*sa+z*ca,yy=y*cb-zz*sb,depth=y*sb+zz*cb,p=2.65/(2.65-depth*.28);return [cx+xx*r*p,cy+yy*r*p,depth,p]});
 if(!expanded){enterNeuron.style.left=`${projected[66][0]}px`;enterNeuron.style.top=`${projected[66][1]}px`}
 projectHitPositions=expanded?projectNodes.map(index=>projected[index]):[];
 // Fine back plane adds a hint of instrument-like depth.
 edges.forEach(([i,j,d])=>{if(i>=visibleNodes||j>=visibleNodes)return;const a=projected[i],b=projected[j],depth=(a[2]+b[2])/2,alpha=Math.max(.09,.24+(depth+1)*.18);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=`rgba(130,168,255,${alpha})`;ctx.lineWidth=.78;ctx.stroke()});
 if(expanded){
  routes.forEach((path,routeIndex)=>{
   const reached=Math.max(0,Math.min(1,furthestJourney-routeIndex));
   const length=(path.length-1)*reached;
   const routeColor=sectionInfo[sectionAt(routeIndex+1)].color;
   for(let k=0;k<Math.ceil(length);k++){
    const a=projected[path[k]],b=projected[path[k+1]],fraction=Math.min(1,length-k);
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[0]+(b[0]-a[0])*fraction,a[1]+(b[1]-a[1])*fraction);
    ctx.strokeStyle=routeColor;ctx.globalAlpha=routeIndex===segment?.98:.72;ctx.lineWidth=routeIndex===segment?3:2.4;
    ctx.shadowColor=routeColor;ctx.shadowBlur=routeIndex===segment?16:9;ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1;
   }
  });
 }
 if(progress>.2)signals.forEach(s=>{const [i,j]=edges[s.edge];if(i>=visibleNodes||j>=visibleNodes)return;const a=projected[i],b=projected[j],t=(s.phase+time*s.speed)%1,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;ctx.beginPath();ctx.arc(x,y,1.8+Math.max(0,a[2])*.55,0,Math.PI*2);ctx.fillStyle='rgba(72,245,222,.96)';ctx.shadowColor='rgba(72,245,222,.95)';ctx.shadowBlur=14;ctx.fill();ctx.shadowBlur=0});
 const drawProjectNeurons=()=>{if(expanded)projectNodes.forEach((index,i)=>{const [x,y]=projected[index],current=i===activeProject,color=sectionInfo[sectionAt(i)].color;ctx.beginPath();ctx.arc(x,y,current?15:7,0,Math.PI*2);ctx.fillStyle=current?color:'#ac9ff0';ctx.shadowColor=current?color:'#9a8cff';ctx.shadowBlur=current?28:10;ctx.fill();ctx.shadowBlur=0;ctx.beginPath();ctx.arc(x,y,current?27:13,0,Math.PI*2);ctx.strokeStyle=current?color:'#b9a8ff55';ctx.lineWidth=1;ctx.stroke()})};
 const drawNodes=(frontOnly=false)=>projected.slice(0,visibleNodes).forEach(([x,y,z,p],i)=>{
  if(expanded&&Math.hypot(x-cx,y-cy)<r*.17)return;
  const front=(z+1)/2,isFront=front>.72;if(expanded&&isFront!==frontOnly)return;
  const size=(i%19===0?2.8:1.55)*p;ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=i%19===0?`rgba(255,136,221,${.65+front*.35})`:`rgba(117,174,255,${.46+front*.49})`;ctx.shadowColor=i%19===0?'rgba(255,95,205,.85)':'rgba(82,185,255,.7)';ctx.shadowBlur=i%19===0?12:5;ctx.fill();ctx.shadowBlur=0;
 });
 drawNodes(false);
 if(expanded){
  drawProjectNeurons();
  if(avatarCanvas?.width&&avatarCanvas.height){
  const avatarWidth=Math.min(width*.12,170),avatarHeight=avatarWidth*avatarCanvas.height/avatarCanvas.width;
   ctx.drawImage(avatarCanvas,cx-avatarWidth/2,cy-avatarHeight/2,avatarWidth,avatarHeight);
  }
  edges.forEach(([i,j])=>{if(i>=visibleNodes||j>=visibleNodes)return;const a=projected[i],b=projected[j];if((a[2]+b[2])*.5<=.18)return;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle='rgba(150,185,255,.42)';ctx.lineWidth=.85;ctx.stroke()});
  routes.forEach((path,routeIndex)=>{const reached=Math.max(0,Math.min(1,furthestJourney-routeIndex)),length=(path.length-1)*reached,color=sectionInfo[sectionAt(routeIndex+1)].color;for(let k=0;k<Math.ceil(length);k++){const a=projected[path[k]],b=projected[path[k+1]];if((a[2]+b[2])*.5<=.18)continue;const f=Math.min(1,length-k);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);ctx.strokeStyle=color;ctx.globalAlpha=routeIndex===segment?.62:.48;ctx.lineWidth=routeIndex===segment?2.2:1.8;ctx.shadowColor=color;ctx.shadowBlur=7;ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1}});
  drawNodes(true);drawProjectNeurons();
 }else drawNodes(true);
 if(expanded){
  const [nx,ny]=projected[projectNodes[activeProject]],cardWidth=Math.min(370,width-32),cardHeight=projectPreview.offsetHeight||400;
  const placeRight=nx<width*.57;
  const left=placeRight?Math.min(width-cardWidth-16,nx+50):Math.max(16,nx-cardWidth-50);
  const top=Math.max(16,Math.min(height-cardHeight-16,ny-cardHeight*.42));
  projectPreview.style.left=`${left}px`;projectPreview.style.top=`${top}px`;
  const edgeX=placeRight?left:left+cardWidth,edgeY=top+Math.min(90,cardHeight*.25);
  const color=sectionInfo[sectionAt(activeProject)].color;
  ctx.beginPath();ctx.moveTo(nx,ny);ctx.bezierCurveTo((nx+edgeX)/2,ny,(nx+edgeX)/2,edgeY,edgeX,edgeY);ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.shadowColor=color;ctx.shadowBlur=12;ctx.stroke();ctx.shadowBlur=0;
 }
 if(progress>=1)document.body.classList.add('orb-ready');
 if(loop&&!reduced.matches&&visible){if(!expanded)angle+=.0026;time+=1;frame=requestAnimationFrame(()=>draw(true))}
}
visual.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=visual.getBoundingClientRect();targetX=((e.clientX-r.left)/r.width-.5)*.8;targetY=((e.clientY-r.top)/r.height-.5)*.5});
visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();visual.style.cursor=projectHitPositions.some(([x,y])=>Math.hypot(e.clientX-r.left-x,e.clientY-r.top-y)<32)?'pointer':'default'});
visual.addEventListener('click',e=>{if(!document.body.classList.contains('exploring'))return;const r=visual.getBoundingClientRect();const index=projectHitPositions.findIndex(([x,y])=>Math.hypot(e.clientX-r.left-x,e.clientY-r.top-y)<32);if(index>=0&&index<portfolio.projects.length)showDetail(portfolio.projects[index]);else if(index>=0)grid.children[index]?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'})});
visual.addEventListener('pointerleave',()=>{targetX=0;targetY=0});
enterNeuron.addEventListener('click',e=>{
 e.stopPropagation();
 const rect=enterNeuron.getBoundingClientRect();
 document.body.style.setProperty('--enter-x',`${rect.left+rect.width/2}px`);
 document.body.style.setProperty('--enter-y',`${rect.top+rect.height/2}px`);
 document.body.classList.add('portal-triggered');
 document.body.classList.add('network-entered');
 document.documentElement.classList.remove('network-locked');
 const first=grid.firstElementChild;
 if(first){
  const r=first.getBoundingClientRect(),scrollStyle=document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior='auto';
  window.scrollTo({top:window.scrollY+r.top+r.height/2-innerHeight*.52});
  requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior=scrollStyle});
 }
});
new ResizeObserver(resize).observe(visual);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;cancelAnimationFrame(frame);if(visible)draw(true)}).observe(visual);
reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);draw(true)});
resize();

const title=$('.hero h1');
if(location.hash&&location.hash!=='#home'){
 document.body.classList.add('intro-ready');
}else if(reduced.matches){document.body.classList.add('intro-ready','orb-ready')}
else{
 const box=title.getBoundingClientRect();
 const dx=innerWidth/2-(box.left+box.width/2),dy=innerHeight/2-(box.top+box.height/2);
 title.animate([{transform:`translate(${dx}px,${dy}px) scale(1.05)`,opacity:1},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:1250,delay:260,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
 setTimeout(()=>document.body.classList.add('intro-ready'),1050);
}

const cursorGlow=document.querySelector('.cursor-glow');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
let cursorFrame=0;
document.addEventListener('pointermove',e=>{
 if(!finePointer.matches||reduced.matches)return;
 const x=e.clientX,y=e.clientY;
 if(cursorFrame)return;
 cursorFrame=requestAnimationFrame(()=>{
  cursorGlow.style.setProperty('--cursor-x',`${x}px`);
  cursorGlow.style.setProperty('--cursor-y',`${y}px`);
  cursorGlow.classList.add('visible');
  cursorFrame=0;
 });
});
document.documentElement.addEventListener('pointerleave',()=>cursorGlow.classList.remove('visible'));
document.documentElement.addEventListener('pointerenter',()=>{if(finePointer.matches&&!reduced.matches)cursorGlow.classList.add('visible')});
reduced.addEventListener('change',()=>cursorGlow.classList.toggle('visible',!reduced.matches&&finePointer.matches));

const heroCopy=$('.hero-copy'),heroReveal=$('.hero-reveal');
const revealItems=[...heroReveal.children];
heroCopy.addEventListener('pointermove',e=>{
 if(!finePointer.matches)return;
 revealItems.forEach(item=>{
  if(item.classList.contains('discovered'))return;
  const r=item.getBoundingClientRect();
  item.style.setProperty('--reveal-x',`${e.clientX-r.left}px`);
  item.style.setProperty('--reveal-y',`${e.clientY-r.top}px`);
  if(e.clientX>=r.left-24&&e.clientX<=r.right+24&&e.clientY>=r.top-24&&e.clientY<=r.bottom+24)item.classList.add('discovered');
 });
});
heroCopy.addEventListener('pointerleave',()=>{
 revealItems.forEach(item=>{
  if(item.classList.contains('discovered'))return;
  item.style.setProperty('--reveal-x','-500px');
  item.style.setProperty('--reveal-y','-500px');
 });
});

const projectsSection=$('#projects');
function syncProject(){
 const y=window.scrollY;
 const expanded=document.body.classList.contains('network-entered')&&y>innerHeight*.2;
 const changed=expanded!==document.body.classList.contains('exploring');
 document.body.classList.toggle('exploring',expanded);
 if(!expanded)document.body.classList.remove('portal-triggered');
 const first=grid.firstElementChild,last=grid.lastElementChild;
 const start=first?first.getBoundingClientRect().top+y+first.offsetHeight/2-innerHeight*.52:0;
 const finish=last?last.getBoundingClientRect().top+y+last.offsetHeight/2-innerHeight*.52:start+1;
 scrollProgress=Math.max(0,Math.min(1,(y-start)/Math.max(1,finish-start)));
 if(expanded)furthestJourney=Math.max(furthestJourney,scrollProgress*(projectNodes.length-1));
 let next=0,best=Infinity;
 [...grid.children].forEach((step,i)=>{
  const r=step.getBoundingClientRect(),distance=Math.abs(r.top+r.height/2-innerHeight*.52);
  if(distance<best){best=distance;next=i}
  step.classList.toggle('active',i===next);
 });
 activeProject=next;
 projectCards.forEach((card,i)=>card.classList.toggle('active',i===next));
 const section=sectionInfo[sectionAt(next)];
 const discoveredSection=sectionAt(next)>furthestSection;
 furthestSection=Math.max(furthestSection,sectionAt(next));
 sectionMarkers.forEach((marker,i)=>{marker.classList.toggle('discovered',i<=furthestSection);marker.classList.toggle('current',i===sectionAt(next))});
 if(discoveredSection)requestAnimationFrame(()=>{sectionHud.scrollTop=sectionHud.scrollHeight});
 visual.style.setProperty('--section-color',section.color);
 previewLabel.textContent=`${section.name.toUpperCase()} · NEURON ${String(next+1).padStart(2,'0')} / ${String(projectNodes.length).padStart(2,'0')}`;
 if(changed)requestAnimationFrame(resize);
 if(reduced.matches)draw(false);
}
document.addEventListener('scroll',syncProject,{passive:true});
window.addEventListener('resize',syncProject);
syncProject();
window.addEventListener('pageshow',()=>{if(document.documentElement.classList.contains('network-locked'))window.scrollTo(0,0)});
