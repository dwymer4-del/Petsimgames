import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';
import { createWorld } from './world.js';
const host=document.querySelector('#world');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#9be8ff');scene.fog=new THREE.Fog('#9be8ff',35,90);
const camera=new THREE.PerspectiveCamera(43,host.clientWidth/host.clientHeight,.1,150);camera.position.set(0,12,22);
const world=createWorld(scene);
const ambient=new THREE.HemisphereLight('#e8faff','#5b9b76',2.1);scene.add(ambient);
const sun=new THREE.DirectionalLight('#fff3d4',3);sun.position.set(-9,18,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
let coins=0,taps=0;
const coinLabel=document.querySelector('#coins'),quest=document.querySelector('#quest-count'),progress=document.querySelector('#progress');
function update(){coinLabel.textContent=coins.toLocaleString();quest.textContent=Math.min(taps,25)+'/25';progress.style.width=Math.min(taps/25*100,100)+'%'}
function pop(){taps++;coins+=1;update();const toast=document.querySelector('#toast');toast.textContent='+1';toast.style.opacity='1';toast.style.top='45%';setTimeout(()=>toast.style.opacity='0',220)}
renderer.domElement.addEventListener('pointerdown',e=>{if(e.target===renderer.domElement)pop()});
document.querySelectorAll('.nav-card').forEach(b=>b.addEventListener('click',()=>openPanel(b.dataset.panel)));
const panel=document.querySelector('#panel');function openPanel(key){panel.classList.add('open');document.querySelector('#panel-title').textContent=({pets:'Pets',eggs:'Eggs',shop:'Shop'})[key]||key;document.querySelector('#panel-desc').textContent=({pets:'Your companions will appear here as you hatch them.',eggs:'Eggs and hatch chances will be displayed here.',shop:'Upgrades and boosts will be available here.'})[key]||'Coming soon';document.querySelectorAll('.nav-card').forEach(x=>x.classList.toggle('active',x.dataset.panel===key))}
document.querySelector('#close').onclick=()=>panel.classList.remove('open');document.querySelector('#inventory').onclick=()=>openPanel('pets');document.querySelector('#worlds').onclick=()=>openPanel('worlds');document.querySelector('#settings').onclick=()=>openPanel('settings');
function resize(){camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)}
addEventListener('resize',resize);
const clock=new THREE.Clock();function loop(){const t=clock.getElapsedTime();world.update?.(t);camera.position.x=Math.sin(t*.08)*.35;camera.lookAt(0,2,0);renderer.render(scene,camera);requestAnimationFrame(loop)}loop();