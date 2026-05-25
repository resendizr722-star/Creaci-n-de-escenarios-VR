import * as THREE from 'three';

import { GLTFLoader }
from 'three/addons/loaders/GLTFLoader.js';

import { PointerLockControls }
from 'three/addons/controls/PointerLockControls.js';


// ======================================================
// ESCENA
// ======================================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x202020);


// ======================================================
// CAMARA
// ======================================================

const camera = new THREE.PerspectiveCamera(

    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000

);

// ALTURA PERSONA (MAS ABAJO)

camera.position.set(0, 0.8, 5);


// ======================================================
// RENDERER
// ======================================================

const renderer = new THREE.WebGLRenderer({

    antialias: true

});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    window.devicePixelRatio
);

document
    .getElementById('scene-container')
    .appendChild(renderer.domElement);


// ======================================================
// CONTROLES FPS
// ======================================================

const controls =
    new PointerLockControls(
        camera,
        document.body
    );

// CLICK PARA ACTIVAR

document.addEventListener(

    'click',

    () => {

        controls.lock();

    }

);

scene.add(controls.object);


// ======================================================
// MOVIMIENTO
// ======================================================

const keys = {

    w: false,
    a: false,
    s: false,
    d: false,

    shift: false

};

// VELOCIDAD

let speed = 0.08;


// ======================================================
// TECLADO
// ======================================================

document.addEventListener(

    'keydown',

    (event) => {

        switch(event.key.toLowerCase()){

            case 'w':
                keys.w = true;
                break;

            case 'a':
                keys.a = true;
                break;

            case 's':
                keys.s = true;
                break;

            case 'd':
                keys.d = true;
                break;

        }

        // CORRER

        if(event.shiftKey){

            keys.shift = true;

        }

    }

);


document.addEventListener(

    'keyup',

    (event) => {

        switch(event.key.toLowerCase()){

            case 'w':
                keys.w = false;
                break;

            case 'a':
                keys.a = false;
                break;

            case 's':
                keys.s = false;
                break;

            case 'd':
                keys.d = false;
                break;

        }

        keys.shift = false;

    }

);


// ======================================================
// LUCES
// ======================================================

const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        2
    );

scene.add(ambientLight);


const directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        3
    );

directionalLight.position.set(
    10,
    20,
    10
);

scene.add(directionalLight);


const hemisphereLight =
    new THREE.HemisphereLight(
        0xffffff,
        0x444444,
        2
    );

scene.add(hemisphereLight);


// ======================================================
// SUELO
// ======================================================

const floorGeometry =
    new THREE.PlaneGeometry(
        200,
        200
    );

const floorMaterial =
    new THREE.MeshStandardMaterial({

        color: 0x555555,
        side: THREE.DoubleSide

    });

const floor =
    new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );

floor.rotation.x = -Math.PI / 2;

floor.position.y = -1;

scene.add(floor);


// ======================================================
// MODELO GLB
// ======================================================

const loader = new GLTFLoader();

loader.load(

    './p1.glb',

    (gltf) => {

        const model = gltf.scene;

        // ESCALA

        model.scale.set(
            1,
            1,
            1
        );

        scene.add(model);

        // CENTRAR

        const box =
            new THREE.Box3()
            .setFromObject(model);

        const center =
            box.getCenter(
                new THREE.Vector3()
            );

        model.position.sub(center);

        console.log(
            'Modelo cargado correctamente'
        );

    },

    undefined,

    (error) => {

        console.error(
            'Error cargando modelo:',
            error
        );

    }

);


// ======================================================
// RESPONSIVE
// ======================================================

window.addEventListener(

    'resize',

    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }

);


// ======================================================
// MOVIMIENTO FPS
// ======================================================

function movePlayer(){

    // CORRER

    speed = keys.shift ? 0.15 : 0.08;


    // ADELANTE

    if(keys.w){

        controls.moveForward(speed);

    }


    // ATRAS

    if(keys.s){

        controls.moveForward(-speed);

    }


    // IZQUIERDA

    if(keys.a){

        controls.moveRight(-speed);

    }


    // DERECHA

    if(keys.d){

        controls.moveRight(speed);

    }

}


// ======================================================
// MANTENER ALTURA
// ======================================================

function keepHeight(){

    // ALTURA MAS BAJA

    camera.position.y = 0.8;

}


// ======================================================
// ANIMACION
// ======================================================

function animate(){

    movePlayer();

    keepHeight();

    renderer.render(
        scene,
        camera
    );

}


// LOOP

renderer.setAnimationLoop(animate);