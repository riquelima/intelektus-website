import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

export interface ParticleSphereProps {
  /** Número total de partículas na esfera (padrão Drael: 6000) */
  particlesCount?: number;
  /** Escala visual de cada partícula individual (1-10, padrão Drael: 3) */
  particleScale?: number;
  /** Velocidade angular de rotação contínua (1-50, padrão Drael: 9) */
  speed?: number;
  /** Suavização / inércia ao arrastar e soltar (1-10, padrão Drael: 7) */
  smoothing?: number;
  /** Escala geral do raio da esfera (1-20, padrão Drael: 10) */
  scale?: number;
  /** Sentido da rotação ('clockwise' | 'anticlockwise') */
  rotationDirection?: 'clockwise' | 'anticlockwise';
  /** Habilita arrastar com o mouse ou toque para girar */
  drag?: boolean;
  /** Sensibilidade do arrasto manual (1-10, padrão Drael: 5) */
  dragSpeed?: number;
  /** Pausa a rotação contínua no hover */
  stopOnHover?: boolean;
  /** Mantém a esfera estática (sem rotação automática) */
  still?: boolean;
  /** Habilita repulsão e física de fluido sob o cursor */
  cursorOn?: boolean;
  /** Raio de influência do cursor em pixels (padrão Drael: 70) */
  cursorRadiusUI?: number;
  /** Força de repulsão do cursor (padrão Drael: 9) */
  cursorStrengthUI?: number;
  /** Intensidade do impacto de onda de choque ao clicar (padrão Drael: 5) */
  clickForce?: number;
  /** Cor das partículas (Hex, RGB ou CSS var; padrão Drael: '#ece8e1' / '#ffffff') */
  sphereColor?: string;
  /** Classe CSS para o container externo */
  className?: string;
  /** Estilos inline para o container */
  style?: React.CSSProperties;
}

// ── Funções Matemáticas Auxiliares (Reversas de drael.sh) ──
function lerpRemap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  if (inMax === inMin) return outMin;
  const factor = (value - inMin) / (inMax - inMin);
  return outMin + factor * (outMax - outMin);
}

const KEYSTROKE_BOOST_FACTOR = 0.33;
const MAX_RENDER_PIXELS = 2e6;

function computeRotationSpeed(speedNorm: number): number {
  return lerpRemap(speedNorm, 0.1, 1, 0.01, 0.05);
}

function computeSphereScale(scaleNorm: number): number {
  const clamped = Math.max(0, Math.min(1, scaleNorm));
  return lerpRemap(clamped, 0, 1, 0.25, 1.25);
}

function computeParticleRadius(particleScaleNorm: number): number {
  const clamped = Math.max(0.1, Math.min(1, particleScaleNorm));
  return lerpRemap(clamped, 0.1, 1, 0.01, 0.1);
}

function computeCursorStrength(strengthNorm: number): number {
  const clamped = Math.max(0, Math.min(1, strengthNorm));
  return lerpRemap(clamped, 0, 1, 0, 15);
}

const PHYSICS = {
  RETURN_FORCE: 0.015,
  FRICTION: 0.94,
};

