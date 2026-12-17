import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { useVideoConfig } from "remotion";

export function Gradient({ t, light = false }) {
  const ref = useRef(null),
    scene = useRef(null),
    { width, height } = useVideoConfig();
  useLayoutEffect(() => {
    const renderer = new THREE.WebGLRenderer({
      canvas: ref.current,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height, false);
    const world = new THREE.Scene(),
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, light: { value: light } },
      vertexShader:
        "varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `varying vec2 coord;
    uniform float time;
    uniform bool light;
    void main(){
      float h=1.-coord.y;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      float mid=.53-.13*time;
      vec3 col=h<mid ? mix(vec3(18.,59.,170.),vec3(46.,92.,255.),h/mid)
       : mix(vec3(46.,92.,255.),vec3(220.,233.,255.),(h-mid)/(1.-mid));
      if(light)col=mix(vec3(238.,243.,255.),vec3(220.,233.,255.),h);
      gl_FragColor=vec4((col+grain*5.)/255.,1.);
    }`,
    });
    world.add(new THREE.Mesh(geometry, mat));
    scene.current = (v) => {
      mat.uniforms.time.value = v;
      renderer.render(world, camera);
      if (
        renderer.info.render.calls !== 1 ||
        renderer.getContext().isContextLost()
      )
        throw Error("WebGL draw failed");
    };
    return () => {
      geometry.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [width, height, light]);
  useLayoutEffect(() => scene.current(t), [t, light]);
  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
