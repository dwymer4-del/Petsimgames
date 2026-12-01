import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';
export function createWorld(scene){
const mat=(color,rough=.8)=>new THREE.MeshStandardMaterial({color,roughness:rough});
const grass=mat('#76d98d'),sand=mat('#ffd88d'),pink=mat('#ff8fc9'),cream=mat('#fff4cf'),blue=mat('#71d7ff'),dark=mat('#6c9a62');
const island=new THREE.Mesh(new THREE.CylinderGeometry(11,9.2,2.6,10,1),grass);island.position.y=-1;island.receiveShadow=true;island.castShadow=true;scene.add(island);
const top=new THREE.Mesh(new THREE.CylinderGeometry(11,11,0.22,10),grass);top.position.y=.34;top.receiveShadow=true;scene.add(top);
// Curved paths, rounded decorations, candy trees; cohesive palette and deliberate layout.
const path=new THREE.Mesh(new THREE.TorusGeometry(4.8,.85,8,48),sand);path.rotation.x=Math.PI/2;path.position.y=.47;scene.add(path);
function blob(x,z,s,c){let m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),mat(c));m.position.set(x,.35+s*.38,z);m.scale.set(s*1.15,s*.7,s);m.castShadow=true;scene.add(m)}
for(let i=0;i<18;i++){let a=i/18*Math.PI*2;blob(Math.cos(a)*9.4,Math.sin(a)*9.4,.7+Math.random()*.35,i%3?'#b8f2a5':'#ffb3da')}
function tree(x,z,h,color){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,h*.45,7),mat('#b57b50'));trunk.position.set(x,h*.22,z);trunk.castShadow=true;scene.add(trunk);let crown=new THREE.Mesh(new THREE.SphereGeometry(h*.38,10,9),mat(color));crown.position.set(x,h*.62,z);crown.scale.set(1,.95,1);crown.castShadow=true;scene.add(crown);let second=new THREE.Mesh(new THREE.SphereGeometry(h*.26,9,8),mat(color));second.position.set(x+.32,h*.78,z+.1);scene.add(second)}
tree(-7,-5,4,'#ff9fd0');tree(7,-4,4.5,'#91e9a2');tree(-7,5,3.7,'#ffd37d');tree(7,5,4,'#8be2ff');
function candy(x,z,c){const base=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1.6,8),mat('#fff9e8'));base.position.set(x,1.2,z);base.rotation.z=.2;scene.add(base);for(let y of [.65,1.05,1.45,1.85]){let b=new THREE.Mesh(new THREE.SphereGeometry(.27,12,9),mat(c));b.position.set(x+Math.sin(y)*.25,y,z);scene.add(b)}}
candy(-4,1,'#ff75b8');candy(4,1,'#67caff');
const floating=new THREE.Group();scene.add(floating);
const orb=new THREE.Mesh(new THREE.SphereGeometry(.45,16,12),mat('#ffe67b'));orb.position.set(0,2.3,0);orb.castShadow=true;floating.add(orb);
const body=new THREE.Mesh(new THREE.SphereGeometry(.62,16,12),mat('#fff4e5'));body.scale.set(.85,1.15,.8);body.position.y=1.1;body.castShadow=true;floating.add(body);
const ears=new THREE.Mesh(new THREE.ConeGeometry(.23,.55,8),mat('#ff9cc7'));ears.position.set(-.32,1.77,0);ears.rotation.z=.25;floating.add(ears);const ear2=ears.clone();ear2.position.x=.32;ear2.rotation.z=-.25;floating.add(ear2);
for(let x of [-.18,.18]){let eye=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),mat('#33415c'));eye.position.set(x,1.2,.49);floating.add(eye)}
const platform=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.3,.18,24),mat('#fff'));platform.position.y=.45;scene.add(platform);
return {update(t){floating.position.y=.12+Math.sin(t*2)*.12;floating.rotation.y=Math.sin(t*.5)*.35;platform.position.y=.45+Math.sin(t*2)*.04;orb.position.y=2.3+Math.sin(t*1.5)*.15}}
}