function parseCssColor(colorStr: string): { r: number; g: number; b: number; a: number } {
  if (!colorStr || colorStr.trim() === '') return { r: 1, g: 1, b: 1, a: 1 };
  const raw = colorStr.trim();

  // Tratamento de rgba(...) / rgb(...)
  const rgbaMatch = raw.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i);
  if (rgbaMatch) {
    return {
      r: Math.max(0, Math.min(255, parseFloat(rgbaMatch[1]))) / 255,
      g: Math.max(0, Math.min(255, parseFloat(rgbaMatch[2]))) / 255,
      b: Math.max(0, Math.min(255, parseFloat(rgbaMatch[3]))) / 255,
      a: rgbaMatch[4] !== undefined ? Math.max(0, Math.min(1, parseFloat(rgbaMatch[4]))) : 1,
    };
  }

  // Hex (#ffffff, #fff, #ffff, #ffffffaa)
  const hex = raw.replace(/^#/, '');
  if (hex.length === 8) {
    return {
      r: parseInt(hex.slice(0, 2), 16) / 255,
      g: parseInt(hex.slice(2, 4), 16) / 255,
      b: parseInt(hex.slice(4, 6), 16) / 255,
      a: parseInt(hex.slice(6, 8), 16) / 255,
    };
  }
  if (hex.length === 6) {
    return {
      r: parseInt(hex.slice(0, 2), 16) / 255,
      g: parseInt(hex.slice(2, 4), 16) / 255,
      b: parseInt(hex.slice(4, 6), 16) / 255,
      a: 1,
    };
  }
  if (hex.length === 4) {
    return {
      r: parseInt(hex[0] + hex[0], 16) / 255,
      g: parseInt(hex[1] + hex[1], 16) / 255,
      b: parseInt(hex[2] + hex[2], 16) / 255,
      a: parseInt(hex[3] + hex[3], 16) / 255,
    };
  }
  if (hex.length === 3) {
    return {
      r: parseInt(hex[0] + hex[0], 16) / 255,
      g: parseInt(hex[1] + hex[1], 16) / 255,
      b: parseInt(hex[2] + hex[2], 16) / 255,
      a: 1,
    };
  }

  return { r: 1, g: 1, b: 1, a: 1 };
}

