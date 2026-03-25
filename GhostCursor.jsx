import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./GhostCursor.css";

export default function GhostCursor() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        mouse: { value: new THREE.Vector2(0.5, 0.5) }
      },
      vertexShader: `
        void main() {
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec2 mouse;

        void main() {
          vec2 uv = gl_FragCoord.xy / vec2(${window.innerWidth.toFixed(
            1
          )}, ${window.innerHeight.toFixed(1)});

          float dist = distance(uv, mouse);
          float glow = 0.02 / dist;

          vec3 color = vec3(0.6, 0.3, 1.0) * glow;

          gl_FragColor = vec4(color, 1.0);
        }
      `
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const mouse = new THREE.Vector2(0.5, 0.5);

    const onMouseMove = (e) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = 1 - e.clientY / window.innerHeight;
      material.uniforms.mouse.value = mouse;
    };

    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      material.uniforms.time.value += 0.01;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="ghost-cursor" />;
}
