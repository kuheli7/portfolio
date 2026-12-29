// A painting that moves a little: flowers sway, water ripples, windows glow.
// A soft mask says where: red sways, green is water, grass or a rainy window, blue glows.
// The plain picture stays underneath, so nothing is lost where WebGL is missing.
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D pic,mask;uniform float t,kind,asp;uniform vec3 drop[4];
void main(){
  vec3 m=texture2D(mask,v).rgb;vec2 o=vec2(0.);float l=0.;
  o.x+=m.r*.011*(sin(t*.9+v.x*8.)+.45*sin(t*1.7+v.x*21.+v.y*5.));
  if(kind<.5){
    float w=sin(v.y*170.-t*1.5+4.*sin(v.x*7.+t*.25));
    o.x+=m.g*.0022*w;l+=m.g*.045*w;
    for(int i=0;i<4;i++){
      float a=t-drop[i].z;
      if(a>0.&&a<5.){vec2 d=(v-drop[i].xy)*vec2(asp,3.2);float r=length(d)-a*.1;
        float ring=exp(-pow(abs(r)/.05,2.))*sin(r*120.)*(1.-a/5.);o.y+=m.g*ring*.006;l+=m.g*ring*.16;}
    }
  }else if(kind<1.5){
    o.x+=m.g*.0015*sin(v.x*34.+v.y*60.-t*1.5);l+=m.g*.05*sin(v.x*6.+v.y*5.-t*.55);
  }else{
    float x=v.x*150.,c=floor(x),h=fract(sin(c*91.7)*437.5);
    float y=fract(v.y*2.6-t*(.5+.35*h)+h*7.);
    l+=m.g*.17*step(.62,h)*smoothstep(.86,.98,y)*(1.-smoothstep(.98,1.,y))*pow(1.-abs(fract(x)-.5)*2.,2.);
  }
  l+=m.b*.075*(1.+.7*sin(t*1.3)+.3*sin(t*2.9+1.));
  vec4 c=texture2D(pic,v+o);c.rgb+=l*c.a;gl_FragColor=c;
}`;

const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
// 1 inside the box, fading to 0 over f at its edges; all numbers are parts of the picture, 0 to 1
const box = (x: number, y: number, x0: number, y0: number, x1: number, y1: number, f = .05) => Math.min(ramp(x, x0 - f, x0 + f), ramp(x1 - x, -f, f), ramp(y, y0 - f, y0 + f), ramp(y1 - y, -f, f));
const grow = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => box(x, y, x0, y0, x1, y1, .06) * ramp(y1 - y, 0, y1 - y0); // rooted at the bottom
const hang = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => box(x, y, x0, y0, x1, y1, .04) * ramp(y, y0, y1); // held at the top
export type SceneName = "lake" | "garden" | "library";
type Mask = (x: number, y: number) => number[];
const KINDS: Record<SceneName, [number, Mask]> = {
  lake: [0, (x, y) => [
    grow(x, y, -.1, .6, .36, 1.05) + grow(x, y, .64, .64, 1.1, 1.05) + box(x, y, .8, .08, 1.1, .3) * .45,
    ramp(y, .53, .6) * (1 - box(x, y, .73, .4, 1.1, .56, .02)),
    box(x, y, .86, .38, 1.02, .5, .02) + box(x, y, .19, .55, .26, .76, .02) * .8 + box(x, y, .83, .58, .99, .67, .02) * .7
  ]],
  garden: [1, (x, y) => [
    grow(x, y, -.1, .5, .4, 1.05) + grow(x, y, .63, .6, 1.1, 1.05) + box(x, y, .64, -.1, 1.1, .36) * .5,
    ramp(y, .56, .64),
    box(x, y, .1, .29, .18, .37, .03)
  ]],
  library: [2, (x, y) => [
    grow(x, y, 0, .68, .19, .9) + grow(x, y, .82, .66, 1.05, .9) + hang(x, y, .8, -.1, 1.1, .5) * .7 + hang(x, y, .06, -.1, .21, .45) * .7 + box(x, y, .67, .55, .73, .67, .03) * .8,
    Math.max(0, box(x, y, .15, -.1, .83, .7, .02) - box(x, y, .66, .48, 1.1, 1, .03)),
    box(x, y, 0, .42, .09, .56, .03)
  ]],
};


function maskOf(at: Mask) {
  const width = 192, height = 128;
  const pixels = new Uint8Array(width * height * 4);
  let i = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      for (const value of at((x + .5) / width, (y + .5) / height)) {
        pixels[i++] = 255 * Math.min(1, Math.max(0, value));
      }
      pixels[i++] = 255;
    }
  }
  return { width, height, pixels };
}

// Scene starts this only for a visible wide painting without a film.
// Both the still and canvas use the same intrinsic aspect ratio and CSS crop.
export function living(canvas: HTMLCanvasElement, image: HTMLImageElement, name: SceneName) {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const [kind, mask] = KINDS[name];
  const uniform = (key: string) => gl.getUniformLocation(program, key);
  const time = uniform("t"), drop = uniform("drop");
  const textures = ["pic", "mask"].map((key, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(uniform(key), unit);
    return texture;
  });
  const aspect = image.naturalWidth / image.naturalHeight;
  const { width, height, pixels } = maskOf(mask);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  gl.activeTexture(gl.TEXTURE0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.uniform1f(uniform("kind"), kind);
  gl.uniform1f(uniform("asp"), aspect);

  let raf = 0, last = performance.now(), t = 0, slot = 0, slow = 0;
  const drops = new Float32Array(12).fill(-99);
  const ripple = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(canvas.clientWidth, canvas.clientHeight * aspect);
    const h = w / aspect;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    // Match both percentage offsets of the cover crop when placing a ripple.
    const [ax, ay] = getComputedStyle(canvas).objectPosition.split(" ").map(value => parseFloat(value) / 100);
    drops.set([ax + (x - ax) * canvas.clientWidth / w, ay + (y - ay) * canvas.clientHeight / h, t], slot * 3);
    slot = (slot + 1) % 4;
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    canvas.style.visibility = "hidden";
  };
  const draw = (now: number) => {
    const elapsed = now - last;
    slow = elapsed > 110 ? slow + 1 : 0;
    if (slow >= 30 || gl.isContextLost()) return stop();
    raf = requestAnimationFrame(draw);
    if (elapsed < 30) return;
    t += Math.min(.1, elapsed / 1000);
    last = now;
    gl.uniform1f(time, t);
    gl.uniform3fv(drop, drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.visibility = "visible";
  };
  raf = requestAnimationFrame(draw);
  canvas.addEventListener("webglcontextlost", stop);
  if (name === "lake") canvas.addEventListener("pointerdown", ripple);

  return () => {
    stop();
    canvas.removeEventListener("webglcontextlost", stop);
    canvas.removeEventListener("pointerdown", ripple);
    textures.forEach(texture => gl.deleteTexture(texture));
    gl.deleteBuffer(buffer);
    gl.useProgram(null);
    gl.deleteProgram(program);
  };
}