export const ParticleSphere: React.FC<ParticleSphereProps> = ({
  particlesCount = 6000,
  particleScale = 3,
  speed = 9,
  smoothing = 7,
  scale = 10,
  rotationDirection = 'clockwise',
  drag = true,
  dragSpeed = 5,
  stopOnHover = false,
  still = false,
  cursorOn = true,
  cursorRadiusUI = 70,
  cursorStrengthUI = 9,
  clickForce = 5,
  sphereColor = '#ece8e1',
  className = '',
  style,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const keystrokeBoostRef = useRef<number>(0);

  // Escuta digitação no teclado para aceleração cinemática viva da esfera
  useEffect(() => {
    const triggerKeystrokeBoost = () => {
      keystrokeBoostRef.current = 1.0;
    };

    window.addEventListener('drael:keystroke', triggerKeystrokeBoost);
    window.addEventListener('intelektus:keystroke', triggerKeystrokeBoost);
    window.addEventListener('keydown', triggerKeystrokeBoost);

    return () => {
      window.removeEventListener('drael:keystroke', triggerKeystrokeBoost);
      window.removeEventListener('intelektus:keystroke', triggerKeystrokeBoost);
      window.removeEventListener('keydown', triggerKeystrokeBoost);
    };
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Normalização dos Parâmetros
    const speedNorm = speed / 10;
    const smoothingNorm = smoothing / 10;
    const scaleNorm = scale / 10;
    const dragSpeedNorm = dragSpeed / 10;
    const particleScaleNorm = particleScale / 10;
    const cursorStrengthNorm = cursorStrengthUI / 10;

    const baseRotationSpeed = still
      ? 0
      : rotationDirection === 'anticlockwise'
      ? -computeRotationSpeed(speedNorm)
      : computeRotationSpeed(speedNorm);

    const sphereRadius = 1 * computeSphereScale(scaleNorm);
    const particleRadiusFactor = computeParticleRadius(particleScaleNorm);
    const cursorRadius = Math.max(0, Math.min(600, cursorRadiusUI));
    const cursorRadiusSq = cursorRadius * cursorRadius;
    const computedStrength = computeCursorStrength(cursorStrengthNorm);

    // ── Dimensões com Buffer 2.5x para evitar corte de partículas que explodem nas bordas ──
    const clientW = container.clientWidth || container.offsetWidth || 400;
    const clientH = container.clientHeight || container.offsetHeight || 400;
    const renderW = clientW * 2.5;
    const renderH = clientH * 2.5;
    const offsetX = (renderW - clientW) / 2;
    const offsetY = (renderH - clientH) / 2;

    const scene = new THREE.Scene();

    // Câmera com FOV compensado para a área estendida 2.5x
    const fov = 2 * Math.atan(Math.tan(((50 * Math.PI) / 180) / 2) * 2.5) * (180 / Math.PI);
    const camera = new THREE.PerspectiveCamera(fov, renderW / renderH, 0.1, 1000);
    const cameraDist = Math.max(3, sphereRadius + 1);
    camera.position.z = cameraDist;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(renderW, renderH);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_RENDER_PIXELS / Math.max(1, renderW * renderH)))
    );
    renderer.outputColorSpace = 'srgb';

    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.left = `-${offsetX}px`;
    canvas.style.top = `-${offsetY}px`;
    canvas.style.width = `${renderW}px`;
    canvas.style.height = `${renderH}px`;
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'auto';
    container.appendChild(canvas);

    // ── Distribuição Fibonacci (Golden Angle Spiral na Esfera) ──
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.399963 rad
    const basePositions: THREE.Vector3[] = [];
    const displacements: THREE.Vector3[] = [];
    const impulseVelocities: THREE.Vector3[] = [];
    const initialCoords: number[] = [];

    const parsedColor = parseCssColor(sphereColor);
    const colorInstance = new THREE.Color(parsedColor.r, parsedColor.g, parsedColor.b);

    for (let i = 0; i < particlesCount; i++) {
      const y = 1 - (i / (particlesCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const px = x * sphereRadius;
      const py = y * sphereRadius;
      const pz = z * sphereRadius;

      initialCoords.push(px, py, pz);
      basePositions.push(new THREE.Vector3(px, py, pz));
      displacements.push(new THREE.Vector3(0, 0, 0));
      impulseVelocities.push(new THREE.Vector3(0, 0, 0));
    }

    // ── InstancedMesh com Esferas 3D Individuais ──
    const dotRadius = particleRadiusFactor * 0.15;
    const dotGeometry = new THREE.SphereGeometry(dotRadius, 8, 8);
    const dotMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      blending: THREE.AdditiveBlending,
      transparent: parsedColor.a < 1,
      opacity: parsedColor.a,
    });

    const instancedMesh = new THREE.InstancedMesh(dotGeometry, dotMaterial, particlesCount);
    const matrixHelper = new THREE.Matrix4();
    for (let i = 0; i < particlesCount; i++) {
      const idx = i * 3;
      matrixHelper.setPosition(initialCoords[idx], initialCoords[idx + 1], initialCoords[idx + 2]);
      instancedMesh.setMatrixAt(i, matrixHelper);
    }
    instancedMesh.instanceMatrix.needsUpdate = true;

    const colorsArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const idx = i * 3;
      colorsArray[idx] = colorInstance.r;
      colorsArray[idx + 1] = colorInstance.g;
      colorsArray[idx + 2] = colorInstance.b;
    }
    instancedMesh.instanceColor = new THREE.InstancedBufferAttribute(colorsArray, 3);
    instancedMesh.instanceColor.needsUpdate = true;

    const sphereGroup = new THREE.Group();
    sphereGroup.add(instancedMesh);
    scene.add(sphereGroup);

    // ── Variáveis de Estado Cinemático e Físico ──
    const currentRotation = { x: 0, y: 0 };
    const targetRotation = { x: 0, y: 0 };
    const inertiaVelocity = { x: 0, y: 0 };

    let isDragging = false;
    let isHovered = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let lastDragTime = 0;
    let animationFrameId: number | null = null;
    let lastFrameTime = performance.now();

    const cursorCoordsRef = { current: null as { x: number; y: number } | null };

    // Fatores de suavização idênticos a drael.sh
    const smoothFactor = smoothingNorm === 0 ? 1 : lerpRemap(smoothingNorm, 0, 1, 0.4, 0.03);
    const inertiaDecay = lerpRemap(smoothingNorm, 0, 1, 0.7, 0.96);

    // ── Disparo de Impulso / Shockwave ao Clicar ──
    const triggerClickImpulse = (screenX: number, screenY: number, force: number) => {
      if (!cursorOn || !force) return;
      sphereGroup.updateMatrixWorld(true);

      const ndcX = (screenX / renderW) * 2 - 1;
      const ndcY = 1 - (screenY / renderH) * 2;
      const rayPoint = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
      const rayOrigin = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld);
      const rayDir = new THREE.Vector3().subVectors(rayPoint, rayOrigin).normalize();

      const originDist = new THREE.Vector3(0, 0, 0).sub(rayOrigin).length();
      const targetPoint = new THREE.Vector3().copy(rayOrigin).addScaledVector(rayDir, originDist);

      for (let i = 0; i < basePositions.length; i++) {
        const base = basePositions[i];
        const disp = displacements[i];
        const vel = impulseVelocities[i];

        const localPos = new THREE.Vector3().copy(base).add(disp);
        const worldPos = localPos.clone().applyMatrix4(sphereGroup.matrixWorld);

        const proj = worldPos.clone().project(camera);
        const px = (proj.x * 0.5 + 0.5) * renderW;
        const py = (-proj.y * 0.5 + 0.5) * renderH;

        const dx = screenX - px;
        const dy = screenY - py;
        const distSq = dx * dx + dy * dy;

        if (distSq < cursorRadiusSq && distSq > 0) {
          const dist = Math.sqrt(distSq);
          const falloff = ((cursorRadius - dist) / cursorRadius) * force;
          const diff = new THREE.Vector3().subVectors(worldPos, targetPoint);
          if (diff.length() > 0.001) {
            diff.normalize();
            const impulse = diff.multiplyScalar(falloff * 0.5);
            const invMat = new THREE.Matrix4().copy(sphereGroup.matrixWorld).invert();
            impulse.applyMatrix4(invMat);
            vel.add(impulse);
          }
        }
      }
      wakeLoop();
    };

    // ── Loop de Animação Principal ──
    const animate = () => {
      const now = performance.now();
      const deltaMs = now - lastFrameTime;
      lastFrameTime = now;
      const deltaFactor = deltaMs / 16.666666666666668;

      // Decaimento suave do boost de digitação
      keystrokeBoostRef.current *= Math.pow(0.94, deltaMs / 16.67);
      if (keystrokeBoostRef.current < 0.002) keystrokeBoostRef.current = 0;

      // Rotação contínua automática
      if (!isDragging && baseRotationSpeed !== 0 && (!stopOnHover || !isHovered)) {
        targetRotation.x +=
          baseRotationSpeed * (1 + keystrokeBoostRef.current * KEYSTROKE_BOOST_FACTOR) * 0.1 * deltaFactor;
      }

      // Aplicação de inércia pós-arrasto
      if (!isDragging && smoothingNorm > 0) {
        if (Math.abs(inertiaVelocity.x) > 0.01 || Math.abs(inertiaVelocity.y) > 0.01) {
          targetRotation.x += inertiaVelocity.x * deltaFactor;
          targetRotation.y += inertiaVelocity.y * deltaFactor;
          targetRotation.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.y));
          const decay = Math.pow(inertiaDecay, deltaFactor);
          inertiaVelocity.x *= decay;
          inertiaVelocity.y *= decay;
        } else {
          inertiaVelocity.x = 0;
          inertiaVelocity.y = 0;
        }
      }

      // Suavização da rotação da esfera
      const diffX = targetRotation.x - currentRotation.x;
      const diffY = targetRotation.y - currentRotation.y;
      if (Math.abs(diffX) > 0.01 || Math.abs(diffY) > 0.01 || baseRotationSpeed !== 0 || isDragging) {
        const factor = 1 - Math.pow(1 - smoothFactor, deltaFactor);
        currentRotation.x += diffX * factor;
        currentRotation.y += diffY * factor;
        currentRotation.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, currentRotation.y));
      }

      sphereGroup.rotation.y = currentRotation.x;
      sphereGroup.rotation.x = currentRotation.y;
      sphereGroup.updateMatrixWorld(true);

      // Repulsão de cursor e física elástica
      if (cursorOn && basePositions.length > 0) {
        for (let i = 0; i < basePositions.length; i++) {
          const base = basePositions[i];
          const disp = displacements[i];

          if (cursorCoordsRef.current) {
            const cursor = cursorCoordsRef.current;
            const currentPos = new THREE.Vector3().copy(base).add(disp);
            const worldPos = currentPos.clone().applyMatrix4(sphereGroup.matrixWorld);

            const proj = worldPos.clone().project(camera);
            const screenX = (proj.x * 0.5 + 0.5) * renderW;
            const screenY = (-proj.y * 0.5 + 0.5) * renderH;

            const dx = cursor.x - screenX;
            const dy = cursor.y - screenY;
            const distSq = dx * dx + dy * dy;

            if (distSq < cursorRadiusSq && distSq > 0 && worldPos.z > 0) {
              const dist = Math.sqrt(distSq);
              const falloff = (cursorRadius - dist) / cursorRadius;
              const angle = Math.atan2(dy, dx);

              const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).normalize();
              const camUp = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).normalize();

              const forceMagnitude = falloff * computedStrength * speedNorm * deltaFactor;
              const pushX = -Math.cos(angle) * forceMagnitude * 0.01;
              const pushY = Math.sin(angle) * forceMagnitude * 0.01;

              const pushVec = new THREE.Vector3()
                .addScaledVector(camRight, pushX)
                .addScaledVector(camUp, pushY);

              const invWorld = new THREE.Matrix4().copy(sphereGroup.matrixWorld).invert();
              pushVec.applyMatrix4(invWorld);

              disp.add(pushVec);
            }
          }

          // Retorno à posição original e atrito
          const friction = Math.pow(PHYSICS.FRICTION, deltaFactor);
          const returnForce = PHYSICS.RETURN_FORCE * speedNorm * deltaFactor;
          disp.multiplyScalar(friction);
          disp.multiplyScalar(1 - returnForce);
        }
      }

      // Propagação das velocidades de clique/impulso
      if (impulseVelocities.length > 0) {
        for (let i = 0; i < impulseVelocities.length; i++) {
          const vel = impulseVelocities[i];
          displacements[i].addScaledVector(vel, deltaFactor * 0.1);
          const impulseFriction = Math.pow(0.95, deltaFactor);
          vel.multiplyScalar(impulseFriction);
          const returnForce = PHYSICS.RETURN_FORCE * speedNorm * deltaFactor;
          vel.multiplyScalar(1 - returnForce);
        }
      }

      // Atualização dos nós no InstancedMesh
      const tempMat = new THREE.Matrix4();
      const tempVec = new THREE.Vector3();
      for (let i = 0; i < basePositions.length; i++) {
        tempVec.copy(basePositions[i]).add(displacements[i]);
        tempMat.setPosition(tempVec.x, tempVec.y, tempVec.z);
        instancedMesh.setMatrixAt(i, tempMat);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      // Verificação de continuidade do requestAnimationFrame
      const hasInertia = Math.abs(inertiaVelocity.x) > 0.01 || Math.abs(inertiaVelocity.y) > 0.01;
      const hasDiff = Math.abs(diffX) > 0.01 || Math.abs(diffY) > 0.01;
      const hasActiveDisplacement =
        cursorOn &&
        displacements.some(
          (d) => Math.abs(d.x) > 0.01 || Math.abs(d.y) > 0.01 || Math.abs(d.z) > 0.01
        );

      if (isDragging || baseRotationSpeed !== 0 || hasInertia || hasDiff || hasActiveDisplacement) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        animationFrameId = null;
      }
    };

    const wakeLoop = () => {
      if (animationFrameId === null) {
        lastFrameTime = performance.now();
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    wakeLoop();

    // ── Manipulação de Mouse e Gestos (Arrasto com Inércia) ──
    const onMouseDown = (e: MouseEvent) => {
      if (!drag) return;
      isDragging = true;
      inertiaVelocity.x = 0;
      inertiaVelocity.y = 0;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragTime = performance.now();
      wakeLoop();

      const onMouseMove = (moveEvent: MouseEvent) => {
        const now = performance.now();
        const dt = now - lastDragTime;
        const dragFactor = lerpRemap(dragSpeedNorm, 0, 1, 0.001, 0.02);
        const deltaX = moveEvent.clientX - dragStartX;
        const deltaY = moveEvent.clientY - dragStartY;

        targetRotation.x += deltaX * dragFactor;
        targetRotation.y += deltaY * dragFactor;
        targetRotation.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.y));

        if (dt > 0) {
          const frameNorm = 16.666666666666668 / dt;
          inertiaVelocity.x = deltaX * dragFactor * 0.3 * frameNorm;
          inertiaVelocity.y = deltaY * dragFactor * 0.3 * frameNorm;
        }

        dragStartX = moveEvent.clientX;
        dragStartY = moveEvent.clientY;
        lastDragTime = now;
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        isDragging = false;
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    if (drag) {
      canvas.addEventListener('mousedown', onMouseDown);
    }

    // Hover detection
    const onCanvasMouseMove = (e: MouseEvent) => {
      if (stopOnHover) {
        const rect = container.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        isHovered = mx >= 0 && mx <= rect.width && my >= 0 && my <= rect.height;
      }

      if (cursorOn) {
        const rect = container.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        if (mx >= 0 && mx <= rect.width && my >= 0 && my <= rect.height) {
          cursorCoordsRef.current = { x: mx + offsetX, y: my + offsetY };
          wakeLoop();
        } else {
          cursorCoordsRef.current = null;
        }
      }
    };

    const onCanvasMouseLeave = () => {
      isHovered = false;
      cursorCoordsRef.current = null;
    };

    const onCanvasClick = (e: MouseEvent) => {
      if (!cursorOn || !clickForce) return;
      const rect = container.getBoundingClientRect();
      const clickX = e.clientX - rect.left + offsetX;
      const clickY = e.clientY - rect.top + offsetY;
      triggerClickImpulse(clickX, clickY, clickForce);
    };

    // Toque Mobile
    const onTouchStart = (e: TouchEvent) => {
      if (!cursorOn || !clickForce) return;
      const touch = e.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      const tx = touch.clientX - rect.left;
      const ty = touch.clientY - rect.top;
      if (tx >= 0 && tx <= rect.width && ty >= 0 && ty <= rect.height) {
        cursorCoordsRef.current = { x: tx + offsetX, y: ty + offsetY };
        triggerClickImpulse(tx + offsetX, ty + offsetY, clickForce);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      const tx = touch.clientX - rect.left;
      const ty = touch.clientY - rect.top;
      if (tx >= 0 && tx <= rect.width && ty >= 0 && ty <= rect.height) {
        cursorCoordsRef.current = { x: tx + offsetX, y: ty + offsetY };
        wakeLoop();
      } else {
        cursorCoordsRef.current = null;
      }
    };

    const onTouchEnd = () => {
      cursorCoordsRef.current = null;
    };

    canvas.addEventListener('mousemove', onCanvasMouseMove);
    canvas.addEventListener('mouseleave', onCanvasMouseLeave);
    canvas.addEventListener('click', onCanvasClick);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);

    // ── Responsividade Inteligente com ResizeObserver ──
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const cw = container.clientWidth || container.offsetWidth || 400;
      const ch = container.clientHeight || container.offsetHeight || 400;
      const rw = cw * 2.5;
      const rh = ch * 2.5;
      const offX = (rw - cw) / 2;
      const offY = (rh - ch) / 2;

      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();

      const dist = Math.max(3, sphereRadius + 1);
      camera.position.z = dist;

      renderer.setSize(rw, rh);
      canvas.style.left = `-${offX}px`;
      canvas.style.top = `-${offY}px`;
      canvas.style.width = `${rw}px`;
      canvas.style.height = `${rh}px`;

      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    // ── Cleanup Seguro ──
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);

      if (drag) canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mousemove', onCanvasMouseMove);
      canvas.removeEventListener('mouseleave', onCanvasMouseLeave);
      canvas.removeEventListener('click', onCanvasClick);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);

      dotGeometry.dispose();
      dotMaterial.dispose();
      instancedMesh.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [
    particlesCount,
    particleScale,
    speed,
    smoothing,
    scale,
    rotationDirection,
    drag,
    dragSpeed,
    stopOnHover,
    still,
    cursorOn,
    cursorRadiusUI,
    cursorStrengthUI,
    clickForce,
    sphereColor,
  ]);

  return (
    <div
      style={{
        ...style,
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
      }}
      className={`particle-sphere-root ${className}`}
    >
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'visible',
        }}
      />
    </div>
  );
};

export default ParticleSphere;
