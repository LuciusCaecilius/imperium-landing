
"use client";

import React, { useEffect, useRef, useCallback, useState } from 'react';
import * as THREE from 'three';
import TWEEN from '@tweenjs/tween.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

const MOBILE_BREAKPOINT = 768;

export function GoldBar() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const barRef = useRef<THREE.Group | null>(null);
  const [scale, setScale] = useState(2.2);

  const handleResize = useCallback(() => {
    const currentMount = mountRef.current;
    if (rendererRef.current && cameraRef.current && currentMount) {
      const { clientWidth: w, clientHeight: h } = currentMount;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    }
    // Adjust scale based on window width
    const newScale = window.innerWidth < MOBILE_BREAKPOINT ? 1.8 : 2.2;
    setScale(newScale);
  }, []);
  
  useEffect(() => {
    if (barRef.current) {
        barRef.current.scale.set(scale, scale, scale);
    }
  }, [scale]);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount || rendererRef.current) return;

    // --- Basic setup ---
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 15);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    rendererRef.current = renderer;
    currentMount.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    
    const keyLight = new THREE.DirectionalLight(0xffeeb1, 1.8);
    keyLight.position.set(-15, 15, 15);
    scene.add(keyLight);
    
    const fillLight = new THREE.DirectionalLight(0xb1e1ff, 1.0);
    fillLight.position.set(15, 10, 15);
    scene.add(fillLight);
    
    const rimLight = new THREE.DirectionalLight(0xffffff, 2.5);
    rimLight.position.set(0, -10, -10);
    scene.add(rimLight);

    // --- Gold Bar ---
    const goldBarGroup = new THREE.Group();
    
    // --- Gold Bar Material ---
    const material = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 1.0,
      roughness: 0.3,
      envMapIntensity: 1.0,
    });
    
    // --- Geometry ---
    const barShape = new THREE.Shape();
    const topWidth = 3.8, bottomWidth = 4.0, height = 2.0;
    barShape.moveTo(-bottomWidth / 2, -height / 2);
    barShape.lineTo(bottomWidth / 2, -height / 2);
    barShape.lineTo(topWidth / 2, height / 2);
    barShape.lineTo(-topWidth / 2, height / 2);
    barShape.closePath();

    const extrudeSettings = {
      steps: 1,
      depth: 0.75,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelOffset: -0.04,
      bevelSegments: 8,
    };

    const barGeometry = new THREE.ExtrudeGeometry(barShape, extrudeSettings);
    
    // --- Text ---
    const fontLoader = new FontLoader();
    fontLoader.load('https://threejs.org/examples/fonts/helvetiker_bold.typeface.json', (font) => {
      const textMaterial = new THREE.MeshStandardMaterial({
        color: 0xc0a030, // Slightly darker gold for embossed look
        metalness: 1.0,
        roughness: 0.4
      });

      const createText = (text: string, size: number, depth: number) => {
        const textGeom = new TextGeometry(text, {
          font: font,
          size: size,
          depth: depth,
          curveSegments: 8,
          bevelEnabled: true,
          bevelThickness: 0.01,
          bevelSize: 0.005,
          bevelOffset: 0,
          bevelSegments: 3,
        });
        textGeom.center();
        return textGeom;
      };
      
      const imperiumTextGeom = createText("IMPERIUM", 0.5, 0.05);
      const fineGoldTextGeom = createText("999.9", 0.4, 0.05);

      const createGoldBar = () => {
          const barGroup = new THREE.Group();
          const barMesh = new THREE.Mesh(barGeometry, material);
          barGroup.add(barMesh);

          const imperiumTextMesh = new THREE.Mesh(imperiumTextGeom, textMaterial);
          imperiumTextMesh.position.set(0, 0.4, extrudeSettings.depth / 2 + 0.11);
          imperiumTextMesh.rotation.x = -Math.PI / 2;
          barGroup.add(imperiumTextMesh);

          const fineGoldTextMesh = new THREE.Mesh(fineGoldTextGeom, textMaterial);
          fineGoldTextMesh.position.set(0, -0.5, extrudeSettings.depth / 2 + 0.11);
          fineGoldTextMesh.rotation.x = -Math.PI / 2;
          barGroup.add(fineGoldTextMesh);

          // Rotate the whole bar group to lay flat
          barGroup.rotation.x = Math.PI / 2;
          
          return barGroup;
      }
      
      const singleBar = createGoldBar();
      goldBarGroup.add(singleBar);

    });
    
    const initialScale = window.innerWidth < MOBILE_BREAKPOINT ? 1.8 : 2.2;
    setScale(initialScale);
    goldBarGroup.scale.set(initialScale, initialScale, initialScale);
    goldBarGroup.rotation.set(0.5, 0.5, 0);
    barRef.current = goldBarGroup;
    scene.add(goldBarGroup);

    // --- Animation loop ---
    let frameId: number | null = null;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      TWEEN.update();

      if (barRef.current) {
        // Constant gentle rotation
        barRef.current.rotation.y += delta * 0.1;
        barRef.current.rotation.z += delta * 0.05;
      }
      
      renderer.render(scene, camera);
    };

    animate();

    // --- Event listeners ---
    window.addEventListener('resize', handleResize);

    // --- Cleanup ---
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && currentMount.contains(rendererRef.current.domElement)) {
        currentMount.removeChild(rendererRef.current.domElement);
      }
      
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      scene.clear();
      renderer.dispose();
      rendererRef.current = null;
    };
  }, [handleResize]);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
}
