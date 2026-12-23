import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x111820);scene.fog=new THREE.FogExp2(0x111820,.025);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,100);camera.position.set(0,1.7,8);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x9aabc5,0x20150e,1.15));
const moon=new THREE.DirectionalLight(0x9bb7e8,1.7);moon.position.set(-8,12,5);moon.castShadow=true;scene.add(moon);
const warm=new THREE.PointLight(0xffb45e,25,22);warm.position.set(0,3.2,0);scene.add(warm);
const lamps=[];
function mat(color,rough=.8,metal=0){return new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal})}
const wood=mat(0x493324),darkWood=mat(0x241a16),wall=mat(0x30343a),trim=mat(0x76614b),floorMat=mat(0x302820),gold=mat(0xb99a62,.35,.6),cloth=mat(0x282c36),skin=mat(0xb98262),black=mat(0x17191d);
function box(x,y,z,sx,sy,sz,m,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o}
function cylinder(x,y,z,r1,r2,h,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,12),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o}
function room(x,z,w,d,name){box(x,0,z,w,.25,d,floorMat);box(x,3.5,z,w,.25,d,wall);box(x-w/2,1.75,z,w,.22,darkWood);box(x+w/2,1.75,z,w,.22,darkWood);box(x,1.75,z-d/2,w,3.5,.22,wall);box(x,1.75,z+d/2,w,3.5,.22,wall);for(let yy of [.25,3.2]){box(x,yy,z-d/2,w,.12,.32,trim);box(x,yy,z+d/2,w,.12,.32,trim)}}
function lamp(x,z){const l=new THREE.PointLight(0xffb96d,16,9,2);l.position.set(x,2.8,z);scene.add(l);lamps.push(l);cylinder(x,2.35,z,.13,.18,.8,darkWood);const s=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),new THREE.MeshBasicMaterial({color:0xffd69a}));s.position.set(x,2.9,z);scene.add(s)}
// Mansion layout: connected rooms around central hall.
room(0,0,12,12,'Hall');room(-13,0,12,12,'Library');room(13,0,12,12,'Dining');room(0,-13,12,12,'Study');room(0,13,12,12,'Drawing room');
for(let z of [-5,5]){box(-6,1.6,z,.4,3,.4,trim);box(6,1.6,z,.4,3,.4,trim)}
// Doors and architectural details
for(const [x,z] of [[-6,0],[6,0],[0,-6],[0,6]]){box(x,1.45,z,2.5,2.9,.25,darkWood);box(x,1.45,z-.16,2.1,2.55,.08,wood);cylinder(x+.75,1.4,z-.3,.06,.06,.12,gold)}
// Rugs and central table
const rug=new THREE.Mesh(new THREE.BoxGeometry(5,.06,4),mat(0x49302c));rug.position.set(0,.17,0);scene.add(rug);
cylinder(0,.8,0,1.25,1.4,.25,darkWood);cylinder(0,.94,0,.12,.12,.05,gold);
for(let a=0;a<4;a++){let ang=a*Math.PI/2;box(Math.cos(ang)*1,.42,Math.sin(ang)*.8,.15,.8,.15,darkWood)}
// Library shelves
for(let z of [-4,-1,2,4]){box(-17,1.65,z,1.1,3.1,.35,darkWood);for(let y of [.7,1.4,2.1,2.8])box(-16.35,y,z,.18,.07,.45,trim);for(let i=0;i<5;i++)box(-17.45+i*.18,1.4,z-.23,.12,1.1,.12,mat([0x70483b,0x526052,0x8b704d,0x333d50][i%4]))}
// Dining table
box(13,1,0,4,.2,2,darkWood);for(let x of [11.4,14.6])for(let z of [-.7,.7])box(x,.5,z,.16,1,.16,darkWood);
for(let x of [12,13,14])cylinder(x,1.25,0,.12,.12,.35,gold);
// Study desk
box(0,1,-15,4,.2,1.6,darkWood);for(let x of [-1.7,1.7])for(let z of [-15.6,-14.4])box(x,.5,z,.14,1,.14,darkWood);
box(0,1.2,-15,.7,.12,.5,mat(0x7b684d));box(-1,1.2,-15,.25,.06,.35,mat(0xddd1b5));
// Wall paintings
function painting(x,y,z,rot=0){const g=new THREE.Group();const frame=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.8,.12),gold);g.add(frame);const pic=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.55),mat(0x26313a));pic.position.z=.08;g.add(pic);const head=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),mat(0x98755d));head.position.set(0,.25,.1);g.add(head);g.position.set(x,y,z);g.rotation.y=rot;scene.add(g)}
painting(-5,2.1,-5.85);painting(5,2.1,-5.85);painting(-18.85,2,-2,Math.PI/2);
// Doors/windows decorative windows
for(let x of [-4,4]){box(x,2.1,-5.82,1.5,2.1,.12,mat(0x1d2b3c));box(x,2.1,-5.72,.08,2.2,.1,trim);box(x,2.1,-5.7,1.6,.08,.1,trim)}
// Player
const player={pos:camera.position, yaw:Math.PI, pitch:0, speed:4.2};let keys={};let locked=false;let started=false;
function makeNPC(name,role,x,z,color,secret){const g=new THREE.Group();g.position.set(x,0,z);const coat=mat(color),pants=mat(0x20232a),hair=mat(0x29201b);const torso=new THREE.Mesh(new THREE.CylinderGeometry(.34,.43,.95,12),coat);torso.position.y=1.15;g.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),skin);head.position.y=1.85;g.add(head);const hairmesh=new THREE.Mesh(new THREE.SphereGeometry(.3,14,10,0,Math.PI*2,0,Math.PI*.55),hair);hairmesh.position.y=2.0;g.add(hairmesh);for(let s of [-1,1]){const arm=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.85,10),coat);arm.position.set(s*.48,1.2,0);arm.rotation.z=s*.12;g.add(arm);const leg=new THREE.Mesh(new THREE.CylinderGeometry(.14,.17,.8,10),pants);leg.position.set(s*.2,.4,0);g.add(leg)}const eyes=mat(0x171515);for(let s of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),eyes);e.position.set(s*.1,1.88,-.25);g.add(e)}scene.add(g);return {name,role,group:g,secret,known:false,questions:0}}
const suspects=[
makeNPC('Daniel Anderson','Caretaker',-2.5,-3.8,0x343c40,'He had access to every room and knew the manor routines. He says he was polishing silver, but the service ledger records a missing master key.'),
makeNPC('Victoria Hayes','Business partner',2.8,-3.8,0x44313a,'She stood to gain from the estate, and the study contains a draft agreement changing the ownership shares.'),
makeNPC('Ethan Cole','Nephew',-15,1,0x34404c,'He was arguing with the victim over an inheritance. A torn letter in the library mentions a secret debt.'),
makeNPC('Margaret Wilson','Housekeeper',15,1,0x343b31,'She heard an argument near the study and noticed the grandfather clock had stopped. She is hiding what she saw.'),
makeNPC('Dr. Robert Miller','Family physician',1,15,0x3c3b48,'He knows the victim was taking medication. The medicine bottle in the dining room has been tampered with.')
];
const evidence=[
{name:'The broken pocket watch',where:'Central hall',detail:'The watch stopped at 9:20. Its cracked glass has a tiny smear of dark blue fabric caught in it.',pos:[0,1.15,0]},
{name:'Missing master key ledger',where:'Library',detail:'A line has been erased from the caretaker log. The key was signed out shortly before the storm.',pos:[-16,1.2,0]},
{name:'Revised estate agreement',where:'Study',detail:'A draft agreement would have reduced Victoria’s share. The signature is incomplete.',pos:[0,1.35,-15]},
{name:'Torn inheritance letter',where:'Library',detail:'The letter reveals Ethan owed the victim a substantial sum and feared being disinherited.',pos:[-14,1.1,2]},
{name:'Medicine bottle',where:'Dining room',detail:'The label is correct, but the seal has been disturbed. Only the physician can explain the dosage.',pos:[14,1.3,0]},
{name:'Blue thread',where:'Drawing room',detail:'A dark blue thread is caught on the study door latch. It matches the watch smear.',pos:[0,1.1,15]}
];
const evidenceMeshes=[];evidence.forEach((ev,i)=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshStandardMaterial({color:0xd8b66f,emissive:0x493014,emissiveIntensity:.6}));m.position.set(...ev.pos);m.userData={type:'evidence',index:i};scene.add(m);evidenceMeshes.push(m);const l=new THREE.PointLight(0xd7a653,1.2,2);l.position.copy(m.position);scene.add(l)});
const found=new Set(),talked=new Set();let activeNPC=null,notebookTab='evidence';const ray=new THREE.Raycaster();const center=new THREE.Vector2(0,0);
function toast(t){$('toast').innerHTML=t;$('toast').classList.remove('hidden');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.add('hidden'),2600)}
function updateObjective(){ $('clue-count').textContent=`EVIDENCE ${found.size} / 6`;if(found.size===6)$('objective').textContent='All evidence found. Resolve the contradictions.';else $('objective').textContent=`Search the manor for evidence (${found.size}/6 found)`;}
function nearest(){let best=null,dist=2.8;for(const ev of evidenceMeshes){if(found.has(ev.userData.index))continue;let d=camera.position.distanceTo(ev.position);if(d<dist){dist=d;best={kind:'evidence',obj:ev,index:ev.userData.index}}}for(const s of suspects){let d=camera.position.distanceTo(s.group.position.clone().add(new THREE.Vector3(0,1,0)));if(d<dist){dist=d;best={kind:'npc',obj:s}}}return best}
function interact(){const n=nearest();if(!n)return;if(n.kind==='evidence'){const ev=evidence[n.index];found.add(n.index);scene.remove(n.obj);updateObjective();toast(`<strong>Evidence collected:</strong> ${ev.name}`);return}openDialogue(n.obj)}
function openDialogue(s){activeNPC=s;$('dialogue').classList.remove('hidden');$('speaker-name').textContent=s.name;$('speaker-role').textContent=s.role.toUpperCase();$('speaker-avatar').textContent=s.name.split(' ').map(x=>x[0]).join('');$('dialogue-text').textContent=opening(s);renderQuestions(s)}
function opening(s){const lines={
'Daniel Anderson':'I have served this house for twenty years. I know its sounds, its habits. I was nowhere near the study when the tragedy happened.',
'Victoria Hayes':'This is a dreadful business. I came here to discuss the company, not to become part of some scandal.',
'Ethan Cole':'You think I wanted him dead? He was difficult, yes, but he was still family.',
'Margaret Wilson':'I would rather not speak ill of the dead. But the house was not peaceful that evening.',
'Dr. Robert Miller':'I was asked to attend because his health had been declining. I can tell you what I observed, nothing more.'
};return lines[s.name]}
function renderQuestions(s){const qs=[['Where were you at 9:20?','timeline'],['What was your relationship with the victim?','relationship'],['Did you enter the study?','location'],['What do you know about the evidence?','evidence'],['Tell me something you have not told the others.','secret']];$('dialogue-options').innerHTML='';qs.forEach(([q,k])=>{let b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(s,k);$('dialogue-options').appendChild(b)})}
function ask(s,k){s.questions++;talked.add(s.name);const has=(i)=>found.has(i);let answer='';
if(k==='timeline'){answer=s.name==='Daniel Anderson'?'I was in the service corridor. I heard the grandfather clock strike, though I cannot say exactly when.':s.name==='Victoria Hayes'?'I left the study before nine. I was in the drawing room after that.':s.name==='Ethan Cole'?'I was in the library. I was reading the letter I found there.':s.name==='Margaret Wilson'?'I was clearing the dining room. I heard raised voices from the study, then a door.':'I was checking the medicine cabinet. I did not see the victim after the evening meal.'}
if(k==='relationship'){answer=s.name==='Daniel Anderson'?'He gave me work when I had nowhere else to go. I owe this family a great deal.':s.name==='Victoria Hayes'?'We built the company together. Recently, he wanted to change our agreement.':s.name==='Ethan Cole'?'He was my uncle, but he controlled every part of my life. The inheritance was all I had left.':s.name==='Margaret Wilson'?'I cared for this household. I knew when something was wrong, even when nobody spoke.':'I was his physician for twelve years. He trusted my medical judgement.'}
if(k==='location'){answer=s.name==='Daniel Anderson'?'I have keys to most rooms. That is part of the job. I did not use the study key that night.':s.name==='Victoria Hayes'?'I was in the study earlier, discussing the company agreement. I left the papers on the desk.':s.name==='Ethan Cole'?'I went to the library. I never entered the study that evening.':s.name==='Margaret Wilson'?'I passed the study door. I saw someone leave, but the corridor was dim.':'I entered the study earlier in the week to check his condition, not that night.'}
if(k==='evidence'){answer=s.name==='Daniel Anderson'?(has(1)?'That ledger should not have been altered. I signed out the key, but I returned it.':'I cannot explain a record you have not shown me.'):s.name==='Victoria Hayes'?(has(2)?'The agreement was a negotiation draft. It was never meant to be final.':'Business papers are private.'):s.name==='Ethan Cole'?(has(3)?'The letter is mine. I was ashamed of the debt, but I did not kill him.':'I have nothing to say about evidence.'):s.name==='Margaret Wilson'?(has(0)?'The watch stopped at 9:20? Then the clock in the hall was wrong. I heard it stop earlier.':'I heard a sharp sound, then silence.'):s.name==='Dr. Robert Miller'?(has(4)?'The bottle seal is broken. Someone interfered with the dosage. I did not prescribe that change.':'Please do not speculate about medicine without the bottle.'):'I have no further comment.'}
if(k==='secret'){answer=s.secret;if(s.name==='Margaret Wilson')answer+=' I saw Daniel near the study door, holding a ring of keys, but I was afraid to accuse him.';if(s.name==='Dr. Robert Miller')answer+=' The victim was not taking the prescribed dose. Someone substituted the contents.'}
$('dialogue-text').textContent=answer;toast('You learned something about '+s.name+'.');}
function closeDialogue(){$('dialogue').classList.add('hidden');activeNPC=null}
$('dialogue-close').onclick=closeDialogue;$('leave-dialogue').onclick=closeDialogue;
function showNotebook(tab=notebookTab){notebookTab=tab;$('notebook').classList.remove('hidden');document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));const c=$('notebook-content');c.innerHTML='';
if(tab==='evidence'){if(!found.size)c.innerHTML='<p>No evidence collected yet. Explore each room and look for the golden glimmers.</p>';evidence.forEach((e,i)=>{if(found.has(i)){let d=document.createElement('div');d.className='evidence-item';d.innerHTML=`<b>${e.name} · ${e.where}</b>${e.detail}`;c.appendChild(d)}})}
if(tab==='suspects'){suspects.forEach(s=>{let d=document.createElement('div');d.className='suspect-item';d.innerHTML=`<b>${s.name}</b><br><small>${s.role}</small><p>${talked.has(s.name)?'Interviewed · '+s.questions+' topics discussed':'Not yet interviewed'}</p>`;c.appendChild(d)})}
if(tab==='deduction'){c.innerHTML='<p>Review your evidence and choose who you believe is responsible. A correct accusation requires careful attention to the clues and testimonies.</p>';suspects.forEach(s=>{let b=document.createElement('button');b.className='deduce-btn';b.textContent='Accuse '+s.name;b.onclick=()=>finish(s);c.appendChild(b)});if(found.size<4)c.innerHTML+='<p><em>Warning: you have collected fewer than four clues. You can still make an accusation, but your case is incomplete.</em></p>'}
}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>showNotebook(b.dataset.tab));$('notebook-btn').onclick=()=>showNotebook();$('notebook-close').onclick=()=>$('notebook').classList.add('hidden');
function finish(s){$('notebook').classList.add('hidden');$('end-screen').classList.remove('hidden');const correct=s.name==='Daniel Anderson';$('ending-title').textContent=correct?'THE KEY TO THE TRUTH':'A HOUSE OF SECRETS';$('ending-copy').textContent=correct?`You accused Daniel Anderson. The missing key, the altered ledger and Margaret’s account expose his lie. He entered the study and confronted the victim. The evidence finally tells a coherent story. You solved the case with ${found.size} of 6 clues.`:`You accused ${s.name}. The accusation does not hold together. The evidence points elsewhere, and the real culprit slips through the cracks of your investigation. The truth was in the manor all along. You collected ${found.size} of 6 clues.`}
$('restart-btn').onclick=()=>location.reload();
function start(){started=true;$('start-screen').classList.add('hidden');renderer.domElement.requestPointerLock?.();toast('The storm has cut the manor off. Find the truth.')}
$('start-btn').onclick=start;
document.addEventListener('pointerlockchange',()=>locked=document.pointerLockElement===renderer.domElement);
document.addEventListener('mousemove',e=>{if(!locked||!started)return;player.yaw-=e.movementX*.0022;player.pitch-=e.movementY*.0022;player.pitch=Math.max(-1.35,Math.min(1.35,player.pitch));camera.rotation.order='YXZ';camera.rotation.y=player.yaw;camera.rotation.x=player.pitch});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE'&&started&&!activeNPC&&$('notebook').classList.contains('hidden'))interact();if(e.code==='KeyN'&&started)showNotebook();if(e.code==='Escape'){if(activeNPC)closeDialogue();else if(!$('notebook').classList.contains('hidden'))$('notebook').classList.add('hidden')}});document.addEventListener('keyup',e=>keys[e.code]=false);
renderer.domElement.addEventListener('click',()=>{if(started&&!locked&&!activeNPC&&$('notebook').classList.contains('hidden'))renderer.domElement.requestPointerLock()});
function move(dt){if(!locked||activeNPC||!$('notebook').classList.contains('hidden'))return;let f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);let v=new THREE.Vector3(s,0,-f);if(v.lengthSq()){v.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),player.yaw);let nx=camera.position.x+v.x*player.speed*dt,nz=camera.position.z+v.z*player.speed*dt;if(Math.abs(nx)<18.4&&Math.abs(nz)<18.4){camera.position.x=nx;camera.position.z=nz}}}
let clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.05);move(dt);const n=nearest();$('prompt').classList.toggle('hidden',!n||!locked||!started||!activeNPC);if(n&&locked){$('prompt').innerHTML=n.kind==='evidence'?`Press <b>E</b> to collect evidence`:`Press <b>E</b> to question ${n.obj.name}`}evidenceMeshes.forEach((m,i)=>{if(!found.has(i)){m.rotation.y+=dt*.8;m.position.y=evidence[i].pos[1]+Math.sin(clock.elapsedTime*2+i)*.07}});suspects.forEach(s=>{s.group.rotation.y=Math.atan2(camera.position.x-s.group.position.x,camera.position.z-s.group.position.z)});renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
updateObjective();
