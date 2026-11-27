/* Asset paths – edit here if you rename files */
var IMG={
 "bsnl": "bsnl.jpg",
 "cyber": "cyber.jpg",
 "matlab": "matlab.jpg",
 "soft": "soft.jpg",
 "arm": "arm.jpg",
 "cn": "cn.jpg",
 "resume": "resume-preview.jpg",
 "proteus": "proteus.jpg",
 "cpp": "cpp.jpg",
 "elsi": "elsi.jpg"
},PDF={
 "bsnl": "BSNL_Internship_Letter.pdf",
 "cyber": "Cybersecurity_Certificate.pdf",
 "matlab": "MATLAB_Workshop_Certificate.pdf",
 "soft": "NPTEL_Soft_Skill_Development.pdf",
 "arm": "NPTEL_Embedded_System_Design_with_ARM.pdf",
 "cn": "NPTEL_Computer_Networks.pdf",
 "resume": "Paras_Nath_Mishra_Resume.pdf",
 "proteus": "Proteus_Workshop_Certificate.pdf",
 "cpp": "Simplilearn_Intro_to_CPP_Certificate.pdf",
 "elsi": "eYantra_eLSI_Certificate_of_Merit.pdf"
},PHOTO="paras.jpg";
(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-p]').forEach(function(i){i.src=PHOTO});$$('[data-i]').forEach(function(i){i.src=IMG[i.dataset.i]});
/* certs */
var C=[['elsi','e-Yantra eLSI · Certificate of Merit','IIT Bombay · Basics of Embedded Systems and Robotics · Mar 2026','97 / 100'],['cn','Computer Networks','NPTEL, IIT Indore · Jul–Oct 2026','Elite · 66%'],['soft','Soft Skill Development','NPTEL, IIT Kharagpur · Jul–Sep 2026','Elite · 69%'],['arm','Embedded System Design with ARM','NPTEL, IIT Kharagpur · Jan–Mar 2026','56%'],['bsnl','Industrial Internship','Bharat Sanchar Nigam Limited · Dec 2025 – Jan 2026','BSNL'],['cyber','Cybersecurity','Tech Mahindra Foundation · Skill India Digital Hub · Dec 2025','10 hours'],['matlab','MATLAB for Engineering Applications','One-week hands-on workshop, GEC Kishanganj · 9–14 Mar 2026','Workshop'],['proteus','Proteus Design Suite','One-week hands-on workshop, GEC Kishanganj · 18–23 Aug 2026','Workshop'],['cpp','Introduction to C++','Simplilearn SkillUp · Dec 2025','Course']];
$('#cg').innerHTML=C.map(function(c){return '<div class="card hv ct rv" data-v="'+c[0]+'" tabindex="0" role="button"><div class="th"><img src="'+IMG[c[0]]+'" alt="'+c[1]+' certificate" loading="lazy"><i>'+c[3]+'</i></div><div class="cb"><h3>'+c[1]+'</h3><p>'+c[2]+'</p><span>View</span></div></div>'}).join('');
/* viewer */
var lb=$('#lb'),li=$('#li');
document.addEventListener('click',function(e){var t=e.target.closest('[data-v]');if(t){li.src=IMG[t.dataset.v];$('#ld').href=PDF[t.dataset.v];lb.classList.add('on');document.body.style.overflow='hidden'}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.v)e.target.click()});
function cl(){lb.classList.remove('on');document.body.style.overflow=''}
$('#lc').onclick=cl;lb.onclick=function(e){if(e.target===lb||e.target.className==='s2')cl()};
function pr(){document.body.classList.add('pl2');print();setTimeout(function(){document.body.classList.remove('pl2')},500)}
$('#lp').onclick=pr;
/* nav, theme, scroll */
var pg=$('#prog'),tp=$('#top');
function sc(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.width=(h>0?scrollY/h*100:0)+'%';tp.classList.toggle('show',scrollY>600)}addEventListener('scroll',sc,{passive:true});sc();
tp.onclick=function(){scrollTo({top:0})};
$('#bm').onclick=function(){$('#links').classList.toggle('open')};$$('#links a').forEach(function(a){a.onclick=function(){$('#links').classList.remove('open')}});
var R=document.documentElement,th=$('#th');
function isD(){var a=R.getAttribute('data-theme');return a?a==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function ti(){th.textContent=isD()?'☀':'☾'}ti();
th.onclick=function(){R.setAttribute('data-theme',isD()?'light':'dark');ti()};
var ls=$$('#links a'),spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)ls.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});$$('section').forEach(function(s){spy.observe(s)});
/* reveal + counters */
function cnt(el){var t=+el.dataset.n,s=null;if(rm){el.textContent=t;return}(function f(ts){s=s||ts;var p=Math.min((ts-s)/1300,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(0)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');$$('[data-n]',e.target).forEach(cnt);io.unobserve(e.target)})},{threshold:.12});
$$('.rv').forEach(function(el){io.observe(el)});
/* typing */
var rs=['Embedded Systems Developer','Robotics Enthusiast','IoT Builder','Future Automation Engineer'],ri=0,ci=0,dl=false,ty=$('#ty');
(function t(){var w=rs[ri];if(rm){ty.textContent=w;return}ty.textContent=w.slice(0,ci);if(!dl&&ci<w.length){ci++;setTimeout(t,70)}else if(!dl){dl=true;setTimeout(t,1400)}else if(ci>0){ci--;setTimeout(t,35)}else{dl=false;ri=(ri+1)%rs.length;setTimeout(t,300)}})();
/* skill tabs */
$$('.tab').forEach(function(b){b.onclick=function(){$$('.tab').forEach(function(x){x.classList.remove('on')});b.classList.add('on');$$('.sk .card').forEach(function(c){c.classList.toggle('off',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)})}});
/* form */
$('#fm').onsubmit=function(e){e.preventDefault();var f=e.target;location.href='mailto:parasnathmishra.patsa@gmail.com?subject='+encodeURIComponent('Portfolio message from '+f.n.value)+'&body='+encodeURIComponent('From: '+f.n.value+' ('+f.e.value+')\n\n'+f.m.value);$('#msg').textContent='Opening your email app with the message ready to send.';f.reset()};
/* robotic arm */
var cv=$('#ac'),x=cv.getContext('2d'),W,H,dp=Math.min(devicePixelRatio||1,2),px=null,py=null,lastM=0,tx=0,ty2=0,vars={};
function rz(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;x.setTransform(dp,0,0,dp,0,0);tx=W*.7;ty2=H*.45}rz();addEventListener('resize',rz);
addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;lastM=performance.now()});
function col(){var s=getComputedStyle(R);vars.ink=s.getPropertyValue('--ink').trim();vars.ac=s.getPropertyValue('--ac').trim();vars.ac2=s.getPropertyValue('--ac2').trim();vars.card=s.getPropertyValue('--card').trim()}
function arm(t){col();x.clearRect(0,0,W,H);var m=Math.min(W,H),L1=m*.4,L2=m*.36,bx=W*.5,by=H*.86,gx,gy;
if(px!==null&&t-lastM<3000){gx=px;gy=py}else{gx=W*.5+Math.cos(t/1100)*m*.3;gy=H*.4+Math.sin(t/800)*m*.12}
tx+=(gx-tx)*.12;ty2+=(gy-ty2)*.12;
var dx=tx-bx,dy=ty2-by,d=Math.hypot(dx,dy),mx=L1+L2-2,mn=Math.abs(L1-L2)+8;d=Math.max(mn,Math.min(mx,d));var a=Math.atan2(dy,dx),cb=(L1*L1+d*d-L2*L2)/(2*L1*d),t1=a-Math.acos(Math.max(-1,Math.min(1,cb)));
var ex=bx+L1*Math.cos(t1),ey=by+L1*Math.sin(t1),gx2=bx+d*Math.cos(a),gy2=by+d*Math.sin(a);
x.lineCap='round';x.strokeStyle=vars.ink;x.lineWidth=m*.05;x.beginPath();x.moveTo(bx,by);x.lineTo(ex,ey);x.stroke();
x.strokeStyle=vars.ac;x.lineWidth=m*.04;x.beginPath();x.moveTo(ex,ey);x.lineTo(gx2,gy2);x.stroke();
var ga=Math.atan2(gy2-ey,gx2-ex);x.strokeStyle=vars.ac2;x.lineWidth=m*.014;[-.45,.45].forEach(function(o){x.beginPath();x.moveTo(gx2,gy2);x.lineTo(gx2+Math.cos(ga+o)*m*.07,gy2+Math.sin(ga+o)*m*.07);x.stroke()});
x.fillStyle=vars.ink;x.beginPath();x.roundRect?x.roundRect(bx-m*.17,by,m*.34,m*.05,8):x.rect(bx-m*.17,by,m*.34,m*.05);x.fill();
[[bx,by],[ex,ey]].forEach(function(p){x.fillStyle=vars.card;x.strokeStyle=vars.ac2;x.lineWidth=3;x.beginPath();x.arc(p[0],p[1],m*.028,0,7);x.fill();x.stroke()});
if(!rm||!arm.once){arm.once=1;requestAnimationFrame(arm)}}
requestAnimationFrame(arm);
/* network bg */
var nc=$('#net'),n=nc.getContext('2d'),N=[],nw,nh;function nz(){nw=nc.width=nc.clientWidth;nh=nc.height=nc.clientHeight;N=[];for(var i=0;i<Math.round(nw/45);i++)N.push([Math.random()*nw,Math.random()*nh,(Math.random()-.5)*.25,(Math.random()-.5)*.25])}nz();addEventListener('resize',nz);
function nd(){n.clearRect(0,0,nw,nh);var c=getComputedStyle(R).getPropertyValue('--ac').trim();n.strokeStyle=c;n.fillStyle=c;N.forEach(function(p,i){p[0]=(p[0]+p[2]+nw)%nw;p[1]=(p[1]+p[3]+nh)%nh;n.globalAlpha=.8;n.beginPath();n.arc(p[0],p[1],1.8,0,7);n.fill();for(var j=i+1;j<N.length;j++){var q=N[j],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<130){n.globalAlpha=(1-d/130)*.35;n.beginPath();n.moveTo(p[0],p[1]);n.lineTo(q[0],q[1]);n.stroke()}}});if(!rm)requestAnimationFrame(nd)}nd();
})();
