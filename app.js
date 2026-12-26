const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const projects=[
['CivicSignal','Java','#c54319','M24 44S9 28 9 18a15 15 0 1 1 30 0Q39 28 24 44M30 18a6 6 0 1 1-12 0 6 6 0 1 1 12 0','Pune residents can document a street issue, track its status and choose whether to forward it to PMC CARE.','I built the registration and email verification flow in Spring Boot. Each report links a photo and description to the account that submitted it, so residents can return to check progress. I kept forwarding to PMC CARE separate from posting on the community dashboard.','Java,Spring Boot,JavaScript,Tailwind CSS,PostgreSQL,Neon','https://civicsignal-pune.onrender.com/','https://github.com/pratik9096/CivicSignal'],
['NexaCart','Java','#a07c4c','M8 15H40L43 43H5ZM16 20V12a8 8 0 0 1 16 0V20M18 29q6 8 12 0','Shoppers can search for products, explore recommendations and place an order from their cart.','I used Java 17 and Jakarta Servlets to handle sign-in, cart updates, checkout and order processing. I connected the catalog to the Groq API for search and recommendations. On the server, I validated inputs and used JDBC prepared statements to read and update MySQL records.','Java 17,Jakarta Servlets,JDBC,MySQL,Groq API,Tomcat'],
['DairyDash','Java','#93735c','M10 14 16 6H33L40 14V43H10ZM10 14H40M30 14V43M30 14 33 6M20 21Q9 35 20 35Q31 35 20 21Z','A Spring Boot API for managing dairy products, filtering by category and browsing results in pages. In development.','I built endpoints to create, read, update and delete products. Spring Data JPA links each product to a category in MySQL. I added checks for duplicate SKUs and invalid categories, then used Postman to verify that filters and pagination returned the expected records and HTTP status codes.','Java,Spring Boot,Spring Data JPA,MySQL,Postman'],
['TravelSync','Web & mobile','#c06c33','M3 23 44 5 28 44 22 28ZM22 28 44 5','Travellers can create or join a group trip and explore photos and posts in a shared feed.','For my final-year project, I connected a Flutter interface to a Node.js and Express backend. Firebase Authentication handles sign-in, Firestore stores trip and post data, and Cloudinary hosts uploaded images. I deployed the backend on Render and the web app on Firebase Hosting.','Flutter,Node.js,Express,Firebase,Cloudinary,Render','https://travelsyncf.web.app/'],
['Resume Match','Web & mobile','#9f4531','M9 4H29L38 13V26M9 4V44H23M16 14H25M16 21H25M39 33a8 8 0 1 1-16 0 8 8 0 1 1 16 0M37 39l6 6','A Chrome extension that highlights skills and keywords a job posting mentions but a resume may be missing.','I connected the JavaScript extension to a Node.js backend that sends the resume and job description to the Groq API for comparison. The extension displays an estimated match score and a list of missing terms so applicants can review which relevant experience to clarify.','JavaScript,Node.js,MySQL,Groq API'],
['Pizza Sales Dashboard','Data','#b56a22','M5 43H44M7 38V24H14V38ZM20 38V16H27V38ZM33 38V6H40V38Z','A Power BI dashboard that shows how pizza sales, order volume and average order value change over time.','During my internship at Kasnet Technologies, I wrote SQL queries to calculate revenue, count orders and measure average order value. I built interactive Power BI views to compare best-selling pizzas and see whether sales changes came from more orders or larger purchases.','Power BI,SQL'],
['Dual Axis Solar Tracker','Hardware','#e79744','M8 10H40L45 32H3ZM6 21H42M19 10 16 32M29 10 32 32M24 32V42M15 42H33','An Arduino-controlled solar panel that adjusts both its direction and tilt to follow sunlight.','I worked on the control logic for two independent movements. One turns the panel horizontally as the direction of sunlight changes. The other adjusts its vertical angle as the sun rises or falls. Together, these movements let the panel follow the sun throughout the day.','Arduino,Electronics'],
['Home Automation','Hardware','#b84920','M4 23 24 5 44 23M10 18V43H38V18M26 19 18 30H24L22 38 31 26H25Z','An Arduino prototype that lets software commands switch connected household devices on and off.','I used an Arduino to control how a connected device responds to an on or off command. The project gave me hands-on experience translating a software decision into a physical action and working with the two states of a household device.','Arduino,Electronics']]
const tags=s=>'<div class="tags">'+s.split(',').map(x=>'<span>'+x+'</span>').join('')+'</div>'
const modal=$('dialog')
modal.querySelector('button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function show(p){
 $('#details').innerHTML='<h3>'+p[0]+'</h3>'+tags(p[6])+'<p>'+p[4]+'</p><p>'+p[5]+'</p>'+(p[7]?'<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="'+p[7]+'">Live demo</a>'+(p[8]?'<a class="btn" target="_blank" rel="noopener" href="'+p[8]+'">GitHub repo</a>':'')+'</div>':'')
 modal.showModal()
}
for(let type of ['All','Java','Web & mobile','Data','Hardware']){
 let btn=document.createElement('button');btn.textContent=type;$('.tabs').append(btn)
 btn.onclick=()=>{
 all('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('.grid').replaceChildren()
 for(let p of projects.filter(p=>type==='All'||p[1]===type)){
 let card=document.createElement('article')
 card.innerHTML='<button><div class="art" style="--accent:'+p[2]+'"><svg viewBox="0 0 48 48"><path d="'+p[3]+'"/></svg></div><div class="info"><h3>'+p[0]+'</h3><p>'+p[4]+'</p><strong>View details</strong></div></button>'
 card.firstChild.onclick=()=>show(p);$('.grid').append(card);card.style.setProperty('--order',($('.grid').children.length-1)%3)
 }
 }
}
$('.tabs button').click()
for(let [name,tools] of Object.entries({
'Languages & fundamentals':'Java 17,JavaScript ES6+,SQL,Python basics,OOP,Collections,Generics,Multithreading,Exceptions,Streams,Lambdas,Data structures & algorithms',
'Backend & APIs':'Spring Boot,Spring Core,Spring MVC,Spring Data JPA,Hibernate,Spring Security basics,Jakarta Servlets,JDBC,Node.js,Express,REST APIs,HTTP,JSON,Groq API',
'Frontend & mobile':'HTML5,CSS3,Tailwind CSS,React basics,DOM,Fetch API,Flutter',
'Data & analytics':'MySQL,PostgreSQL,Neon,Firestore,SQL joins,Aggregation,Relational constraints,Power BI,Excel',
'Testing & tools':'Postman,JUnit 5 basics,Swagger,Debugging,Git,GitHub,Maven,IntelliJ IDEA,VS Code,Eclipse',
'Cloud & deployment':'Azure fundamentals,Docker,Apache Tomcat,Render,Firebase Hosting,Firebase Auth,Cloudinary,Arduino'}))
 $('#stack').innerHTML+='<div class="line"><h3>'+name+'</h3>'+tags(tools)+'</div>'
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}})
function current(){let links=all('nav a'),active=links.filter(a=>$(a.hash).getBoundingClientRect().top<180).pop();if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=links.at(-1);links.forEach(a=>a.classList.toggle('active',a===active))}
addEventListener('scroll',current);current()
$('#copy').onclick=async e=>{let b=e.target;try{await navigator.clipboard.writeText($('footer a[href^="mailto:"]').textContent);b.textContent='Copied!'}catch{b.textContent='Select the email to copy'}setTimeout(()=>b.textContent='Copy email',2000)}
let paused=false
$('#pause').onclick=()=>{
 paused=document.body.classList.toggle('paused')
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').setAttribute('aria-label',paused?'Resume animations':'Pause animations')
}
const trail=$('#trail'),ctx=trail.getContext('2d'),rand=Math.random
function resize(){
 let scale=Math.min(devicePixelRatio,2)
 trail.width=innerWidth*scale;trail.height=innerHeight*scale;ctx.scale(scale,scale)
}
resize();addEventListener('resize',resize)
let particles=[],running=false,last=0
function frame(t){
 ctx.clearRect(0,0,innerWidth,innerHeight)
 particles=particles.filter(p=>t-p.t<670)
 for(let p of particles){
 let a=Math.max(0,(t-p.t)/670),r=p.r*(1-a)
 ctx.save();ctx.translate(p.x+a*p.v,p.y+35*a*a-14*a);ctx.rotate(a*2);ctx.globalAlpha=1-a;ctx.shadowBlur=9;ctx.shadowColor=ctx.fillStyle=p.c;ctx.beginPath()
 for(let i=0;i<12;i++){let d=i%2?r*.25:r;ctx.lineTo(Math.cos(i*Math.PI/6)*d,Math.sin(i*Math.PI/6)*d)}ctx.fill();ctx.restore()}
 running=particles.length>0;if(running)requestAnimationFrame(frame)
}
addEventListener('pointermove',e=>{
 let t=performance.now();if(paused||t-last<9||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 last=t;for(let i=0;i<2;i++)particles.push({x:e.clientX+rand()*12-6,y:e.clientY+rand()*14-7,r:rand()*5+1.5,t,v:rand()*45-22,c:['#ff612e','#ffbc72','#fff','#ff803c'][Math.floor(rand()*4)]})
 if(!running){running=true;requestAnimationFrame(frame)}
})

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const ribbon=$('.wave textPath')
const words=['JAVA','SPRING BOOT','REACT','MYSQL','REST APIs','JAVASCRIPT','POSTGRESQL','POWER BI']
ribbon.innerHTML=Array.from({length:4},()=>'<tspan textLength="1920" lengthAdjust="spacingAndGlyphs">'+words.map(w=>' ✳　'+w+'　').join('')+'</tspan>').join('')
const sentence=$('.statement h2')
const title=sentence.textContent
sentence.setAttribute('aria-label',title)
sentence.innerHTML=title.split(' ').map(s=>'<span aria-hidden="true">'+s+'</span>').join(' ')
const parts=all('.statement span')
const reveal=new IntersectionObserver(entries=>{
 for(let item of entries)if(item.isIntersecting){
 item.target.classList.add('shown')
 reveal.unobserve(item.target)
 }
},{rootMargin:'0px 0px -4% 0px'})
function animateIn(items){items.forEach(el=>{el.classList.add('reveal');reveal.observe(el)})}
animateIn(all('article,.line,.split h2,.row,footer .wrap,.statement p'))
new MutationObserver(()=>animateIn(all('article'))).observe($('.grid'),{childList:true})
const clamp=x=>Math.max(0,Math.min(1,x))
const wave=$('.wave'),hero=$('.stage'),photo=$('.portraitWrap'),lines=all('h1 span'),progress=$('header')
let shift=0,prev=0,raf=0,inView=true
function draw(t){
 raf=0
 if(!inView||reduce.matches||paused){prev=0;return}
 if(prev)shift+=Math.min(70,t-prev)*.073
 prev=t
 ribbon.setAttribute('startOffset',-((shift+scrollY*.48)%1920))
 raf=requestAnimationFrame(draw)
}
function kick(){if(!raf)raf=requestAnimationFrame(draw)}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;kick()}).observe(wave)
function sync(){
 const still=paused||reduce.matches
 const p=still?0:clamp(scrollY/hero.offsetHeight)
 const fill=still?1:clamp((innerHeight*.94-sentence.getBoundingClientRect().top)/(innerHeight*.51))
 progress.style.setProperty('--progress',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 lines[0].style.translate=(-p*18)+'vw 0'
 lines[1].style.translate=(-p*9)+'vw 0'
 photo.style.transform='translateX(-50%) translateY('+p*10+'%) scale('+(1+p*.07)+')'
 parts.forEach((s,i)=>s.classList.toggle('lit',i<Math.ceil(fill*parts.length)))
 kick()
}
addEventListener('scroll',sync,{passive:true})
addEventListener('resize',sync)
reduce.addEventListener('change',sync)
$('#pause').addEventListener('click',sync)
sync()
