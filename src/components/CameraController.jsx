'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { STEM } from '../utils/petalCoordinates';

const DEG = Math.PI / 180;
const MAX_DISTANCE = 30;

/**
 * Scripted cinematography while the flower grows (values tweened by the master timeline),
 * then hands over to mouse/touch orbit + zoom with a slow auto-orbit.
 */
export default function CameraController({ cam, uniforms, free, focus }) {
  const { camera, size } = useThree();
  const controls = useRef(null);
  const target = useRef(new THREE.Vector3(0, 1, 0));
  const curve = useMemo(() => new THREE.CubicBezierCurve3(STEM.P0, STEM.P1, STEM.P2, STEM.P3), []);
  const tmp = useRef(new THREE.Vector3());
  const angle = useRef(new THREE.Quaternion());
  const readingAngles = useMemo(() => focus.map(({ N, T }) => {
    // Match the shader's tangent and normal so the line reads left to right.
    const up = new THREE.Vector3().crossVectors(N, T).normalize();
    const frame = new THREE.Matrix4().makeBasis(T, up, N);
    // Look slightly across the leaf, keeping the rose to the right of the text.
    frame.multiply(new THREE.Matrix4().makeRotationY(0.72));
    return new THREE.Quaternion().setFromRotationMatrix(frame);
  }), [focus]);

  const view = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const v = new URLSearchParams(window.location.search).get('view');
    if (!v) return null;
    const values = v.split(',').map(Number);
    return values.length === 4 && values.every(Number.isFinite) && values[0] > 0 ? values : null;
  }, []);

  useFrame(() => {
    if (free) return;
    if (view) Object.assign(cam, { radius: view[0], az: view[1], el: view[2], ty: view[3], follow: 0 });
    // follow the bud as the stem lifts it; keep the whole sculpture in frame on any aspect
    curve.getPoint(uniforms.uGrow.value, tmp.current);
    tmp.current.y += 0.3 + 0.5 * uniforms.uBudScale.value;
    target.current.set(0, cam.ty, 0).lerp(tmp.current, cam.follow);
    const aspect = size.width / size.height;
    // Match the orbit limit so portrait screens don't jump on handoff.
    const r = Math.min(MAX_DISTANCE, cam.radius / Math.min(1, aspect * 0.95));
    const az = cam.az * DEG;
    const el = cam.el * DEG;
    camera.position.set(
      target.current.x + r * Math.cos(el) * Math.sin(az),
      Math.max(0.25, target.current.y + r * Math.sin(el)),
      target.current.z + r * Math.cos(el) * Math.cos(az)
    );
    camera.lookAt(target.current);

    if (!view && focus.length && cam.close > 0) {
      const t = cam.close;
      const [english, hindi = english] = focus;
      const [start, end = start] = readingAngles;
      const pan = uniforms.uPan.value;
      tmp.current.lerpVectors(english.P, hindi.P, pan);
      angle.current.slerpQuaternions(start, end, pan);
      // Frame the measured words against the shorter screen edge. Zoom
      // logarithmically so the final centimetres don't rush past the viewer.
      const span = THREE.MathUtils.lerp(english.len / 0.6, hindi.len / 0.8, pan) / Math.min(1, aspect);
      const distance = span / (2 * Math.tan(camera.fov * DEG / 2));
      const radius = r * Math.pow(distance / r, t);
      target.current.lerp(tmp.current, 1 - (1 - t) ** 3);
      camera.quaternion.slerp(angle.current, t);
      camera.position.set(0, 0, radius).applyQuaternion(camera.quaternion).add(target.current);
    }
  });

  useEffect(() => {
    if (free && controls.current) {
      controls.current.target.copy(target.current);
      controls.current.update();
    }
  }, [free]);

  return (
    <OrbitControls
      ref={controls}
      enabled={free}
      enableDamping
      dampingFactor={0.06}
      autoRotate={free}
      autoRotateSpeed={0.35}
      minDistance={2.5}
      maxDistance={MAX_DISTANCE}
      maxPolarAngle={Math.PI / 2 - 0.04}
      enablePan={false}
    />
  );
}
