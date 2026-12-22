const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
  precision highp float;
  uniform vec2 r; uniform float t; uniform vec2 m; uniform float s;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
  void main(){
    vec2 uv=gl_FragCoord.xy/r;
    vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
    float T=t*.05;
    p+=m*.06;
    vec2 q=vec2(fbm(p*1.3+vec2(0.,T)),fbm(p*1.3+vec2(5.2,1.3)-T));
    vec2 w=vec2(fbm(p*1.1+2.4*q+vec2(1.7,9.2)+T*1.4),fbm(p*1.1+2.4*q+vec2(8.3,2.8)-T*.8));
    float f=fbm(p*.9+2.6*w);
    float folds=sin((p.x*1.6-p.y*2.2+f*7.5)*1.4+T*3.);
    float sheen=pow(.5+.5*folds,7.);
    float body=smoothstep(.15,.95,f);
    vec3 wine=vec3(.11,.012,.02);
    vec3 maroon=vec3(.36,.03,.05);
    vec3 red=vec3(.80,.07,.10);
    vec3 hi=vec3(1.,.45,.40);
    vec3 col=mix(wine,maroon,body);
    col=mix(col,red,smoothstep(.42,.9,f)*.85);
    col+=hi*sheen*.32*(.35+body);
    col*=1.-.6*pow(length((uv-.5)*vec2(1.,1.2)),1.6);
    col*=1.-s*.55;
    gl_FragColor=vec4(col,1.);
  }`;

/** Animated silk background for the hero. Returns a cleanup function. */
export function initSilk(canvas: HTMLCanvasElement, reduceMotion: boolean) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return () => {};

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return () => {};
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uR = gl.getUniformLocation(prog, "r");
  const uT = gl.getUniformLocation(prog, "t");
  const uM = gl.getUniformLocation(prog, "m");
  const uS = gl.getUniformLocation(prog, "s");

  const controller = new AbortController();
  const { signal } = controller;

  // The silk is soft; rendering below native resolution keeps it smooth on mobile GPUs.
  const scale = Math.min(window.devicePixelRatio, 1.5) * (window.innerWidth < 900 ? 0.5 : 0.65);
  const resize = () => {
    canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uR, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener("resize", resize, { signal });

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    },
    { signal }
  );

  let visible = true;
  let scrollDim = 0;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);
  window.addEventListener("scroll", () => (scrollDim = Math.min(1, window.scrollY / window.innerHeight)), {
    passive: true,
    signal,
  });

  const start = performance.now();
  const speed = reduceMotion ? 0 : 1;
  let frame = 0;
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    if (!visible) return;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    gl.uniform1f(uT, 8 + ((now - start) / 1000) * speed);
    gl.uniform2f(uM, mouse.x, mouse.y);
    gl.uniform1f(uS, scrollDim);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  frame = requestAnimationFrame(draw);
  const ready = requestAnimationFrame(() => canvas.classList.add("is-ready"));

  return () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(ready);
    controller.abort();
    io.disconnect();
    canvas.classList.remove("is-ready");
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}
