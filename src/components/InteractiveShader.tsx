import React, { useEffect, useRef } from "react";

export const InteractiveShader: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = (canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")) as WebGLRenderingContext;
    } catch (e) {
      console.error("Failed to acquire WebGL context", e);
    }

    if (!gl) {
      // Fallback: draw flowing canvas gradient if WebGL is unavailable
      let fallbackTime = 0;
      let frameId: number;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const render2D = () => {
          fallbackTime += 0.01;
          const { width, height } = canvas;
          ctx.clearRect(0, 0, width, height);

          // Flowing organic green gradient
          const grad = ctx.createRadialGradient(
            width / 2 + Math.sin(fallbackTime) * 100,
            height / 2 + Math.cos(fallbackTime * 0.7) * 100,
            10,
            width / 2,
            height / 2,
            Math.max(width, height)
          );
          grad.addColorStop(0, "#1b4332");
          grad.addColorStop(0.5, "#012d1d");
          grad.addColorStop(1, "#031510");

          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
          frameId = requestAnimationFrame(render2D);
        };
        render2D();
        return () => cancelAnimationFrame(frameId);
      }
      return;
    }

    // Set up WebGL shader sources
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_texCoord;

      void main() {
        vec2 uv = v_texCoord;
        
        // Flowing, organic green fluid movement
        float noise = sin(uv.x * 4.0 + u_time * 0.5) * cos(uv.y * 3.0 - u_time * 0.3);
        noise += sin(uv.y * 5.0 + u_time * 0.8) * cos(uv.x * 2.0 - u_time * 0.4);
        
        // ESU Brand Palette
        vec3 color1 = vec3(0.004, 0.176, 0.114); // Deep Forest Green (#012D1D)
        vec3 color2 = vec3(0.106, 0.263, 0.196); // Darker container pine (#1B4332)
        vec3 color3 = vec3(0.02, 0.08, 0.06);    // Near Black
        
        vec3 finalColor = mix(color1, color2, noise * 0.5 + 0.5);
        finalColor = mix(finalColor, color3, sin(u_time * 0.2) * 0.2 + 0.2);
        
        // Subtle vignette
        float vignette = distance(uv, vec2(0.5));
        finalColor *= 1.0 - vignette * 0.6;
        
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Compile helper
    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error("Shader build mismatch:", gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    // Link shader program
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking failed:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Geometry buffers
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionAttributeLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

    const uTimeLocation = gl.getUniformLocation(program, "u_time");
    const uResolutionLocation = gl.getUniformLocation(program, "u_resolution");

    let animationFrameId: number;

    const resizeCanvas = () => {
      const displayWidth = canvas.clientWidth || 800;
      const displayHeight = canvas.clientHeight || 600;
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        gl!.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
    });
    observer.observe(canvas);
    resizeCanvas();

    const render = (time: number) => {
      gl!.clearColor(0, 0, 0, 1);
      gl!.clear(gl!.COLOR_BUFFER_BIT);

      gl!.uniform1f(uTimeLocation, time * 0.001);
      gl!.uniform2f(uResolutionLocation, canvas.width, canvas.height);

      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    render(0);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      if (positionBuffer) gl!.deleteBuffer(positionBuffer);
      if (program) gl!.deleteProgram(program);
      if (vs) gl!.deleteShader(vs);
      if (fs) gl!.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full -z-10 brightness-[0.45]"
      style={{ display: "block" }}
    />
  );
};
