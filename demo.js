const milestones = [
 ['July 9–10','Service discovery','Start with the vehicle','Organized upgrades by the area of the car and connected service pages to the shop’s contact options. Spanish routes followed.'],
 ['July 13–22','Mobile repair','One headline exposed two problems','A fixed headline and navigation strip pushed content beyond its container. Responsive type and a mobile menu made room for the quote action. Both languages needed checking.'],
 ['July 26–28','Shared layouts','Change language, keep the task','Shared components supported service addresses in both languages. Direct contact options remained available alongside the hosted inquiry.'],
 ['November 11–17','Gallery prototype','Keep examples in context','Two collections became one filterable gallery. Promotional concepts remained clearly labeled in the viewer.'],
 ['November 22–23','Public release','Put planning details next to the work','The release included 31 photos and one video. Approved FAQs appeared in both languages, while the two journals contained different article inventories.'],
 ['December 1','Install prompt','Leave room for the quote bar','A follow-up adjusted the mobile install prompt around persistent controls. The demonstrations use a preview with the CRM disconnected.']
];
const nodes = [
 ['Service catalog','Source','One record feeds several surfaces','Service entries supply the detail pages in both languages. Shared addresses also support the sitemap.'],
 ['Next.js on Railway','Server','The path selects the language','The site renders the requested language and page metadata. Its hosted application serves the gallery media.'],
 ['Driver’s browser','Client','Filters stay on the device','The visitor combines media and service filters. Closing the viewer keeps the current selection.'],
 ['Contact page','Handoff','The driver chooses how to ask','The quote action opens the contact page in the current language, with direct contact options available.'],
 ['Hosted form','External','The CRM handles form delivery','The normal site embeds a provider form. The recorded preview stops before submission, so delivery and follow-up remain unverified.'],
 ['Direct contact','Alternative','A route around the embed','Phone, email and social links open another communication channel. Opening a link does not prove a lead was recorded.']
];
const films = [
 ['gallery','Find a headliner install','Desktop · 00:19','Filter the gallery, open a photo and return to the same selection.'],
 ['quote','Switch languages mid-visit','Mobile · 00:16','Keep the selected service while switching to Spanish and opening the inquiry preview.'],
 ['guide','Prepare a quote request','Desktop · 00:19','Follow the reading theme into the journal and review the details needed for a quote.']
];
const stack = [
 ['Next.js','Routing and rendering','Shareable service addresses and language-specific page metadata use the same service catalog.'],
 ['React','Interaction','Gallery filters and the open media viewer keep their state in the browser.'],
 ['TypeScript','Content model','Typed service and media records help catch inconsistent content fields during development.'],
 ['Tailwind CSS','Responsive layout','Shared spacing and breakpoints support layouts in both languages. Real text still needs visual checks.'],
 ['Web platform','Preferences and caching','The site remembers the selected theme. Eligible previously visited pages can be cached; offline inquiries remain unavailable.'],
 ['HighLevel','Inquiry handoff','The provider handles the hosted form. Direct contact options remain available when the embed is unavailable.'],
 ['Google Tag Manager','Optional measurement','Configuration controls whether tracking is included. Local checks do not establish live event delivery or consent settings.'],
 ['Node.js and Railway','Hosting','The application is packaged for hosting with its static media. New catalog entries require a new build.'],
 ['JSON-LD','Local discovery','Structured data describes the business, services and FAQs alongside the visible pages. Search display is controlled by search engines.']
];
const findings = [
 ['Verified','12 service routes','Six services in both languages returned successful responses with canonical links and structured data. The sitemap check counted 48 canonical URLs.'],
 ['Tested','Gallery and navigation','Photo and headliner filters returned seven items. An empty combination and clearing filters were checked. Escape returned focus from the mobile menu.'],
 ['Failed','Spanish headline fit','At 390 px the headline needed 328 px inside a 300 px box. It fit the viewport, but the container check still failed.'],
 ['Tested','Build and isolation','Build, type checks, lint and visual checks passed. Contact previews omitted the live form. No security audit or live tracking test was performed.'],
 ['Implemented','Hosted inquiry','The provider embed and preview are separate. The recordings submit no customer information.'],
 ['Verified','Deployment record','The reviewed hosting record matched the captured revision. Public availability and response time were outside that check.'],
 ['Pending','End-to-end delivery','CRM receipt, follow-up and appointment outcomes require separate verification. Physical-device accessibility remains open.']
];
const transcripts = {
 gallery:[[0,'From Home, open Gallery.'],[2.2,'The gallery starts with 32 items.'],[4.65,'Photos excludes the video.'],[6.4,'Starlight Headliners narrows the grid to seven photos.'],[9.1,'Scroll to the installation photos.'],[11.25,'The enlarged photo shows loose fiber strands in the headliner.'],[14.25,'Escape returns to the filtered grid.'],[16.95,'Clear filters restores all 32 items.']],
 quote:[[0,'Open the mobile menu and choose Services.'],[2.85,'Scroll through the service list.'],[5,'Choose the starlight headliner details.'],[7.55,'The page explains the fiber-optic installation.'],[9.6,'Español keeps the same service open in Spanish.'],[12.2,'Tap Cotizar.'],[13.3,'The Spanish inquiry preview opens. Sending is disabled.']],
 guide:[[0,'The FAQ opens in dark mode.'],[2,'Switch to the light theme.'],[4.1,'Open Blog. The journal keeps the light theme.'],[7.75,'Find the guide to requesting a custom quote.'],[10.25,'The guide lists vehicle details and reference photos to send.'],[13.6,'Scroll to the wheel photo and guide title.'],[16.6,'Switch back to dark mode on the same article.']]
};
function element(tag, text, cls) {
 const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;
}
function selectButtons(container, items, render) {
 const buttons=items.map((item,i)=>{
  const b=element('button',item[0]);b.type='button';b.setAttribute('aria-pressed','false');
  b.addEventListener('click',()=>select(i));container.append(b);return b;
 });
 function select(i){buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));render(items[i]);}
 select(0);
}
const byId=id=>document.getElementById(id);
const sceneAlt={cabin:'Starlight cabin promotional concept',ambient:'Ambient lighting promotional concept',motion:'Underglow promotional concept'};
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{
 const id=b.dataset.scene;byId('scene-image').src='media/'+id+'.webp';byId('scene-image').alt=sceneAlt[id];
 document.querySelectorAll('[data-scene]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
}));
selectButtons(byId('timeline-buttons'),milestones,([date,label,title,body])=>{
 byId('time-date').textContent=date+' · '+label;byId('time-title').textContent=title;byId('time-body').textContent=body;
});
selectButtons(byId('architecture'),nodes,([label,type,title,body])=>{
 byId('node-type').textContent=type;byId('node-title').textContent=title;byId('node-body').textContent=body;
});
films.forEach(([id,title,meta,copy])=>{
 const article=element('article'),video=element('video');video.controls=true;video.preload='none';
 video.poster='media/'+id+'.webp';video.src='media/'+id+'.mp4';video.setAttribute('aria-label',title);
 const track=element('track');track.kind='captions';track.label='English';track.srclang='en';track.src='media/'+id+'.vtt';video.append(track);
 video.addEventListener('play',()=>document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause()}));
 article.append(video,element('p',meta,'eyebrow'),element('h3',title),element('p',copy));
 const transcript=element('details');transcript.append(element('summary','Seek transcript'));
 const list=element('ol');
 transcripts[id].forEach(([seconds,caption])=>{
  const li=element('li'),b=element('button',caption);b.type='button';
  b.addEventListener('click',()=>{video.currentTime=seconds;video.play().catch(()=>{});});
  li.append(b);list.append(li);
 });
 transcript.append(list);article.append(transcript);byId('films').append(article);
});
stack.forEach(([name,use,body])=>{
 const d=element('details');d.append(element('summary',name+' · '+use),element('p',body));byId('stack').append(d);
});
findings.forEach(([state,title,body])=>{
 const a=element('article'),badge=element('span',state,'badge');badge.dataset.state=state;
 a.append(badge,element('h3',title),element('p',body));byId('findings').append(a);
});
