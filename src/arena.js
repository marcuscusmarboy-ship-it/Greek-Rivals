import * as THREE from "three";
const standard=(color,roughness=.72,metalness=.08)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
export function buildArena(scene){
 scene.background=new THREE.Color(0x9aafc4);scene.fog=new THREE.Fog(0x9aafc4,48,105);
 scene.add(new THREE.HemisphereLight(0xe7f0ff,0x574631,2.1));
 const sun=new THREE.DirectionalLight(0xffe3b7,3.2);sun.position.set(-18,28,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-42;sun.shadow.camera.right=42;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;scene.add(sun);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(36,96),standard(0xb7a98e));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const platform=new THREE.Mesh(new THREE.CylinderGeometry(9.2,9.5,.65,64),standard(0x8f806b,.5,.25));platform.position.y=.08;platform.receiveShadow=true;platform.castShadow=true;scene.add(platform);
 const inner=new THREE.Mesh(new THREE.CircleGeometry(8.5,64),standard(0x466e83,.4,.3));inner.rotation.x=-Math.PI/2;inner.position.y=.42;scene.add(inner);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(8.7,.14,10,96),new THREE.MeshBasicMaterial({color:0xf1ce83}));ring.rotation.x=Math.PI/2;ring.position.y=.5;scene.add(ring);
 const tileMat=standard(0xc9b99c),dark=standard(0x847967),gold=standard(0xd4b36d,.38,.5);
 for(let i=0;i<4;i++){const a=i*Math.PI/2;const path=new THREE.Mesh(new THREE.BoxGeometry(5,.14,15),tileMat);path.position.set(Math.sin(a)*15,.06,Math.cos(a)*15);path.rotation.y=-a;path.receiveShadow=true;scene.add(path)}
 for(let i=0;i<20;i++){const a=i*Math.PI/10,r=29;const x=Math.cos(a)*r,z=Math.sin(a)*r;const base=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.35,.7,10),dark);base.position.set(x,.35,z);base.castShadow=true;scene.add(base);const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.55,.72,5.8,10),tileMat);shaft.position.set(x,3.55,z);shaft.castShadow=true;scene.add(shaft);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.48,10),gold);cap.position.set(x,6.65,z);scene.add(cap)}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;const x=Math.cos(a)*14,z=Math.sin(a)*14;const plinth=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.5,2.4),dark);plinth.position.set(x,.75,z);plinth.rotation.y=-a;plinth.castShadow=true;scene.add(plinth);const statue=new THREE.Mesh(new THREE.CapsuleGeometry(.36,1.25,4,8),standard(i%2?0xa79a85:0x918575));statue.position.set(x,2.05,z);statue.castShadow=true;scene.add(statue)}
 const grid=new THREE.GridHelper(72,36,0x85775f,0xa99a80);grid.position.y=.025;scene.add(grid);
 return {ring};
}
