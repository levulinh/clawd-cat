// The sky: one fragment shader drawn at low resolution, so every dot is a real pixel of the picture.
// Two scenes can be on screen at once; the lower one eats the upper one along a dithered line as you scroll.
const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform float time, line, wind, cheer; uniform vec2 pointer;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+7.1; a*=.5; } return v; }
float bayer2(vec2 a){ a=floor(a); return fract(a.x/2.+a.y*a.y*.75); }
float bayer(vec2 a){ return bayer2(.25*a)*.0625+bayer2(.5*a)*.25+bayer2(a); }
vec3 hex(float r,float g,float b){ return vec3(r,g,b)/255.; }
// steps a 0..1 ramp into n flat bands and dithers between them
float band(float v,float n,float d){ return clamp(floor(v*n+d)/n,0.,1.); }

vec3 paint(float s, vec2 p, float d){
  float w=size.x, h=size.y, y=p.y/h, u=p.x/h;
  vec3 top,bot,sun,far,mid,near,cloud; vec2 at; float r=.12, cover=.5, speed=1.;
  if(s<.5){ top=hex(118.,196.,206.);bot=hex(255.,226.,178.);sun=hex(255.,250.,226.);far=hex(150.,190.,178.);mid=hex(78.,140.,132.);near=hex(33.,88.,88.);cloud=hex(255.,241.,219.);at=vec2(.80,.50);r=.10;cover=.54; }
  else if(s<1.5){ top=hex(92.,176.,226.);bot=hex(208.,240.,236.);sun=hex(255.,238.,150.);far=hex(150.,205.,170.);mid=hex(82.,164.,112.);near=hex(32.,110.,78.);cloud=hex(255.,255.,255.);at=vec2(.62,.84);r=.075;cover=.46;speed=5.; }
  else if(s<2.5){ top=hex(255.,104.,54.);bot=hex(255.,214.,96.);sun=hex(255.,246.,196.);far=hex(214.,72.,40.);mid=hex(146.,36.,34.);near=hex(80.,18.,28.);cloud=hex(255.,158.,84.);at=vec2(.66,.47);r=.30;cover=.56; }
  else if(s<3.5){ top=hex(5.,12.,38.);bot=hex(24.,78.,116.);sun=hex(5.,12.,38.);far=hex(16.,52.,84.);mid=hex(10.,34.,62.);near=hex(6.,20.,42.);cloud=hex(18.,58.,92.);at=vec2(2.,2.);cover=.66; }
  else if(s<4.5){ top=hex(26.,38.,46.);bot=hex(84.,106.,108.);sun=hex(26.,38.,46.);far=hex(66.,86.,90.);mid=hex(44.,60.,66.);near=hex(26.,38.,44.);cloud=hex(46.,60.,66.);at=vec2(2.,2.);cover=.36;speed=3.; }
  else { top=hex(12.,28.,64.);bot=hex(92.,146.,182.);sun=hex(255.,248.,220.);far=hex(150.,186.,206.);mid=hex(98.,142.,172.);near=hex(58.,98.,134.);cloud=hex(48.,86.,126.);at=vec2(.86,.70);r=.085;cover=.62; }

  vec3 c=mix(top,bot,band(pow(clamp(1.15-y,0.,1.),1.25),9.,d));

  // stars
  if(s>2.5&&(s<3.5||s>4.5)){ float n=hash(p+3.); if(n>.9965&&y>.42){ float tw=.5+.5*sin(time*(1.+3.*hash(p))+n*900.); c=mix(c,vec3(1.,.97,.86),step(.35,tw)); } }

  // sun or moon, with a dithered halo
  vec2 q=vec2(u-at.x*w/h,y-at.y)-(pointer-.5)*vec2(.03,-.02);
  float dist=length(q);
  c=mix(c,sun,.75*band(smoothstep(r*3.4,r*.8,dist)*.62,5.,d));
  if(dist<r){ c=sun; if(s>4.5&&length(q+vec2(.038,-.018))<r*.92) c=mix(top,bot,.2); }

  // clouds
  float cl=fbm(vec2(u*2.1+time*.012*speed*(1.+wind)+s*9.,y*5.6-s*3.));
  float edge=smoothstep(cover,cover+.2,cl+.08*y)*smoothstep(.34,.6,y);
  c=mix(c,cloud,band(edge,3.,d));

  // rockets: rays that open, hang and fall
  if(s>2.5&&s<3.5){ for(int i=0;i<6;i++){ float fi=float(i);
    float t=time*(.36+.05*cheer)+fi*.37, k=floor(t), a=fract(t);
    vec2 o=vec2((.12+.76*hash(vec2(k,fi)))*w/h,.5*step(h,w)+.42*step(w,h)+(.12+.26*step(h,w))*hash(vec2(fi+4.,k)));
    float R=(.10+.13*hash(vec2(k+2.,fi)))*(1.+.35*cheer);
    vec2 v=vec2(u,y)-o; v.y+=.10*a*a;
    float L=length(v), ang=atan(v.y,v.x)/6.28318*26.;
    float ray=step(abs(fract(ang)-.5),.5*clamp(.010/max(L,.004),.10,.9));
    float grow=R*(1.-pow(1.-min(a*1.9,1.),3.));
    float tail=step(L,grow)*step(grow-.075*(1.-a),L);
    float pick=hash(vec2(k,fi+9.));
    vec3 f=pick<.33?hex(255.,176.,84.):pick<.66?hex(255.,104.,96.):hex(150.,232.,214.);
    float live=step(d,1.25-a*1.25);
    c=mix(c,mix(vec3(1.,.98,.88),f,smoothstep(0.,.4,a)),ray*tail*live);
    c+=f*.20*band(smoothstep(R*2.2,0.,L)*(1.-a),4.,d)*step(.05,a);
  } }

  // three ridges, further ones slower
  float mx=(pointer.x-.5);
  float r1=.33+.17*fbm(vec2(u*1.5+mx*.02+s*3.7,1.)); r1=floor(r1*h)/h;
  float r2=.23+.17*fbm(vec2(u*2.2+mx*.05+s*5.1,5.)); r2=floor(r2*h)/h;
  float r3=.15+.13*fbm(vec2(u*3.1+mx*.10+s*2.3,9.)); r3=floor(r3*h)/h;
  float haze=band(.75-y*1.2,4.,d)*.35;
  if(y<r1) c=mix(far,bot,band((r1-y)*4.,4.,d)*.45);
  if(y<r2) c=mix(mid,far,haze+band((r2-y)*3.,3.,d)*.25);
  if(y<r3){ c=mix(near,mid,band((r3-y)*3.,3.,d)*.35);
    // windows that light up when it gets dark
    vec2 g=floor(p/vec2(5.,6.)); if(s>1.5&&s<5.6&&hash(g+s)>.975&&r3-y>.03&&mod(p.x,5.)<2.&&mod(p.y,6.)<2.) c=hex(255.,206.,110.); }

  // weather in front
  if(s>3.5&&s<4.5){ for(int i=0;i<3;i++){ float fi=float(i); vec2 z=vec2(p.x+p.y*.22+fi*37.,p.y+time*(150.+60.*fi));
    vec2 g=floor(z/vec2(5.+2.*fi,22.)); if(hash(g+fi*5.)>.80&&mod(z.x,5.+2.*fi)<1.&&mod(z.y,22.)<6.+fi*2.) c=mix(c,hex(176.,206.,212.),.34+.12*fi); }
    float fl=step(.988,hash(vec2(floor(time*3.),2.))); c=mix(c,hex(222.,236.,232.),fl*.55*step(.4,y)); }
  if(s>4.5){ for(int i=0;i<4;i++){ float fi=float(i); float cell=15.+7.*fi; vec2 z=vec2(p.x+sin(time*.6+p.y*.03+fi)*5.,p.y+time*(7.+5.*fi));
    vec2 g=floor(z/cell); vec2 o=vec2(hash(g+fi),hash(g+fi+7.))*(cell-3.); vec2 k=mod(z,cell)-o; float big=fi>1.5?2.:1.; if(k.x>=0.&&k.y>=0.&&k.x<big&&k.y<big&&hash(g+2.)>.35) c=vec3(.96,.98,1.); } }
  if(s>.5&&s<1.5){ for(int i=0;i<2;i++){ float fi=float(i); vec2 z=vec2(p.x-time*(38.+22.*fi)*(1.+wind),p.y+sin(time*1.4+p.x*.05+fi*2.)*6.+time*4.);
    vec2 g=floor(z/vec2(64.,46.)); vec2 o=vec2(hash(g+fi),hash(g+fi+3.))*vec2(56.,40.); vec2 k=mod(z,vec2(64.,46.))-o; if(k.x>=0.&&k.y>=0.&&k.x<3.&&k.y<2.&&hash(g+8.)>.45&&y>.2) c=k.x<1.?hex(240.,116.,92.):hex(255.,176.,150.); } }
  return c;
}
void main(){
  vec2 p=floor(gl_FragCoord.xy); float d=bayer(p);
  // the seam between two scenes dissolves over a band of dots
  float seam=(size.y-line-p.y)/size.y;
  float cut=seam*9.+(noise(vec2(p.x*.05,time*.25))-.5)*1.6;
  if(cut+d-.5>0.) gl_FragColor=vec4(paint(LOWER,p,d),1.); else gl_FragColor=vec4(paint(UPPER,p,d),1.);
}`

const UNIFORMS = ['size', 'time', 'line', 'wind', 'cheer', 'pointer']
const LAST = 5

// One small program per pair of neighbouring skies: a single program for all six takes seconds to build.
export function createSky(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false })
  if (!gl) return null
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const programs = new Map()
  const shader = (type, source) => { const made = gl.createShader(type); gl.shaderSource(made, source); gl.compileShader(made); return made }

  function start(upper) {
    if (programs.has(upper)) return programs.get(upper)
    const program = gl.createProgram()
    const head = `#define UPPER ${upper}.\n#define LOWER ${Math.min(upper + 1, LAST)}.\n`
    gl.attachShader(program, shader(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }'))
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, head + FRAGMENT))
    gl.bindAttribLocation(program, 0, 'a')
    gl.linkProgram(program)
    const entry = { program, at: null }
    programs.set(upper, entry)
    return entry
  }
  function finish(entry) {
    if (entry.at) return entry
    if (!gl.getProgramParameter(entry.program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(entry.program))
    entry.at = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(entry.program, name)]))
    return entry
  }
  const isBuilt = (entry) => entry.at || !parallel || gl.getProgramParameter(entry.program, parallel.COMPLETION_STATUS_KHR)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  let fence = null, isShown = false, shown = null
  return {
    resize(width, height) { canvas.width = width; canvas.height = height; gl.viewport(0, 0, width, height) },
    /** Draws a frame; returns true once the first frame has really reached the screen. */
    draw({ time, line, wind, cheer, pointer, upper }) {
      const wanted = start(upper)
      if (!isBuilt(wanted)) return isShown
      const { program, at } = finish(wanted)
      if (shown !== program) { gl.useProgram(program); shown = program }
      gl.uniform2f(at.size, canvas.width, canvas.height)
      gl.uniform1f(at.time, time); gl.uniform1f(at.line, line); gl.uniform1f(at.wind, wind); gl.uniform1f(at.cheer, cheer)
      gl.uniform2f(at.pointer, pointer.x, pointer.y)
      if (!isShown && fence) { if (gl.getSyncParameter(fence, gl.SYNC_STATUS) === gl.SIGNALED) isShown = true; return isShown }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!isShown) { fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush() } else for (let i = 0; i <= LAST; i += 1) if (!programs.has(i)) { start(i); break }
      return isShown
    },
  }
}
