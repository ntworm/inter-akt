import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,f as v,g as y,h as b,i as x,j as S,k as C,l as w,m as T,n as E,o as D,p as O,r as ee,s as k,t as te,u as ne,v as re,w as ie,x as ae,y as oe}from"./index-DxiJfwwA.js";import{C as A,PackedSplats as j,Readback as se,S as ce,SparkRenderer as le,SplatFileType as ue,SplatGenerator as de,SplatMesh as fe,_ as pe,a as me,b as he,c as ge,d as _e,dyno as M,f as ve,g as ye,h as be,i as xe,l as Se,m as Ce,n as we,o as Te,p as Ee,r as De,s as Oe,t as ke,u as Ae,v as je,w as N,x as Me,y as Ne}from"./spark.module-Dc8otgWx.js";var Pe=1.25,Fe=class{limit=null;trees=new WeakMap;set(e){this.limit=e!==null&&Number.isFinite(e)&&e>0?Math.round(e):null}get(){return this.limit}ready(e,t){if(!e)return!1;let n=this.trees.get(e);return n===void 0?(this.trees.set(e,!1),e.createLodSplats().then(()=>{this.trees.set(e,!0),t()},()=>{}),!1):n}apply(e,t,n,r,i){let a=this.limit,o=a!==null&&r>a*Pe&&this.allReady(t,i);if(e.enableLod===o&&(!o||e.lodSplatCount===a))return!1;e.enableLod=o,e.enableDriveLod=o,o&&(e.lodSplatCount=a);for(let e of t)e.enableLod=o,e.updateVersion();for(let e of n)e.enableLod=o;return!0}allReady(e,t){let n=!0;for(let r of e)this.ready(r.packedSplats,t)||(n=!1);return n}},Ie=10;function Le(e){let t=e.getContext();if(t.isContextLost())return!0;let n=t.getExtension(`KHR_parallel_shader_compile`);return!n||(e.info.programs??[]).every(e=>t.getProgramParameter(e.program,n.COMPLETION_STATUS_KHR)!==!1)}function Re(e){return new Promise(t=>{let n=()=>{Le(e)?t():setTimeout(n,Ie)};n()})}async function ze(e,t,n,r,i){let a=new Ne,o=new Ce(2,2);try{n.updateMatrixWorld(),r.updateMatrixWorld();let s=e.getDrawingBufferSize(new ce),c=n=>{if(!(n instanceof de)||(n.frameUpdate?.({renderer:e,object:n,time:0,deltaTime:0,viewToWorld:r.matrixWorld,camera:r,renderSize:s,globalEdits:[]}),!n.generator&&!n.covGenerator))return;let{material:i}=t.current.prepareProgramMaterial(n.generator,n.covGenerator),c=new _e(o,i);c.frustumCulled=!1,a.add(c)};if(i?i.forEach(c):n.traverseVisible(c),a.children.length>0&&(e.compile(a,r),await Re(e)),e.getContext().isContextLost())return;for(let t of e.info.programs??[])t.getUniforms()}catch{}finally{o.dispose()}}var{abs:Be,add:P,clamp:Ve,combine:He,combineGsplat:Ue,cos:We,distance:Ge,div:Ke,dot:qe,dynoBlock:Je,dynoConst:F,dynoFloat:I,dynoVec3:Ye,equal:Xe,length:Ze,lessThan:Qe,lessThanEqual:$e,max:et,min:tt,mix:nt,mul:L,neg:rt,select:it,sin:at,smoothstep:ot,split:st,splitGsplat:ct,sub:R,Gsplat:lt}=M;function ut(){return{boundsMin:Ye(new A),invExtent:Ye(new A),visible:I(1),revealAxis:Ye(new A(0,1,0)),revealWeight:I(0),revealEdge:I(2),revealSoftness:I(.1),revealHalfSpan:I(.5),colorRgb:Ye(new A(1,0,0)),colorWeight:I(0),colorPosition:Ye(new A),colorFalloff:I(1),waveAmplitude:I(0),waveK:I(2*Math.PI),wavePhase:I(0),assetRadius:I(1),pivot:Ye(new A),pulseAmount:I(0),pulseRadius:I(.5),pulsePhase:I(0),pulseWeight:I(0),noiseAmount:I(0),noiseFrequency:I(1),noisePhase:I(0),noiseWeight:I(0)}}function dt(){return{fieldCentre:Ye(new A),fieldRadius:I(1),fieldStrength:I(0),fieldShape:I(0),fieldWorldRadius:I(1),fieldBudget:I(.5)}}function ft(){let e=ut(),t=dt(),n=F(`float`,0),r=F(`float`,1),i=F(`float`,2),a=F(`float`,3),o=F(`float`,.5),s=F(`float`,1e-6),c=F(`vec3`,new A(.5,.5,.5)),l=F(`vec3`,new A(0,0,0)),u=F(`vec3`,new A(1,1,1)),d=F(`vec3`,new A(0,1,0)),f=F(`float`,1.31),p=F(`float`,.7),m=F(`float`,1.1),h=F(`float`,.5),g=F(`float`,1.17),_=F(`float`,.9),v=F(`float`,1.43),y=F(`float`,.8);return{modifier:Je({gsplat:lt},{gsplat:lt},({gsplat:t})=>{if(!t)throw Error(`probe modifier: missing gsplat input`);let a=ct(t).outputs,l=a.center,u=L(R(l,e.boundsMin),e.invExtent),d=Ke(P(qe(R(u,c),e.revealAxis),e.revealHalfSpan),L(i,e.revealHalfSpan)),b=R(r,ot(R(e.revealEdge,e.revealSoftness),e.revealEdge,d)),x=P(r,L(R(b,r),e.revealWeight)),S=L(L(a.opacity,x),e.visible),C=L(e.colorWeight,R(r,ot(n,e.colorFalloff,Ge(l,e.colorPosition)))),w=nt(a.rgb,e.colorRgb,C),T=st(u).outputs.x,E=He({vector:l,z:P(st(l).outputs.z,L(e.waveAmplitude,at(P(L(e.waveK,T),e.wavePhase))))}),D=L(e.assetRadius,o),O=R(l,e.pivot),ee=Ze(O),k=Ve(L(L(at(R(L(ee,e.pulseRadius),e.pulsePhase)),e.pulseAmount),L(e.assetRadius,e.pulseWeight)),rt(D),D),te=L(Ke(O,P(ee,s)),k),ne=st(l).outputs,re=L(ne.x,e.noiseFrequency),ie=L(ne.y,e.noiseFrequency),ae=L(ne.z,e.noiseFrequency),oe=e.noisePhase,A=L(He({vectorType:`vec3`,x:L(at(P(re,oe)),We(P(L(ie,f),L(oe,p)))),y:L(at(R(ie,L(oe,m))),We(P(L(ae,g),L(oe,h)))),z:L(at(P(ae,L(oe,_))),We(R(L(re,v),L(oe,y))))}),L(e.noiseAmount,L(e.assetRadius,e.noiseWeight))),j=L(A,tt(Ke(D,et(Ze(A),s)),r));return{gsplat:Ue({gsplat:t,center:P(P(E,te),j),rgb:w,opacity:S})}}),worldModifier:Je({gsplat:lt},{gsplat:lt},({gsplat:e})=>{if(!e)throw Error(`field modifier: missing gsplat input`);let o=ct(e).outputs.center,c=R(o,t.fieldCentre),f=st(c).outputs,p=Ze(c),m=it($e(p,s),d,Ke(c,P(p,s))),h=Be(f.y),g=He({vectorType:`vec3`,x:n,y:it(Qe(f.y,n),rt(r),r),z:n}),_=R(Be(c),L(u,t.fieldRadius)),v=st(_).outputs,y=P(P(Ze(et(_,l)),tt(et(v.x,et(v.y,v.z)),n)),t.fieldRadius),b=Ze(c),x=it($e(b,s),d,Ke(c,P(b,s))),S=Xe(t.fieldShape,n),C=Xe(t.fieldShape,r),w=it(S,p,it(C,h,y)),T=it(S,m,it(C,g,x)),E=Qe(w,t.fieldRadius),D=tt(Ke(w,t.fieldRadius),r),O=R(r,L(L(D,D),R(a,L(i,D))));return{gsplat:Ue({gsplat:e,center:it(E,P(o,L(T,Ve(L(L(t.fieldStrength,O),t.fieldWorldRadius),rt(t.fieldBudget),t.fieldBudget))),o)})}}),uniforms:e,fieldUniforms:t,write(n){if(n.length<48)throw RangeError(`Probe block needs 48 floats`);e.boundsMin.value.set(n[0],n[1],n[2]),e.invExtent.value.set(n[4],n[5],n[6]),e.visible.value=n[7],e.revealAxis.value.set(n[8],n[9],n[10]),e.revealWeight.value=n[11],e.revealEdge.value=n[12],e.revealSoftness.value=n[13],e.revealHalfSpan.value=n[14],e.colorRgb.value.set(n[16],n[17],n[18]),e.colorWeight.value=n[19],e.colorPosition.value.set(n[20],n[21],n[22]),e.colorFalloff.value=n[23],e.waveAmplitude.value=n[24],e.waveK.value=n[25],e.wavePhase.value=n[26],e.assetRadius.value=n[3],e.pivot.value.set(n[44],n[45],n[46]),e.pulseAmount.value=n[28],e.pulseRadius.value=n[29],e.pulsePhase.value=n[30],e.pulseWeight.value=n[31],e.noiseAmount.value=n[32],e.noiseFrequency.value=n[33],e.noisePhase.value=n[34],e.noiseWeight.value=n[35],t.fieldCentre.value.set(n[36],n[37],n[38]),t.fieldRadius.value=n[39],t.fieldStrength.value=n[40],t.fieldShape.value=n[41],t.fieldWorldRadius.value=n[42],t.fieldBudget.value=n[42]*.5}}}var pt=.85,mt=.15,ht=.4,gt=.8,_t=1.8;function vt(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);return Number.isFinite(n)?n:0}var{Dyno:yt,dynoFloat:z,dynoInt:bt,dynoSampler2DArray:xt,dynoVec3:St,dynoVec4:B}=M,Ct=8,wt=4,V=15,Tt={lineSlots:bt(Ct),pulseSlots:bt(wt),focusSlots:bt(V),fbmOctaves:bt(4),curlTaps:bt(12),noiseSlots:bt(4),actionSlots:bt(8),objectSlots:bt(12)},Et=`
vec3 zeDustN(vec3 p, float t, int taps) {
  vec3 at = p * 0.7 + vec3(t * 0.05, -t * 0.04, t * 0.03);
  vec3 c = vec3(0.0);
  for (int k = 0; k < taps; k++) {
    int axis = k / 4;
    int pick = k - axis * 4;
    float way = pick < 2 ? 1.0 : -1.0;
    bool second = pick == 1 || pick == 3;
    vec3 along = axis == 0 ? vec3(1.0, 0.0, 0.0) : (axis == 1 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
    // Which potential is read, and the axis of the curl it feeds.
    int field = axis == 0 ? (second ? 2 : 1) : (axis == 1 ? (second ? 2 : 0) : (second ? 1 : 0));
    vec3 shift = field == 0 ? vec3(0.0) : (field == 1 ? vec3(31.4, 7.1, 2.9) : vec3(5.3, 47.2, 19.8));
    float n = zeNoise(at + along * (way * 0.1) + shift) * way;
    if (axis == 0) c += second ? vec3(0.0, -n, 0.0) : vec3(0.0, 0.0, n);
    else if (axis == 1) c += second ? vec3(n, 0.0, 0.0) : vec3(0.0, 0.0, -n);
    else c += second ? vec3(-n, 0.0, 0.0) : vec3(0.0, n, 0.0);
  }
  c /= 0.2;
  return c / (1.0 + length(c));
}
`,Dt=[`Noise`,`Fbm2`].map(e=>`
vec4 ze${e}4(vec3 a, vec3 b, vec3 c, vec3 d, int slots) {
  vec4 n = vec4(0.0);
  for (int k = 0; k < slots; k++) {
    float one = ze${e}(k == 0 ? a : (k == 1 ? b : (k == 2 ? c : d)));
    n = vec4(k == 0 ? one : n.x, k == 1 ? one : n.y, k == 2 ? one : n.z, k == 3 ? one : n.w);
  }
  return n;
}
`).join(``),Ot=`
float zeFbmN(vec3 p, int octaves) {
  float a = 0.5, s = 0.0;
  for (int o = 0; o < octaves; o++) { s += a * zeNoise(p); p = p * 2.03 + vec3(17.1, 9.2, 4.7); a *= 0.5; }
  return s;
}
`,kt=e=>Number.isInteger(e)?`${e}.0`:`${e}`,At=`
vec3 zeMod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 zeMod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 zePermute(vec4 x) { return zeMod289(((x * 34.0) + 10.0) * x); }
vec4 zeTaylor(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float zeNoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = zeMod289(i);
  vec4 p = zePermute(zePermute(zePermute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec3 ns = 0.142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = zeTaylor(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float zeFbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int o = 0; o < 4; o++) { s += a * zeNoise(p); p = p * 2.03 + vec3(17.1, 9.2, 4.7); a *= 0.5; }
  return s;
}
float zeFbm2(vec3 p) { return 0.5 * zeNoise(p) + 0.25 * zeNoise(p * 2.03 + vec3(17.1, 9.2, 4.7)); }
// The flow of the fog, approved as it is. New motion uses zeCurl: plain noise
// has sinks, where the points pile up.
vec3 zeFlow(vec3 p) { return vec3(zeFbm2(p), zeFbm2(p + vec3(31.4, 7.1, 2.9)), zeFbm2(p + vec3(5.3, 47.2, 19.8))); }
// The potential of the curl: three samples of the same noise, one for each
// axis of the field.
vec3 zePotential(vec3 p) {
  return vec3(zeNoise(p), zeNoise(p + vec3(31.4, 7.1, 2.9)), zeNoise(p + vec3(5.3, 47.2, 19.8)));
}
// The curl of the potential: a field without sinks and without sources.
vec3 zeCurl(vec3 p) {
  const float e = 0.1;
  vec3 x0 = zePotential(p - vec3(e, 0.0, 0.0)), x1 = zePotential(p + vec3(e, 0.0, 0.0));
  vec3 y0 = zePotential(p - vec3(0.0, e, 0.0)), y1 = zePotential(p + vec3(0.0, e, 0.0));
  vec3 z0 = zePotential(p - vec3(0.0, 0.0, e)), z1 = zePotential(p + vec3(0.0, 0.0, e));
  return vec3((y1.z - y0.z) - (z1.y - z0.y), (z1.x - z0.x) - (x1.z - x0.z), (x1.y - x0.y) - (y1.x - y0.x)) / (2.0 * e);
}
// A short bent path: the curl gives the direction, the caller gives the
// distance. The length never passes 1, so the dust cannot run away.
vec3 zeDust(vec3 p, float t) {
  vec3 c = zeCurl(p * 0.7 + vec3(t * 0.05, -t * 0.04, t * 0.03));
  return c / (1.0 + length(c));
}
vec3 zeQuatVec(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 zeSplatNormal(vec3 s, vec4 q) {
  float m = min(s.x, min(s.y, s.z));
  vec3 n = s.z == m ? vec3(0.0, 0.0, 1.0) : (s.y == m ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  return zeQuatVec(q, n);
}
float zeHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
// The stutter of the glitch (Gabriel, 03/11): how far a broken piece is on
// its way, by dry steps and never by a smooth curve, like a computer that
// hangs. Each group draws one of five ways (h picks it and varies its
// length and its steps): 0 goes part of the way, falls back, freezes, jumps
// through and settles; 1 goes all the way at once, waits and steps back a
// little; 2 pulls further than it should and shrinks back to its place;
// 3 creeps by frozen steps; 4 goes, flashes home for an instant and goes
// again. t is the seconds since it started (0 or less: home).
float zeStutter(float t, float h) {
  float u = t / (0.6 + 0.9 * fract(h * 7.0));
  if (u <= 0.0) return 0.0;
  float way = floor(h * 5.0);
  if (way < 0.5) {
    if (u < 0.16) return 0.3 + 0.25 * h;
    if (u < 0.52) return 0.12 + 0.1 * h;
    if (u < 0.66) return 1.12;
    if (u < 0.82) return 0.86;
    return 1.0;
  }
  if (way < 1.5) {
    if (u < 0.55) return 1.0;
    if (u < 0.75) return 0.78;
    return 0.9;
  }
  if (way < 2.5) {
    if (u < 0.3) return 1.45;
    if (u < 0.6) return 1.2;
    return 1.0;
  }
  if (way < 3.5) {
    if (u < 0.2) return 0.25;
    if (u < 0.45) return 0.5;
    if (u < 0.7) return 0.75;
    return 1.0;
  }
  if (u < 0.4) return 1.0;
  if (u < 0.5) return 0.0;
  return 1.0;
}
vec3 zeHash3(vec3 p) {
  return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
}
`;function jt(){let e=()=>St(new A);return{time:z(0),center:e(),up:St(new A(0,1,0)),lineZones:e(),lineWidth:z(.15),lineDissolve:z(1),lineRipple:z(.3),lineChaos:z(.35),lineGrain:z(.4),lineScatter:z(.1),lineColor:e(),lineA:Array.from({length:Ct},()=>B(new N)),lineB:Array.from({length:Ct},()=>B(new N)),expandZones:e(),expandProgress:z(1),expandReach:z(5),expandWidth:z(.2),expandGrain:z(.4),expandScatter:z(.1),expandColor:e(),expandRipple:z(.2),expandDissolve:z(1),lightZones:e(),lightCenter:e(),lightRadius:z(1.2),lightIntensity:z(5),lightAmbient:z(.45),lightColorA:e(),lightAmbientColor:e(),lightFill:z(0),lightPointOn:z(1),lightRingOn:z(0),lightPulses:Array.from({length:wt},()=>B(new N)),lightPulseGain:B(new N),lightBeam:z(0),lightBeamSoft:z(.35),lightDirection:St(new A(0,0,1)),focusA:Array.from({length:V},()=>B(new N)),focusB:Array.from({length:V},()=>B(new N)),focusC:Array.from({length:V},()=>B(new N)),focusD:Array.from({length:V},()=>B(new N(.25,0,0,0))),focusCount:z(0),eye:St(new A),stageAmbient:z(1),nearEye:e(),nearReach:z(0),voidZones:e(),voidCenter:e(),voidStrength:z(0),voidRadius:z(.8),voidSpin:z(.6),voidDarkness:z(.6),voidRim:e(),glitchZones:e(),glitchAmount:z(.5),glitchBlock:z(.6),glitchJump:z(1),glitchStep:z(0),glitchAge:z(0),glitchRest:z(0),glitchBurst:z(0),glitchMode:z(0),glitchFlicker:z(0),glitchChaos:z(0),glitchObjCount:z(0),glitchObjMin:Array.from({length:12},()=>B(new N)),glitchObjMax:Array.from({length:12},()=>B(new N)),touchKind:z(0),touchPoint:e(),touchUnit:z(1),touchFront:z(0),touchGain:z(0),touchAge:z(0),touchRest:z(0),touchSeed:z(0),touchColor:e()}}function Mt(){let e=new me(new Uint8Array([255,255,255,255]),1,1,1);return e.needsUpdate=!0,{maps:Array.from({length:4},()=>xt(e)),zones:St(new A(1,.5,0)),ready:B(new N),on:z(0)}}var Nt=/\bfloat (lw|ew|gw|vw|xw|tw) = [^;\n]*;/g,Pt={offset:`vec3`,keep:`float`,color:`vec3`,scales:`vec3`,quaternion:`vec4`};function Ft(e,t,n,r,i,a,o,s,c,l,u=!1){let d={point:`vec3`,zones:`vec3`,base:`vec3`,scales:`vec3`,quaternion:`vec4`,alive:`float`,index:`int`,frontVisible:`float`,shadowZones:`vec3`,shadowReady:`vec4`,shadowOn:`float`},f={point:e,zones:t,base:n,scales:r,quaternion:i,alive:a,index:o,frontVisible:s,shadowZones:l.zones,shadowReady:l.ready,shadowOn:l.on};l.maps.forEach((e,t)=>{d[`shadowMap${t}`]=`sampler2DArray`,f[`shadowMap${t}`]=e});for(let[e,t]of Object.entries(Tt))d[e]=`int`,f[e]=t;for(let[e,t]of Object.entries(c))Array.isArray(t)?t.forEach((t,n)=>{d[`${e}${n}`]=`vec4`,f[`${e}${n}`]=t}):(d[e]=typeof t.value==`number`?`float`:t.value instanceof N?`vec4`:`vec3`,f[e]=t);return new yt({inTypes:d,outTypes:Pt,inputs:f,globals:()=>[At,Ot,Et,Dt],statements:({inputs:e,outputs:t})=>{let n=t=>e[t]??`0.0`;return[(e=>u?e.replace(Nt,`float $1 = 0.0;`):e)(`{
  vec3 zp = ${n(`point`)};
  vec3 zw = ${n(`zones`)};
  vec3 zup = ${n(`up`)};
  float zt = ${n(`time`)};
  vec3 zrel = zp - ${n(`center`)};
  // The splat itself: the effects read its size and its rotation, and they
  // give the splat back changed.
  vec3 zs = ${n(`scales`)};
  vec4 zq = ${n(`quaternion`)};
  vec3 zbase = ${n(`base`)};
  float zmean2 = (zs.x + zs.y + zs.z) / 3.0;
  vec3 zoff = vec3(0.0);
  // The path of a grain: the wind carries it and the turbulence bends it. The
  // grain has its own speed, so the cloud stretches as it leaves. Every effect
  // adds its wind here, and the turbulence is worked out once, at the end.
  float zspeed = 0.5 + zeHash(zp);
  float zdust = 0.0;
  float zkeep = 1.0;
  // A point that touches the lens dissolves (Gabriel, 03/11): walking back
  // into a bush, the leaves a few centimetres from the camera never cover
  // the view. Only the last centimetres: what is in front stays whole.
  float znear = ${n(`nearReach`)};
  if (znear > 0.0) zkeep *= smoothstep(znear * 0.4, znear, length(zp - ${n(`nearEye`)}));
  // The thread of the glitch: the points that rest on the way between the
  // two places, thin and stretched along it.
  vec3 zstretch = vec3(0.0);
  float zstretchOn = 0.0;
  // The light multiplies the surface: it never paints over it. The ambient
  // of the stage (the PALCO EM PENUMBRA) is where it starts: it darkens the
  // capture outside the cones of the lights, and the G-Luz and the focos add
  // their light on top of it.
  vec3 zgain = vec3(${n(`stageAmbient`)});
  vec3 zadd = vec3(0.0);
  // How much of the splat is gone: 0 whole, 1 gone (the max of every effect).
  float zburn = 1.0 - ${n(`alive`)};
  // The shoulder of the light.
  float zshoulder = 0.0;
  // The light that falls on the point: an additive colour never paints a
  // dark area, it lights what is already there.
  float zlit = 0.15 + dot(zbase, vec3(0.2126, 0.7152, 0.0722)) * 1.4;

  // LINE: independent lines cross the zones. Each one is a straight front
  // lying across its heading; what it crosses turns into ash at a moment of
  // its own, and the ash flies with the wind of the line.
  float lw = dot(zw, ${n(`lineZones`)});
  if (lw > 0.001) {
    vec4 la[${Ct}] = vec4[${Ct}](${Array.from({length:Ct},(e,t)=>n(`lineA${t}`)).join(`, `)});
    vec4 lb[${Ct}] = vec4[${Ct}](${Array.from({length:Ct},(e,t)=>n(`lineB${t}`)).join(`, `)});
    float width = max(${n(`lineWidth`)}, 0.01);
    // The ripple of the front is alive: it bends the line so it never reads
    // as a bar. Its frequency is fixed: the ripple only bends the front.
    vec4 fields = zeFbm24(zp * 1.1 + vec3(0.0, zt * 0.06, 0.0), zp * 0.45 + 1.7, zp * 0.45 + 9.2, zp * 1.2 + 4.4, ${n(`noiseSlots`)});
    float ripple = fields.x * ${n(`lineRipple`)};
    // The path of a line is bent by the noise (domain warping), so it never
    // marks a straight track on the capture.
    vec2 warp = fields.yz * (0.15 + ${n(`lineChaos`)} * 1.85);
    // Every point has its own edge: the border of the path is a soft noise
    // and never a line.
    vec4 grains = zeNoise4(zp * 3.7 + 2.2, zp * 1.3 + 3.1, zp * 4.1 + 8.7, zp * 0.9 + 3.0, ${n(`noiseSlots`)});
    float edgeN = grains.x * 0.5 + 0.5;
    float drift = fields.w;
    float worn = 0.0;
    float edge = 0.0;
    // The wind of the ash: the heading of the line that burns the point.
    vec3 wind = vec3(0.0, 1.0, 0.0);
    // The grain is a fader between two fixed frequencies: it never rescales
    // the pattern of the noise when the line moves. It stays around zero, so
    // every point has its own moment.
    float gr = mix(grains.y, grains.z, ${n(`lineGrain`)});
    for (int k = 0; k < ${n(`lineSlots`)}; k++) {
      float strength = lb[k].z;
      if (strength < 0.001) continue;
      vec2 rel = vec2(zp.x, zp.z) - la[k].xy + warp;
      vec2 heading = la[k].zw;
      float along = dot(rel, heading) + ripple;
      float across = abs(dot(rel, vec2(-heading.y, heading.x)));
      float half_ = lb[k].x;
      // The ends of a line taper softly, so a line is never a cut bar.
      float body = 1.0 - smoothstep(half_ * 0.3, half_, across + ripple * half_);
      // The wake of the line: the points behind it come back, and they come
      // back gradually, not in a band.
      float wake = max(lb[k].y, 0.001);
      // The moment of the point: every one of them burns at its own time.
      float behind = -along;
      float moment = (gr + drift) * width * 2.0;
      // The ash of the line: how long the point flies before it fades.
      float ash = max(lb[k].w, 0.05);
      float burn = clamp((behind - moment) / ash, 0.0, 1.0);
      float back = clamp((behind - wake - moment) / ash, 0.0, 1.0);
      float amount = (burn - back) * strength * step(0.001, body);
      // The line is soft: each point meets the border at its own threshold,
      // so the border of the path dissolves in noise.
      float gate = smoothstep(edgeN * 0.75, edgeN * 0.75 + 0.2, body);
      amount *= gate;
      if (amount > worn) { worn = amount; wind = vec3(heading.x, 0.0, heading.y); }
      edge = max(edge, gate * (1.0 - smoothstep(0.0, width * 1.5, abs(along))) * strength);
    }
    // The line burns through the splat: the point leaves the image as the
    // front passes over it.
    float b = worn * ${n(`lineDissolve`)} * lw;
    zburn = max(zburn, b);
    // The ash flies with the wind of the line, and the curl is the expensive
    // part: only the points in transition pay for it. The scatter is in
    // metres: the ash flies a real distance and it dies soon.
    if (b > 0.01 && b < 0.99) {
      float far = b * b * ${n(`lineScatter`)};
      zoff += normalize(wind + zup * 0.4) * zspeed * far;
      zdust += far;
    }
    // The edge of the line is faint, wide and broken by the noise.
    float edgeNoise = smoothstep(-0.1, 0.5, grains.w);
    zadd += ${n(`lineColor`)} * edge * edgeNoise * lw * 0.15 * zlit;
  }

  // EXPAND: the zone is built from its centre outwards (and taken back).
  float ew = dot(zw, ${n(`expandZones`)});
  if (ew > 0.001) {
    vec3 zflat = zrel - zup * dot(zrel, zup);
    float r = length(zflat) / max(${n(`expandReach`)}, 0.001);
    float thr = r + zeFbm2(zp * 0.9 + vec3(zt * 0.02)) * ${n(`expandRipple`)};
    // The life of a grain: how long the front takes to pass over a point.
    float life = 0.5;
    // The level of the front: it reaches past every point of the zone, so
    // the dissolve always ends.
    float level = ${n(`expandProgress`)} * (1.6 + life) - (0.3 + life);
    vec4 grains = zeNoise4(zp * 1.3 + 7.3, zp * 4.1 + 2.9, zp * 0.8 + 7.7, zp, ${n(`noiseSlots`)});
    // The grain is a fader between two fixed frequencies, and every point
    // has its own moment: the softness of the front is the spread of them.
    float gr = mix(grains.x, grains.y, ${n(`expandGrain`)});
    float moment = thr + gr * ${n(`expandWidth`)};
    // How far the front has gone past this point.
    float b = clamp((moment - level) / life, 0.0, 1.0) * ${n(`expandDissolve`)} * ew;
    // The build burns through the splat too.
    zburn = max(zburn, b);
    // The ash flies outwards and a little up, on the wind of the front, and
    // the curl is only paid for by the points in transition. The scatter is
    // in metres: the ash flies a real distance and it dies soon.
    vec3 out_ = normalize(zflat + vec3(1e-4));
    if (b > 0.01 && b < 0.99) {
      float far = b * b * ${n(`expandScatter`)};
      zoff += normalize(out_ + zup * 0.6) * zspeed * far;
      zdust += far;
    }
    // The front of the build is a thin band, and the noise breaks it. Its
    // colour never depends on the softness of the front.
    float front = (1.0 - smoothstep(0.0, 0.05, abs(moment - level))) * ew;
    front *= smoothstep(-0.1, 0.5, grains.z);
    zadd += ${n(`expandColor`)} * front * 0.2 * zlit;
  }

  // LIGHT: the light falls on the surface of the splat and it multiplies it.
  // It is a point that wanders over the zone, a beam that always points at
  // the centre, or a ring of pulses that spread over the zone.
  // The zones of the light say where it stands, never who it lights: every
  // point receives the light and the penumbra.
  float gw = max(${n(`lightZones`)}.x, max(${n(`lightZones`)}.y, ${n(`lightZones`)}.z));
  if (gw > 0.001) {
    vec3 N = zeSplatNormal(zs, zq);
    vec3 Lv = ${n(`lightCenter`)} - zp;
    float d = length(Lv);
    vec3 L = Lv / max(d, 1e-4);
    // The normal is noisy and its sign is unknown: abs, and a wrap.
    float facing = mix(0.5, 1.0, abs(dot(N, L)));
    // A pool with an end: the inverse square is windowed (Karis 2013), so past
    // its reach only the surrounding light remains and no colour reaches there.
    float reach = max(${n(`lightRadius`)}, 0.05) * 2.5;
    float x = d / reach;
    float win = clamp(1.0 - x * x * x * x, 0.0, 1.0);
    win *= win;
    float near = d / max(${n(`lightRadius`)} * 0.5, 0.01);
    float fall = win / (1.0 + near * near);
    // The light breathes unevenly, so it never looks like a lamp.
    float breath = 0.85 + 0.2 * zeNoise(vec3(zt * 0.07, 1.7, 4.3)) + 0.1 * zeNoise(vec3(zt * 0.19, 8.1, 2.2));
    // The beam: the cone always points at the centre of the zone, and it
    // reaches as far as the opening of the beam. Its edge is soft as the
    // diffusion of the beam asks.
    float cone = 1.0;
    if (${n(`lightBeam`)} > 0.001) {
      float outer = cos(mix(0.05, 1.0, ${n(`lightBeam`)}));
      cone = smoothstep(outer, mix(outer, 1.0, max(${n(`lightBeamSoft`)}, 0.02)), dot(-L, ${n(`lightDirection`)}));
      fall = 0.6;
    }
    // The ring of the light: the wave is the strongest of the pulses.
    float wave = 0.0;
    if (${n(`lightRingOn`)} > 0.001) {
      vec4 lp[${wt}] = vec4[${wt}](${Array.from({length:wt},(e,t)=>n(`lightPulses${t}`)).join(`, `)});
      float bend = zeFbm2(zp * 0.7 + zt * 0.03) * 0.5;
      for (int k = 0; k < ${n(`pulseSlots`)}; k++) {
        float g = ${n(`lightPulseGain`)}[k];
        if (g < 0.001) continue;
        float rp = length(zp - lp[k].xyz) + bend;
        float gap = lp[k].w - rp;
        // The wave has a long tail: the light behind the front stays a long
        // time, and it decays slowly.
        float one = gap < 0.0 ? exp(-(gap * gap) / 0.04) : exp(-gap / 1.6);
        wave = max(wave, one * g / (1.0 + 0.3 * rp));
      }
    }
    // One colour of light, and the light of the rest of the zone: the
    // ambient has its own colour and it never follows the theme. The ring
    // has no point of its own: only the pulses light the zone, plus the
    // light of support that stays while they travel.
    vec3 gain = (${n(`lightAmbient`)} + ${n(`lightFill`)}) * ${n(`lightAmbientColor`)} + ${n(`lightColorA`)} * (${n(`lightPointOn`)} * ${n(`lightIntensity`)} * fall * breath * cone + wave * ${n(`lightIntensity`)} * 0.5) * facing;
    zgain *= mix(vec3(1.0), gain, gw);
    zoff += N * wave * 0.02 * gw;
    zshoulder = 1.0;
  }

  // The focos: fixed lights, with the model of the G-Luz. They add to the
  // light of the point, whatever the G-Luz is doing. A foco with a cone
  // aims at a place, like a spot on a rig: below an opening of one it is a
  // cone that points at its aim, and at one it is the soft pool of today.
  if (${n(`focusCount`)} > 0.5) {
    vec4 fa[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusA${t}`)).join(`, `)});
    vec4 fb[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusB${t}`)).join(`, `)});
    vec4 fc[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusC${t}`)).join(`, `)});
    vec4 fd[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusD${t}`)).join(`, `)});
    vec3 Nf = zeSplatNormal(zs, zq);
    // The side of the splat the camera sees, and how sure the splat is of
    // its side: a flat splat knows it, a round or needle-like one does not
    // (lightFalloff.rigFacing runs the same numbers).
    vec3 Vf = ${n(`eye`)} - zp;
    float sideF = clamp(dot(Nf, Vf) / max(length(Vf), 1e-4) * 4.0, -1.0, 1.0);
    float sMin = min(zs.x, min(zs.y, zs.z));
    float sMax = max(zs.x, max(zs.y, zs.z));
    float flatF = clamp(1.0 - sMin / max(zs.x + zs.y + zs.z - sMin - sMax, 1e-6), 0.0, 1.0);
    // The shadows of the lamps (shadowBake.ts): how much of the light of each
    // lamp gets through to this splat, baked for the place of the lamp, four
    // lamps to a texel. FRENTE takes the whole shadow, MEIO half of it and
    // FUNDO none, and they go with the people when the FRENTE dissolves.
    // Only the light the lamps add is shadowed: the capture stays as it is.
    float shadeOn = dot(zw, ${n(`shadowZones`)}) * ${n(`shadowOn`)} * ${n(`frontVisible`)};
    vec4 shade0 = vec4(1.0), shade1 = vec4(1.0), shade2 = vec4(1.0), shade3 = vec4(1.0);
    if (shadeOn > 0.001) {
      ivec3 shadeAt = splatTexCoord(${n(`index`)});
      vec4 shadeReady = ${n(`shadowReady`)} * shadeOn;
      shade0 = mix(vec4(1.0), texelFetch(${n(`shadowMap0`)}, shadeAt, 0), shadeReady.x);
      shade1 = mix(vec4(1.0), texelFetch(${n(`shadowMap1`)}, shadeAt, 0), shadeReady.y);
      shade2 = mix(vec4(1.0), texelFetch(${n(`shadowMap2`)}, shadeAt, 0), shadeReady.z);
      shade3 = mix(vec4(1.0), texelFetch(${n(`shadowMap3`)}, shadeAt, 0), shadeReady.w);
    }
    vec3 sum = vec3(0.0);
    vec3 rig = vec3(0.0);
    for (int k = 0; k < ${n(`focusSlots`)}; k++) {
      if (fb[k].w < 0.5) continue;
      vec3 Lf = fa[k].xyz - zp;
      float df = length(Lf);
      vec3 Lu = Lf / max(df, 1e-4);
      float size = max(fa[k].w, 0.05);
      float xf = df / (size * 6.0);
      float win = clamp(1.0 - xf * xf * xf * xf, 0.0, 1.0);
      win *= win;
      float nearF = df / (size * 0.5);
      float facing = mix(0.5, 1.0, abs(dot(Nf, Lu)));
      float pool = win / (1.0 + nearF * nearF);
      float aimF = fd[k].y;
      if (fc[k].w > -1.5) {
        // The cone of the foco: it only lights what is inside it, as far as it reaches.
        float cosA = dot(-Lu, fc[k].xyz);
        float cone = smoothstep(fc[k].w, mix(fc[k].w, 1.0, fd[k].x), cosA);
        pool = 0.7 * cone * win;
        if (aimF > 0.0) {
          // A lamp of the rig falls off with the square of the distance: its
          // aim gets its force, the ground behind it gets less (aimFalloff
          // in lightFalloff.ts). Near the lamp the law is clamped.
          pool = (aimF * aimF) / max(df * df, aimF * aimF * ${kt(pt*pt)}) * cone * win;
          // And it lights the side of the surface that faces it: a trunk
          // lit from behind stays dark on the side the camera sees, and the
          // ground only grazed by a low lamp takes little (rigFacing).
          float lambert = clamp((dot(Nf, Lu) * sideF + ${kt(mt)}) / ${kt(1+mt)}, 0.0, 1.0);
          facing = mix(${kt(ht)}, lambert, flatF);
        }
      }
      // The light of this lamp that gets through: its texture by the four
      // lamps it belongs to, its channel by its place among them (selects,
      // not an indexed array, which Direct3D compiles slowly).
      vec4 shadeK = k < 4 ? shade0 : (k < 8 ? shade1 : (k < 12 ? shade2 : shade3));
      int shadeC = k - (k / 4) * 4;
      float through = shadeC == 0 ? shadeK.x : (shadeC == 1 ? shadeK.y : (shadeC == 2 ? shadeK.z : shadeK.w));
      if (aimF > 0.0) rig += fb[k].rgb * pool * facing * through;
      else sum += fb[k].rgb * pool * facing * through;
    }
    // The light of the rig is held back past its knee, on its brightest
    // channel, so eleven lamps on the people never flatten them into white
    // and the hue of the mix stays (rigLightLimit in lightFalloff.ts).
    float rigMax = max(rig.r, max(rig.g, rig.b));
    if (rigMax > ${kt(gt)}) {
      rig *= (${kt(gt)} + ${kt(_t-gt)} * (1.0 - exp(-(rigMax - ${kt(gt)}) / ${kt(_t-gt)}))) / rigMax;
    }
    zgain += sum + rig;
    zshoulder = 1.0;
  }

  // VOID: a black hole that pulls what is near into it, with a slow turn, and
  // lets it go again. The points become grains as they fall.
  float vw = dot(zw, ${n(`voidZones`)});
  if (vw > 0.001 && ${n(`voidStrength`)} > 0.001) {
    vec3 toward = ${n(`voidCenter`)} - zp;
    float dist = length(toward);
    float reach = max(${n(`voidRadius`)}, 0.001);
    float a = clamp(${n(`voidStrength`)} * 1.6 - dist / (reach * 3.0) + zeFbmN(zp * 1.5 + zt * 0.1, ${n(`fbmOctaves`)}) * 0.35, 0.0, 1.0) * vw;
    zoff += toward * a * a + cross(zup, toward) * a * (1.0 - a) * ${n(`voidSpin`)};
    zburn = max(zburn, a);
    zgain *= 1.0 - a * ${n(`voidDarkness`)};
    zadd += ${n(`voidRim`)} * a * (1.0 - a) * 0.5;
  }

  // GLITCH: whole pieces of the Gaussian travel to the wrong place for an
  // instant. A bug, not a shake: one axis, by whole steps, with no colour.
  // A fifth of the points of a broken piece stay on the way: they are a
  // thread of stretched points between the two places.
  float xw = dot(zw, ${n(`glitchZones`)});
  if (xw > 0.001 && ${n(`glitchBurst`)} > 0.001) {
    float seed = ${n(`glitchStep`)};
    // Pieces of uneven size: a big cell decides the size of its pieces.
    float size = max(${n(`glitchBlock`)}, 0.05);
    float coarse = zeHash(floor(zp / (size * 2.0)) + 4.7);
    size *= coarse > 0.6 ? 2.0 : (coarse > 0.25 ? 1.0 : 0.5);
    vec3 cell = floor(zp / size);
    float broken = step(1.0 - ${n(`glitchAmount`)} * 0.6, zeHash(cell + seed * 1.37));
    // The objects Gabriel marked: with any, the glitch breaks only them and
    // every object is one whole piece (its own cell, its own size).
    vec3 objLo = vec3(0.0);
    vec3 objHi = vec3(0.0);
    if (${n(`glitchObjCount`)} > 0.5) {
      vec4 omin[12] = vec4[12](${Array.from({length:12},(e,t)=>n(`glitchObjMin${t}`)).join(`, `)});
      vec4 omax[12] = vec4[12](${Array.from({length:12},(e,t)=>n(`glitchObjMax${t}`)).join(`, `)});
      float found = -1.0;
      for (int k = 0; k < ${n(`objectSlots`)}; k++) {
        if (float(k) >= ${n(`glitchObjCount`)} || found > -0.5) continue;
        if (all(greaterThanEqual(zp, omin[k].xyz)) && all(lessThanEqual(zp, omax[k].xyz))) {
          found = float(k);
          objLo = omin[k].xyz;
          objHi = omax[k].xyz;
        }
      }
      vec3 extent = objHi - objLo;
      cell = vec3(found * 7.0 + 101.0, 13.0, 5.0);
      size = max(max(extent.x, extent.y), extent.z) * 0.5;
      broken = found > -0.5 ? step(1.0 - ${n(`glitchAmount`)}, zeHash(cell + seed * 1.37)) : 0.0;
    }
    if (broken > 0.5 && xw > 0.5) {
      vec3 dir = zeHash3(cell * 1.7 + seed * 2.1) - 0.5;
      vec3 a = abs(dir);
      vec3 axis = a.x >= a.y && a.x >= a.z ? vec3(1.0, 0.0, 0.0) : (a.y >= a.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
      float hops = 1.0 + floor(zeHash(cell + seed * 0.7) * 3.0);
      vec3 jumpTo = axis * sign(dot(dir, axis)) * hops * size * ${n(`glitchJump`)} * 0.5;
      float late = zeHash(cell + 7.7) * 0.3;
      // The actions of the burst (Gabriel, 03/11): the burst is a run of
      // actions. Every action draws a new group of pieces over the whole
      // capture (a piece may take part in one action and sit out the next)
      // and breaks them or mends them together. The groups are never fixed.
      // The CAOS sets how often the actions come (one every 9 s at 0, every
      // 5 s at 1), how many pieces each takes (all at 0, about half at 1) and
      // how much the jump of each piece varies; at 0 every action takes every
      // piece, breaking and mending in turn. The three kinds share these
      // actions and differ only in how a piece changes: DESLOCAR stutters
      // there, TELEPORTE is there at once, CORROMPER slides its blocks.
      float chaos = ${n(`glitchChaos`)};
      float slotLen = mix(9.0, 5.0, chaos);
      float share = mix(1.0, 0.45, chaos);
      float now = ${n(`glitchAge`)};
      float slot = floor(now / slotLen);
      // The last action this piece took part in, and the one before it.
      float lastN = -1.0;
      float prevN = -1.0;
      float lastStart = 0.0;
      for (int k = 0; k < ${n(`actionSlots`)}; k++) {
        float n = slot - float(k);
        if (n < 0.0) break;
        float starts = n * slotLen + zeHash(vec3(n, seed, 61.7)) * slotLen * 0.3;
        if (starts > now) continue;
        if (zeHash(cell + vec3(n * 3.1, seed, 71.3)) < share) {
          if (lastN < 0.0) { lastN = n; lastStart = starts; }
          else { prevN = n; break; }
        }
      }
      // What an action leaves a piece at: home (0) or broken. A piece has
      // one jump of its own (a little longer or shorter than the
      // DESLOCAMENTO with the CAOS), so a second break leaves it where it
      // is: only a mend moves it again.
      float pieceJump = mix(1.0, 0.85 + 0.5 * zeHash(cell + vec3(23.9, seed, 4.1)), chaos);
      float lastAt = 0.0;
      float prevAt = 0.0;
      if (lastN > -0.5) {
        float broke = chaos < 0.01 ? 1.0 - mod(lastN, 2.0) : step(zeHash(vec3(lastN, seed, 83.1)), 0.55);
        lastAt = broke * pieceJump;
      }
      if (prevN > -0.5) {
        float broke = chaos < 0.01 ? 1.0 - mod(prevN, 2.0) : step(zeHash(vec3(prevN, seed, 83.1)), 0.55);
        prevAt = broke * pieceJump;
      }
      if (${n(`glitchMode`)} < 0.5) {
        // DESLOCAR: the piece moves with one dry stutter, and at the end of
        // the burst it stutters home.
        float way = zeHash(vec3(lastN, seed, 41.3));
        float ease = lastN < -0.5 ? 0.0 : mix(prevAt, lastAt, zeStutter(now - lastStart, way));
        // At the end of the burst every piece stutters home.
        ease *= clamp(zeStutter(${n(`glitchRest`)}, zeHash(vec3(seed, 53.9, 2.0))), 0.0, 1.0);
        // About a fifth of the points are the thread: each one rests
        // somewhere on the path, and it stretches along it.
        float threadPick = zeHash(zp * 3.1 + 2.7);
        if (threadPick < 0.2) {
          float t = zeHash(zp * 5.7 + 1.3);
          zoff += jumpTo * ease * t;
          float span = min(length(jumpTo) * 0.25, 0.35) * ease;
          float thin = min(zmean2, 0.01);
          zstretch = max(axis * span, vec3(thin));
          zstretchOn = ease;
        } else {
          zoff += jumpTo * ease;
        }
      } else {
        // TELEPORTE and CORROMPER (second version, 03/11). The first one let
        // every broken piece blink in place on a beat of its own, a third of
        // the frame at once: Gabriel found it messy, it dirtied the image.
        // Now a piece changes only at an action, at once, and holds; the
        // PISCADA only blinks it a few times between its two states at the
        // moment it changes, like a bad frame, then it is still.
        float since = ${n(`glitchAge`)} - lastStart;
        float rate = ${n(`glitchFlicker`)};
        float flick = rate > 0.001 && since < 0.1 + 0.35 * rate ? step(0.5, fract(since * (6.0 + 10.0 * rate) + 0.25)) : 1.0;
        float at = lastN < -0.5 ? 0.0 : mix(prevAt, lastAt, flick);
        // At the end of the burst every piece is home at once.
        at *= step(late * 0.5, ${n(`glitchRest`)});
        if (${n(`glitchMode`)} < 1.5) {
          // TELEPORTE: the whole piece is at its wrong place at once, on one
          // axis, and it stays there until an action brings it home.
          zoff += jumpTo * at;
        } else {
          // CORROMPER: the piece keeps its place, but its blocks (a quarter of
          // its size) slide by whole blocks, mostly sideways, like the macro
          // blocks of a broken video: the image of each block stays whole, so
          // the corruption reads as blocks and never as noise.
          float block = size * 0.25;
          vec3 sub = floor(zp / block);
          vec3 sh = zeHash3(sub * 1.3 + vec3(lastN * 2.7 + 9.1, seed, 5.3));
          vec3 subAxis = sh.y < 0.6 ? vec3(1.0, 0.0, 0.0) : (sh.y < 0.8 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0));
          float steps = floor(sh.z * 5.0) - 2.0;
          zoff += subAxis * steps * block * step(0.4, sh.x) * at;
        }
      }
    }
  }

  // TOUCH: the finger on the image (touchEffect.ts). The matter answers where
  // it was touched and the answer travels away from the finger, like the
  // pulse of the light does. Everything is measured in metres from the point
  // of the touch, so it is the same on every capture.
  float tw = ${n(`touchKind`)};
  if (tw > 0.001) {
    float tu = max(${n(`touchUnit`)}, 1e-6);
    vec3 trel = zp - ${n(`touchPoint`)};
    float tlen = length(trel);
    float td = tlen / tu;
    if (tw < 1.5) {
      // The wave of the expansion: a front leaves the finger and what it
      // crosses comes apart in grains, each point at its own moment, flies a
      // little on the wind of the front and comes back behind it. The image
      // is whole before the front and whole again after it.
      float tg = ${n(`touchGain`)};
      float bend = zeFbm2(zp / tu * 0.7 + 2.3) * 0.3;
      float gap = ${n(`touchFront`)} - td - bend;
      if (gap > -0.5 && tg > 0.001) {
        // The moment of the point stands still in time: a point never blinks.
        float own = zeNoise(zp / tu * 3.7 + 5.1);
        float g = gap + own * 0.18;
        // A short attack ahead of the front and a long fall behind it.
        float env = g < 0.0 ? exp(-(g * g) / 0.012) : exp(-g / 0.5);
        float reach = tg / (1.0 + 0.2 * td);
        float b = clamp(env * reach * 1.15, 0.0, 1.0) * 0.92;
        zburn = max(zburn, b);
        if (b > 0.01) {
          float far = b * b * 0.6 * tu;
          zoff += normalize(trel / max(tlen, 1e-5) + zup * 0.6) * zspeed * far;
          zdust += far * 0.6;
        }
        // The front itself: a thin line of the colour of the expansion that
        // lights what is there.
        zadd += ${n(`touchColor`)} * exp(-(g * g) / 0.006) * reach * 0.3 * zlit;
      }
    } else if (td < 2.0) {
      // The glitch under the finger, with the technique of the GLITCH above:
      // whole pieces of uneven size jump on one axis by steps of their own
      // size, by dry stutters, and some of their points are the thread of
      // the way. The break starts under the finger and spreads: every piece
      // leaves at its own moment, stays out for its own time and stutters home.
      float seed = ${n(`touchSeed`)};
      float size = 0.22 * tu;
      size *= zeHash(floor(zp / (size * 4.0)) + seed) > 0.55 ? 2.0 : 1.0;
      vec3 cell = floor(zp / size);
      // The piece is judged by its centre, so it moves whole.
      float cd = length((cell + 0.5) * size - ${n(`touchPoint`)}) / tu;
      vec3 h = zeHash3(cell * 1.7 + seed * 2.1);
      float chance = (1.0 - smoothstep(0.25, 1.7, cd)) * 0.9;
      if (h.x < chance) {
        vec3 dir = zeHash3(cell * 2.3 + seed * 0.7) - 0.5;
        vec3 a = abs(dir);
        vec3 axis = a.x >= a.y && a.x >= a.z ? vec3(1.0, 0.0, 0.0) : (a.y >= a.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
        float hops = h.y > 0.7 ? 2.0 : 1.0;
        vec3 jumpTo = axis * sign(dot(dir, axis)) * hops * size * 0.5;
        float starts = cd * 0.22 + h.y * 0.25;
        float ends = starts + 0.9 + 0.9 * h.z;
        float now = ${n(`touchAge`)};
        float ease = zeStutter(now - starts, h.z) * clamp(zeStutter(ends - now, h.y), 0.0, 1.0);
        // At the end of the touch every piece is home.
        ease *= clamp(zeStutter(${n(`touchRest`)}, h.x), 0.0, 1.0);
        if (zeHash(zp * 3.1 + 2.7) < 0.14) {
          zoff += jumpTo * ease * zeHash(zp * 5.7 + 1.3);
          float span = min(length(jumpTo) * 0.25, 0.35 * tu) * min(ease, 1.0);
          zstretch = max(axis * span, vec3(min(zmean2, 0.01)));
          zstretchOn = max(zstretchOn, min(ease, 1.0));
        } else {
          zoff += jumpTo * ease;
        }
      }
    }
  }

  if (zdust > 0.0) zoff += zeDustN(zp, zt, ${n(`curlTaps`)}) * 0.7 * zdust;

  // The splat that comes out: it becomes a grain early and it stays one, and
  // the fade comes last.
  float zmean = zmean2;
  vec3 zoutScales = mix(zs, vec3(min(zmean, 0.012)), min(zburn * 4.0, 1.0));
  // The thread of the glitch: it is stretched along the way and it is thin,
  // so it never multiplies the overdraw of the image.
  zoutScales = mix(zoutScales, zstretch, zstretchOn);
  // A stretched point has no rotation of its own: the axes of the splat are
  // the axes of the thread.
  vec4 zoutQuat = mix(zq, vec4(0.0, 0.0, 0.0, 1.0), step(0.5, zstretchOn));
  // Only some grains fly: the others go out early. The cloud stays made of
  // grains and never closes into a white smoke.
  float zflies = step(zeHash(zp * 1.7 + 4.1), 0.35);
  zkeep *= 1.0 - smoothstep(mix(0.2, 0.6, zflies), mix(0.4, 1.0, zflies), zburn);
  vec3 zc = zbase * zgain + zadd;
  if (zshoulder > 0.5) {
    // One shoulder for the whole colour, on its biggest channel: a red light
    // on a bright point stays red instead of going white, because the three
    // channels are scaled together and never clipped apart.
    float zm = max(zc.r, max(zc.g, zc.b));
    if (zm > 0.8) zc *= (0.8 + 0.2 * (1.0 - exp(-(zm - 0.8) / 0.2))) / zm;
  }

  ${t.offset??`vec3 zunusedOffset`} = zoff;
  ${t.keep??`float zunusedKeep`} = zkeep;
  ${t.color??`vec3 zunusedColor`} = zc;
  ${t.scales??`vec3 zunusedScales`} = zoutScales;
  ${t.quaternion??`vec4 zunusedQuaternion`} = zoutQuat;
}`)]}}).outputs}function It(e){let t=[e.lineZones.value,e.expandZones.value,e.lightZones.value,e.voidZones.value,e.glitchZones.value];return e.touchKind.value!==0||t.some(e=>e.x!==0||e.y!==0||e.z!==0)}var{add:Lt,combineGsplat:Rt,Dyno:zt,dynoBlock:Bt,dynoConst:Vt,dynoFloat:H,dynoVec3:Ht,mul:Ut,split:Wt,splitGsplat:Gt,Gsplat:Kt}=M,qt=16e3,Jt=2400,Yt=.06,Xt=.35,Zt=2.2,Qt=.3;function $t(e){return 1/Math.max(1,e/Qt)**1.6}var en=.6;function tn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function nn(){let e={center:Ht(new A),radius:H(1),squash:Ht(new A(1,1,1)),color:Ht(new A(1,1,1)),amount:H(0),softness:H(.35),softOpacity:H(1),drift:H(.25),time:H(0),cover:H(0),inner:H(0),outer:H(1),gapAt:H(0),gap:H(0)},t=Vt(`float`,.35),n=Vt(`float`,.65);return{modifier:Bt({gsplat:Kt},{gsplat:Kt},({gsplat:r})=>{if(!r)throw Error(`fog modifier: missing gsplat input`);let i=Gt(r).outputs,a=new zt({inTypes:{seed:`vec3`,center:`vec3`,radius:`float`,squash:`vec3`,drift:`float`,time:`float`,cover:`float`,inner:`float`,outer:`float`,gapAt:`float`,gap:`float`},outTypes:{position:`vec3`,fade:`float`},inputs:{seed:i.center,center:e.center,radius:e.radius,squash:e.squash,drift:e.drift,time:e.time,cover:e.cover,inner:e.inner,outer:e.outer,gapAt:e.gapAt,gap:e.gap},globals:()=>[At],statements:({inputs:e,outputs:t})=>[`{
  vec3 fs = ${e.seed};
  float fr = max(${e.radius}, 0.001);
  vec3 fb = fs;
  float fall = exp(-dot(fs, fs) * 0.5);
  if (${e.cover} > 0.5) {
    float fa = atan(fs.z, fs.x);
    float fk = clamp(length(fs.xz) / 1.8, 0.0, 1.0);
    float fring = mix(${e.inner}, ${e.outer} - ${e.gap}, fk);
    if (fring > ${e.gapAt}) fring += ${e.gap};
    fring /= fr;
    fb = vec3(cos(fa) * fring, fs.y * 0.35, sin(fa) * fring);
    fall = 1.0 - smoothstep(0.85, 1.0, fk);
  }
  float ft = ${e.time};
  vec3 fflow = zeFlow(fb * 0.7 + vec3(ft * 0.13, ft * 0.09, -ft * 0.11));
  float fturn = sin(ft * 0.05 + zeHash(fs) * 6.2831) * 0.15;
  vec3 fswirl = vec3(-fb.z, 0.0, fb.x) * fturn;
  vec3 foff = fb + (fflow * 1.6 + fswirl) * ${e.drift};
  ${t.position??`vec3 funusedPosition`} = ${e.center} + foff * ${e.squash} * fr;
  float fbreathe = clamp(0.6 + zeFbm2(fb * 0.9 + vec3(ft * 0.07)) * 1.2, 0.0, 1.2);
  ${t.fade??`float funusedFade`} = fall * fbreathe;
}`]}).outputs,o=Wt(i.rgb).outputs.x,s=Ut(e.color,Ut(o,Lt(t,Ut(n,a.fade)))),c=Ut(Ut(Ut(e.amount,i.opacity),a.fade),e.softOpacity),l=Ut(i.scales,Ut(e.radius,e.softness));return{gsplat:Rt({gsplat:r,center:a.position,scales:l,rgb:s,opacity:c})}}),uniforms:e}}var rn=class{mesh;packed;uniforms;appliedVersion=NaN;appliedColor=[NaN,NaN,NaN];moved=!1;lastSeconds=NaN;phase=0;wanderPhase=0;fade=0;fadeAt=NaN;constructor(e){let t=tn(20261030),n=new j({maxSplats:0}),r=new A,i=new A,a=new be,o=new De,s=new Oe;for(let e=0;e<qt;e+=1){let c=e<Jt,l=c?.35:.8,u=0,d=0,f=0;do{let e=Math.sqrt(-2*Math.log(Math.max(1e-9,t()))),n=Math.sqrt(-2*Math.log(Math.max(1e-9,t()))),r=t()*Math.PI*2,i=t()*Math.PI*2;u=e*Math.cos(r)*l,d=e*Math.sin(r)*l,f=n*Math.cos(i)*l}while(u*u+d*d+f*f>Zt*Zt);r.set(u,d,f);let p=c?.02+t()*.05:.18+t()*.35;i.set(p*(.6+t()*.8),p*(.6+t()*.8),p*(.6+t()*.8)),a.setFromEuler(s.set(t()*Math.PI,t()*Math.PI,t()*Math.PI));let m=c?.85+t()*.15:.6+t()*.4;o.setRGB(m,m,m),n.pushSplat(r,i,a,c?Xt:Yt,o)}let{modifier:c,uniforms:l}=nn();this.mesh=new fe({packedSplats:n,objectModifiers:[c],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh),this.packed=n,this.uniforms=l}localCenter=new A;localRadius=1;placedKey=``;glide=null;place(e,t){let n=o.zones,r=this.mesh.parent,i=n?[n.center[0],n.center[1],n.center[2]]:[0,0,0],a=n?.front??1,c=n?.middle??2,l=e=>e===`front`?[0,a]:e===`middle`?[a,c]:[c,c*1.5],u=s(e),d=[`front`,`middle`,`back`].filter(e=>u[e]),f=d[0]??`front`,p=d[d.length-1]??`front`,m=l(f)[0],h=l(p)[1],g=d.length===2&&f===`front`&&p===`back`?c-a:0,_=g>0?a:0,v=e.offset[0],y=e.offset[2],b=e.radius,x=[...e.squash],S=e.mode===`cover`;if(S)b=Math.max(.4,(h-m)*.5),x[0]=1,x[1]=1,x[2]=1,v=0,y=0;else if(e.mode===`wander`){let n=(m+h)/2,r=(h-m)/2;this.wanderPhase+=t*e.wanderSpeed/Math.max(.3,n);let i=this.wanderPhase+Math.sin(this.wanderPhase*.6)*.8,a=n+r*.7*Math.sin(this.wanderPhase*.8+1.3);v=Math.cos(i)*a,y=Math.sin(i)*a}else{let t=d.length===1&&f===`front`?0:(m+h)/2,r=(n?.audience??0)*Math.PI/180;v=-Math.sin(r)*t+e.offset[0],y=-Math.cos(r)*t+e.offset[2]}let C=Math.max(1e-6,r?.scale.x??1),w=new A(i[0]+v,i[1]+e.offset[1],i[2]+y);r&&(r.updateMatrixWorld(),r.worldToLocal(w));let T=this.glide??{x:w.x,y:w.y,z:w.z,radius:b,inner:m,outer:h},E=this.glide?1-Math.exp(-Math.max(0,t)/en):1,D=(e,t)=>Math.abs(t-e)<1e-5?t:e+(t-e)*E;T.x=D(T.x,w.x),T.y=D(T.y,w.y),T.z=D(T.z,w.z),T.radius=D(T.radius,b),T.inner=D(T.inner,m),T.outer=D(T.outer,h),this.glide=T,w.set(T.x,T.y,T.z),b=T.radius,this.uniforms.cover.value=+!!S,this.uniforms.inner.value=T.inner/C,this.uniforms.outer.value=T.outer/C,this.uniforms.gapAt.value=_/C,this.uniforms.gap.value=g/C;let O=`${w.x},${w.y},${w.z},${b},${x},${S},${T.inner},${T.outer},${_},${g}`;return O!==this.placedKey&&(this.placedKey=O,this.localCenter.copy(w),this.localRadius=b/C,this.uniforms.center.value.copy(w),this.uniforms.radius.value=Math.max(.001,this.localRadius),this.uniforms.squash.value.set(...x),!0)}update(e,t,n,r){let i=this.appliedVersion!==t,o=Number.isNaN(this.fadeAt)?0:Math.max(0,Math.min(.25,n-this.fadeAt));this.fadeAt=n;let s=this.fade;this.fade=a(`fog`,this.fade,e.active&&e.amount>0,o);let c=this.fade!==s;if((i||c)&&(this.uniforms.amount.value=Math.max(0,Math.min(1,e.amount))*u(this.fade),this.mesh.visible=this.fade>0),i){let n=this.uniforms;n.softness.value=Math.max(.01,e.softness),n.softOpacity.value=$t(n.softness.value),n.drift.value=Math.max(0,e.drift),this.appliedVersion=t}if((i||this.appliedColor[0]!==r[0]||this.appliedColor[1]!==r[1]||this.appliedColor[2]!==r[2])&&(this.uniforms.color.value.set(r[0],r[1],r[2]),this.appliedColor=[r[0],r[1],r[2]]),!this.mesh.visible)return i;let l=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,n-this.lastSeconds));return this.lastSeconds=n,this.moved=this.place(e,l)||i||c,this.phase+=l*e.speed,this.uniforms.time.value=this.phase,this.mesh.updateVersion(),!0}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}},an=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,on=`
uniform float uCell, uLine, uFade, uBright;
uniform vec3 uColor, uCamera;
varying vec3 vWorld;

// The pristine grid of Ben Golus: the line keeps its width in the world, is
// anti-aliased by the derivatives, and fades to its average coverage far
// away, so the distance never shimmers.
float zeGrid(vec2 uv, float lineWidth) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec2 deriv = vec2(length(vec2(dx.x, dy.x)), length(vec2(dx.y, dy.y)));
  vec2 target = vec2(lineWidth);
  vec2 draw = clamp(target, deriv, vec2(0.5));
  vec2 aa = max(deriv, vec2(1e-6)) * 1.5;
  vec2 g = 1.0 - abs(fract(uv) * 2.0 - 1.0);
  // GLSL leaves smoothstep undefined with reversed edges: invert it instead.
  vec2 c = 1.0 - smoothstep(draw - aa, draw + aa, g);
  c *= clamp(target / draw, 0.0, 1.0);
  c = mix(c, target, clamp(deriv * 2.0 - 1.0, 0.0, 1.0));
  return mix(c.x, 1.0, c.y);
}

void main() {
  // Close to the origin of the grid, so far squares keep their precision.
  // The offset is a whole number of big squares: the lines of the grid
  // never walk when the camera crosses a small one.
  vec2 offset = floor(uCamera.xz / (uCell * 10.0)) * 10.0;
  vec2 uv = vWorld.xz / uCell - offset;
  float minor = zeGrid(uv, uLine);
  float major = zeGrid(uv / 10.0, uLine * 0.12);
  float line = max(minor * 0.55, major);
  float dist = length(vWorld.xz - uCamera.xz);
  float fade = 1.0 - smoothstep(uFade * 0.3, uFade, dist);
  gl_FragColor = vec4(uColor * uBright, line * fade);
}
`,sn=class{mesh;geometry;material;uniforms;fade=0;fadeAt=NaN;constructor(){this.geometry=new Ce(1,1),this.uniforms={uCell:{value:1},uLine:{value:.02},uFade:{value:25},uBright:{value:.6},uColor:{value:new A(.75,.75,.8)},uCamera:{value:new A}},this.material=new he({uniforms:this.uniforms,vertexShader:an,fragmentShader:on,transparent:!0,depthWrite:!1,depthTest:!1,side:2,toneMapped:!1}),this.mesh=new _e(this.geometry,this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,this.mesh.visible=!1}update(e,t,n,r){let i=g.now()/1e3,o=Number.isNaN(this.fadeAt)?0:Math.max(0,Math.min(.25,i-this.fadeAt));this.fadeAt=i,this.fade=a(`world`,this.fade,e.active,o),this.mesh.visible=this.fade>0;let s=this.uniforms;s.uCell.value=Math.max(.001,e.cell),s.uLine.value=Math.max(1e-4,e.line),s.uFade.value=Math.max(.1,e.distance),s.uBright.value=Math.max(0,e.brightness)*u(this.fade),s.uColor.value.set(r[0],r[1],r[2]),s.uCamera.value.copy(t);let c=e.distance*2.2;this.mesh.position.set(t.x,n+e.height,t.z),this.mesh.scale.set(c,c,1)}dispose(){this.mesh.parent?.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}},{combineGsplat:cn,Dyno:ln,dynoBlock:un,dynoFloat:dn,dynoVec3:fn,dynoVec4:pn,mul:mn,splitGsplat:hn,Gsplat:gn}=M,_n=[8,9,10,11],vn=.6,yn=.06,bn=.1,xn=.35,Sn=1.6,Cn={core:{width:.08,metres:.003,share:1,alpha:.06},body:{width:.35,metres:0,share:.25,alpha:.04},halo:{width:.9,metres:.02,share:.08,alpha:.02}},wn=Math.sqrt(2*Math.PI)*.9,Tn=.01,En=.15,Dn=.003,U={core:0,body:1,halo:2,lens:3,flare:4,puff:5};function On(e,t=56){return(e+.5)/t}function kn(){let e=new j({maxSplats:0}),t=new A,n=new A(1,1,1),r=new be,i=new De(1,1,1),a=(a,o,s)=>{t.set(a,o,s),e.pushSplat(t,n,r,1,i)};for(let e=0;e<15;e+=1){for(let t=0;t<56;t+=1)a(e,On(t,56),U.core);for(let t=0;t<36;t+=1)a(e,On(t,36),U.body);for(let t=0;t<16;t+=1)a(e,On(t,16),U.halo);a(e,0,U.lens),a(e,0,U.flare)}for(let e of _n)for(let t=0;t<64;t+=1)a(e,(t+.5)/64,U.puff);return e}function An(){let e=()=>fn(new A),t=()=>pn(new N);return{origin:e(),axisY:e(),eye:e(),unit:dn(1),time:dn(0),gain:dn(1),smoke:dn(0),lightA:Array.from({length:15},t),lightB:Array.from({length:15},t),lightC:Array.from({length:15},t)}}var W=e=>Number.isInteger(e)?`${e}.0`:`${e}`,jn=e=>`vec4(${W(e.width)}, ${W(e.metres)}, ${W(e.share)}, ${W(e.alpha)})`,Mn=`
    vec3 b_toEye = normalize(b_eye - b_a.xyz);
    float b_edge = cos(min(b_half + 0.35, 3.1));
    float b_front = smoothstep(b_edge, 1.0, dot(b_axis, b_toEye));
    b_center = b_a.xyz;
    if (b_kind < ${W(U.flare-.5)}) {
      // A lens seen from behind is only a faint glow: it never darkens what
      // is behind it.
      float b_face = b_front * b_front;
      b_alpha = 0.05 + 0.35 * b_face;
      b_scales = vec3(${W(yn)} * 0.6) * b_unit;
      b_light = min(2.0, b_max * 0.5 * b_gain * (0.15 + 0.85 * b_face)) / b_alpha;
    } else {
      b_alpha = 0.02;
      b_scales = vec3(0.07) * b_unit;
      b_light = min(0.35, b_max * 0.06 * b_gain * b_smoke * (0.3 + 0.7 * b_front)) / 0.02;
    }
`,Nn=`
    float b_i = b_place * 97.0 + float(b_k) * 13.0;
    // Three lobes around the head: every point belongs to one, so the cloud
    // has an uneven outline and never reads as a ball of glow.
    float b_lobe = floor(fract(sin(b_i * 7.31) * 391.7) * 3.0);
    vec3 b_lobeDir = normalize(fract(sin(vec3(b_lobe * 3.1 + float(b_k), b_lobe * 5.7 + 1.3, b_lobe * 2.3 + 4.1)) * 43758.5453) * 2.0 - 1.0 + vec3(0.0, 0.35, 0.0));
    vec3 b_dir = normalize(fract(sin(vec3(b_i * 12.9898, b_i * 78.233, b_i * 37.719)) * 43758.5453) * 2.0 - 1.0);
    vec3 b_off = b_lobeDir * ${W(vn)} * 0.45 + b_dir * ${W(vn)} * 0.55 * pow(fract(sin(b_i * 4.13) * 9631.7), 0.7);
    vec3 b_drift = vec3(sin(b_time * 0.23 + b_i), sin(b_time * 0.17 + b_i * 1.7), cos(b_time * 0.19 + b_i * 0.6)) * 0.05;
    float b_d = length(b_off);
    b_center = b_a.xyz + (b_off + b_drift) * b_unit;
    float b_size = 0.08 + 0.18 * fract(b_i * 0.618);
    b_scales = vec3(b_size, b_size * 0.8, b_size) * b_unit;
    // A third of the points are the body of the smoke: denser and dim. The
    // rest glow with the lamp, more near the head, each with its own share.
    float b_smoky = step(0.66, fract(b_i * 0.377));
    b_alpha = mix(0.035, 0.09, b_smoky);
    float b_glow = b_max * b_gain * exp(-b_d / 0.28) * (0.5 + 0.5 * fract(sin(b_i * 2.7) * 731.3));
    b_light = min(0.45, b_glow * mix(0.1, 0.03, b_smoky)) / b_alpha;
`,Pn=`
    // The reach of the beam: the distance along its axis to the ground.
    vec3 b_up = b_axisY / max(b_unit, 1e-6);
    float b_descent = dot(b_axis, b_up);
    float b_metres = ${W(12)};
    if (b_descent < -1e-6) b_metres = (dot(b_a.xyz - b_origin, b_up) / -b_descent) / b_unit;
    b_metres = clamp(b_metres, ${W(1)}, ${W(12)});
    // The layer of the point: the core, the body or the halo.
    float b_isCore = 1.0 - step(${W(U.body-.5)}, b_kind);
    float b_isHalo = step(${W(U.halo-.5)}, b_kind);
    float b_isBody = 1.0 - b_isCore - b_isHalo;
    vec4 b_layer = b_isCore * ${jn(Cn.core)} + b_isBody * ${jn(Cn.body)} + b_isHalo * ${jn(Cn.halo)};
    float b_count = b_isCore * ${W(56)} + b_isBody * ${W(36)} + b_isHalo * ${W(16)};
    float b_len = b_place * b_metres;
    vec3 b_at = b_a.xyz + b_axis * (b_len * b_unit);
    float b_radius = ${W(yn)} + b_len * tan(b_half);
    float b_wide = b_layer.x * b_radius + b_layer.y;
    b_center = b_at;
    b_scales = vec3(b_wide, b_wide, b_metres / b_count * 0.9) * b_unit;
    // The rotation that lays the point along the beam: +Z onto the axis.
    vec3 b_cross = cross(vec3(0.0, 0.0, 1.0), b_axis);
    b_quat = b_axis.z < -0.9999 ? vec4(1.0, 0.0, 0.0, 0.0) : normalize(vec4(b_cross, 1.0 + b_axis.z));
    // Henyey-Greenstein against its value at 90 degrees (beamPhase).
    float b_cos = dot(b_axis, normalize(b_eye - b_at));
    float b_phase = min(pow(1.1225 / (1.1225 - 0.7 * b_cos), 1.5), 3.0);
    // The light of the lamp over the width of the slice (beamRadiance).
    float b_rad = min(${W(Sn)}, ${W(xn)} * b_gain * b_smoke * b_max * b_phase
      * ${W(bn)} / max(b_radius, ${W(yn)}));
    // The haze rolls through the beam: a slow noise along it, never a solid
    // tube. The beam starts at the lens and ends softly at the floor.
    vec3 b_m = (b_at - b_origin) / max(b_unit, 1e-6);
    float b_roll = 0.62 + 0.19 * (1.0 + zeNoise(b_m * 1.4 + vec3(b_time * 0.11, b_time * 0.23, -b_time * 0.07)));
    float b_ends = smoothstep(0.0, 0.04, b_place) * (1.0 - smoothstep(0.8, 1.0, b_place));
    // The light the layer adds on the axis, and an opacity that follows it
    // (beamAlpha): a faint point never darkens what is behind it.
    float b_add = b_rad * b_layer.z * b_roll * b_ends;
    b_alpha = b_layer.w * min(1.0, b_smoke * 2.0) * smoothstep(${W(Tn)}, ${W(En)}, b_add);
    if (b_alpha <= ${W(Dn)}) b_alpha = 0.0;
    b_light = b_alpha > 0.0 ? b_add / (b_alpha * ${W(wn)}) : 0.0;
`;function Fn(e,t){let n=[`origin`,`axisY`,`eye`],r=[`unit`,`time`,`gain`,`smoke`],i=[...n.map(t=>`vec3 b_${t} = ${e(t)};`),...r.map(t=>`float b_${t} = ${e(t)};`)],a=Array.from({length:14},(e,t)=>t+1).map(t=>`  if (b_k == ${t}) { b_a = ${e(`lightA${t}`)}; b_b = ${e(`lightB${t}`)}; b_c = ${e(`lightC${t}`)}; }`).join(`
`);return`{
  ${i.join(`
  `)}
  // The seed of the point: the light it belongs to, its place along the beam
  // and its kind (0 core, 1 body, 2 halo, 3 lens, 4 flare, 5 the cloud of a mover).
  vec3 b_seed = ${e(`seed`)};
  int b_k = clamp(int(b_seed.x + 0.5), 0, 14);
  float b_place = b_seed.y;
  float b_kind = b_seed.z;
  vec4 b_a = ${e(`lightA0`)}, b_b = ${e(`lightB0`)}, b_c = ${e(`lightC0`)};
${a}
  vec3 b_center = b_a.xyz;
  vec3 b_scales = vec3(1e-4) * b_unit;
  vec4 b_quat = vec4(0.0, 0.0, 0.0, 1.0);
  float b_alpha = 0.0;
  float b_light = 0.0;
  float b_max = max(b_b.r, max(b_b.g, b_b.b));
  // A lamp that is off, a lamp with no cone and a clear air show nothing.
  if (b_b.w > 0.5 && b_c.w > -1.5 && b_max > 0.0 && b_smoke > 0.0) {
    vec3 b_axis = normalize(b_c.xyz);
    float b_half = acos(clamp(b_c.w, -1.0, 1.0));
    if (b_kind > ${W(U.flare+.5)}) {
${Nn}
    } else if (b_kind > ${W(U.lens-.5)}) {
${Mn}
    } else {
${Pn}
    }
  }
  // The hue of the lamp, never above one, times the light the point adds:
  // the colour goes far above one and the opacity stays small.
  vec3 b_hue = b_b.rgb / max(b_max, 1e-3);
  ${t.center??`vec3 bUnusedCenter`} = b_center;
  ${t.scales??`vec3 bUnusedScales`} = b_scales;
  ${t.quaternion??`vec4 bUnusedQuaternion`} = b_quat;
  ${t.rgb??`vec3 bUnusedRgb`} = b_hue * b_light;
  ${t.fade??`float bUnusedFade`} = b_alpha;
}`}function In(e){return un({gsplat:gn},{gsplat:gn},({gsplat:t})=>{if(!t)throw Error(`beam modifier: missing gsplat input`);let n=hn(t).outputs,r={seed:`vec3`},i={seed:n.center};for(let[t,n]of Object.entries(e))Array.isArray(n)?n.forEach((e,n)=>{r[`${t}${n}`]=`vec4`,i[`${t}${n}`]=e}):(r[t]=typeof n.value==`number`?`float`:`vec3`,i[t]=n);let a=new ln({inTypes:r,outTypes:{center:`vec3`,scales:`vec3`,quaternion:`vec4`,rgb:`vec3`,fade:`float`},inputs:i,globals:()=>[At],statements:({inputs:e,outputs:t})=>[Fn(t=>e[t]??`0.0`,t)]}).outputs;return{gsplat:cn({gsplat:t,center:a.center,scales:a.scales,quaternion:a.quaternion,rgb:a.rgb,opacity:mn(n.opacity,a.fade)})}})}var Ln=class{mesh;packed;uniforms;a=new A;b=new A;phase=0;lastSeconds=NaN;constructor(e){this.packed=kn(),this.uniforms=An(),this.mesh=new fe({packedSplats:this.packed,objectModifiers:[In(this.uniforms)],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,r,i){let a=this.mesh.visible;if(this.mesh.visible=e.visible&&e.amount>0,!this.mesh.visible)return this.lastSeconds=NaN,a;let o=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,i-this.lastSeconds));return this.lastSeconds=i,this.phase+=o,this.writePlace(e,t,n),this.copyLights(r),this.uniforms.time.value=this.phase,this.mesh.updateVersion(),!0}writePlace(e,t,n){let r=this.uniforms,i=this.mesh.parent;if(!i)return;i.updateMatrixWorld();let a=i.worldToLocal(this.a.set(t[0],t[1],t[2]));r.origin.value.copy(a);let o=i.worldToLocal(this.b.set(t[0],t[1]+1,t[2])).sub(a);r.axisY.value.copy(o),r.unit.value=o.length(),r.eye.value.copy(i.worldToLocal(this.b.copy(n))),r.gain.value=e.gain,r.smoke.value=e.amount}copyLights(e){let t=this.uniforms;for(let n=0;n<15;n+=1)t.lightA[n].value.copy(e.focusA[n].value),t.lightB[n].value.copy(e.focusB[n].value),t.lightC[n].value.copy(e.focusC[n].value)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}},{combineGsplat:Rn,Dyno:zn,dynoBlock:Bn,dynoFloat:G,dynoInt:Vn,dynoVec3:Hn,dynoVec4:Un,mul:Wn,splitGsplat:Gn,Gsplat:Kn}=M,K=15,qn=Vn(K),Jn=`0.2`,Yn=`${pt*pt}`,Xn=`${yn}`,Zn={smoke:{points:16e3,opacity:.03,overlap:1.1,size:[.12,.5],halo:.3,seed:0},cloud:{points:16e3,opacity:.06,overlap:1.9,size:[.4,1.2],halo:1,seed:7}};function Qn(e,t){let n=1.2207440846057596,r=[1/n,1/(n*n),1/(n*n*n)];return[(t+.5+e*r[0])%1,(t+.5+e*r[1])%1,(t+.5+e*r[2])%1]}function $n(e){let t=new j({maxSplats:0}),n=new A,r=new A,i=new be,a=new De;for(let o=0;o<e.points;o+=1){let[s,c,l]=Qn(o,e.seed*.137);n.set(s,c,l);let u=.8+o*.618034%1*.4;r.set(u,u,u);let d=.85+o*.414214%1*.15;a.setRGB(d,d,d),t.pushSplat(n,r,i,e.opacity,a)}return t}function er(){let e=()=>Hn(new A),t=()=>Un(new N);return{origin:e(),axisX:e(),axisY:e(),axisZ:e(),eye:e(),unit:G(1),size:G(.2),inner:G(0),outer:G(1),gapAt:G(0),gap:G(0),bottom:G(0),top:G(1),cloud:G(0),amount:G(0),ambient:G(0),halo:G(0),time:G(0),lightA:Array.from({length:K},t),lightB:Array.from({length:K},t),lightC:Array.from({length:K},t),lightD:Array.from({length:K},t),lightCount:G(0)}}var tr=`
  vec3 hs = hz_seed;
  float hh = zeHash(hs * 7.31 + 1.7);
  float hin = hz_inner, hout = max(hz_outer - hz_gap, hz_inner + 0.05);
  float hr = sqrt(mix(hin * hin, hout * hout, hs.y));
  if (hz_gap > 0.0 && hr > hz_gapAt) hr += hz_gap;
  // The volume turns slowly around the vertical, every point at its own
  // speed: the angle wraps, so nothing pops in or out at an edge.
  float ha = hs.x * 6.2831853 + hz_time * (0.7 + 0.6 * hh) / max(hr, 0.6);
  vec3 w = vec3(cos(ha) * hr, mix(hz_bottom, hz_top, hs.z), sin(ha) * hr);
  float hedge = (hz_inner > 0.01 ? smoothstep(hz_inner, hz_inner + 0.5, hr) : 1.0) * (1.0 - smoothstep(hz_outer - 0.6, hz_outer, hr));
  if (hz_cloud > 0.5) {
    // A layer of cloud: its top and its bottom billow, and it thins out
    // towards both of them, so it never reads as a slab.
    float hmid = (hz_bottom + hz_top) * 0.5, hthick = hz_top - hz_bottom;
    w.y = hmid + (hs.z - 0.5) * hthick + zeFbm2(vec3(w.x, 0.0, w.z) * 0.35 + hz_time * 0.6) * hthick * 0.8;
    hedge *= smoothstep(0.0, 0.35, 0.5 - abs(hs.z - 0.5));
  } else {
    hedge *= smoothstep(hz_bottom, hz_bottom + 0.4, w.y) * (1.0 - smoothstep(hz_top - 0.8, hz_top, w.y));
  }
  // The haze rolls: a short bent path of the curl, never a sink.
  w += zeDust(w * 0.35, hz_time * 20.0) * 0.3;
  // The density is a slow, low-frequency noise: rolls of haze, never grain.
  float hn = zeFbm2(w * (hz_cloud > 0.5 ? 0.3 : 0.4) + vec3(0.0, hz_time * 1.5, hz_time));
  float hdens = clamp(hz_cloud > 0.5 ? 0.4 + hn * 1.6 : 0.55 + hn * 1.2, 0.0, 1.0) * hedge;
  vec3 hp = hz_origin + hz_axisX * w.x + hz_axisY * w.y + hz_axisZ * w.z;
`,nr=`
  vec3 hsum = vec3(0.0);
  if (hz_lightCount > 0.5) {
    vec3 hv = normalize(hz_eye - hp);
    float hhr = 0.35 * hz_unit;
    for (int k = 0; k < hz_slots; k++) {
      if (lb[k].w < 0.5) continue;
      vec3 hl = hp - la[k].xyz;
      float hd = length(hl);
      vec3 hdir = hl / max(hd, 1e-4);
      // The lamp itself glows in the haze around it.
      float hnear = hz_halo * exp(-(hd * hd) / (hhr * hhr));
      float hcos = dot(hdir, lc[k].xyz);
      if (lc[k].w > -1.5 && hcos < lc[k].w) { hsum += lb[k].rgb * hnear; continue; }
      float hcone = lc[k].w > -1.5 ? smoothstep(lc[k].w, mix(lc[k].w, 1.0, ld[k].x), hcos) : 1.0;
      float hsize = max(la[k].w, 0.05);
      float hx = hd / (hsize * 6.0);
      float hwin = clamp(1.0 - hx * hx * hx * hx, 0.0, 1.0);
      float hfall = hwin * hwin / (1.0 + (hd * hd) / (hsize * hsize));
      // A lamp of the rig lights the haze with the law it lights the capture
      // (lightFalloff.aimFalloff): its force at the aim, the square of the
      // distance, a clamp near the lamp. With the pool of the focos the haze
      // at the aim got a quarter of the force, and a wide PAR showed no cone.
      float haim = ld[k].y;
      if (haim > 0.0) hfall = hwin * hwin * (haim * haim) / max(hd * hd, haim * haim * ${Yn});
      // A point of haze wider than the beam takes only the part of the
      // light the beam puts through it: a narrow mover crossing a point of
      // half a metre lights a sliver of it, not all of it. Lit whole, the
      // points smeared every narrow beam into a broad soft band (03/11);
      // the cones (BeamCones.ts) draw the narrow beam itself.
      if (lc[k].w > -1.5) {
        float hct = clamp(lc[k].w, 0.05, 1.0);
        float hbeam = ${Xn} * hz_unit + hd * sqrt(1.0 - hct * hct) / hct;
        float hpoint = max(hz_size * hz_unit, 1e-4);
        hfall *= min(1.0, (hbeam * hbeam) / (hpoint * hpoint));
      }
      // Henyey-Greenstein (g = 0.35) against its value at 90 degrees: the
      // beam is brighter when it comes toward the camera.
      float hc = dot(hdir, hv);
      float hphase = min(pow(1.1225 / (1.1225 - 0.7 * hc), 1.5), 3.0);
      hsum += lb[k].rgb * (hcone * hfall * hphase + hnear);
    }
  }
`;function rr(e){return Bn({gsplat:Kn},{gsplat:Kn},({gsplat:t})=>{if(!t)throw Error(`haze modifier: missing gsplat input`);let n=Gn(t).outputs,r={seed:`vec3`,shade:`vec3`,slots:`int`},i={seed:n.center,shade:n.rgb,slots:qn};for(let[t,n]of Object.entries(e))Array.isArray(n)?n.forEach((e,n)=>{r[`${t}${n}`]=`vec4`,i[`${t}${n}`]=e}):(r[t]=typeof n.value==`number`?`float`:`vec3`,i[t]=n);let a=new zn({inTypes:r,outTypes:{center:`vec3`,rgb:`vec3`,fade:`float`},inputs:i,globals:()=>[At],statements:({inputs:e,outputs:t})=>[ir(t=>e[t]??`0.0`,t)]}).outputs,o=Wn(n.opacity,a.fade),s=Wn(n.scales,Wn(e.size,e.unit));return{gsplat:Rn({gsplat:t,center:a.center,scales:s,rgb:a.rgb,opacity:o})}})}function ir(e,t){let n=[`origin`,`axisX`,`axisY`,`axisZ`,`eye`,`seed`,`shade`],r=[`unit`,`size`,`inner`,`outer`,`gapAt`,`gap`,`bottom`,`top`,`cloud`,`amount`,`ambient`,`halo`,`time`,`lightCount`],i=[`int hz_slots = ${e(`slots`)};`,...n.map(t=>`vec3 hz_${t} = ${e(t)};`),...r.map(t=>`float hz_${t} = ${e(t)};`)],a=t=>Array.from({length:K},(n,r)=>e(`${t}${r}`)).join(`, `);return`{
  ${i.join(`
  `)}
  vec4 la[${K}] = vec4[${K}](${a(`lightA`)});
  vec4 lb[${K}] = vec4[${K}](${a(`lightB`)});
  vec4 lc[${K}] = vec4[${K}](${a(`lightC`)});
  vec4 ld[${K}] = vec4[${K}](${a(`lightD`)});
  ${tr}
  ${nr}
  // The light gathered decides how much of the point shows: a point in the
  // dark has no opacity, so the haze never darkens the capture.
  float hm = max(hsum.r, max(hsum.g, hsum.b));
  float hlit = 1.0 - exp(-hm);
  vec3 htint = hm > 1e-4 ? hsum / hm : vec3(1.0);
  // The lit haze ADDS its light to the image (BeamCones.ts): it gives back
  // the same light as before but takes away only a fifth of what is behind
  // it, so a lit smoke is a glow and never a grey veil over the capture. The
  // ambient of the cloud still reads as a grey cloud.
  float hbody = hz_amount * hdens;
  float hshow = ${Jn} * hlit + hz_ambient;
  vec3 hgive = htint * hlit + vec3(0.5) * hz_shade * hz_ambient;
  float hfade = clamp(hbody * hshow, 0.0, 1.0);
  ${t.center??`vec3 hunusedCenter`} = hp;
  ${t.rgb??`vec3 hunusedRgb`} = hgive * hbody / max(hfade, 1e-4);
  ${t.fade??`float hunusedFade`} = hfade;
}`}var ar=class{kind;mesh;packed;uniforms;recipe;lastSeconds=NaN;phase=0;a=new A;b=new A;constructor(e,t){this.kind=t,this.recipe=Zn[t],this.packed=$n(this.recipe),this.uniforms=er(),this.uniforms.cloud.value=+(t===`cloud`),this.uniforms.halo.value=this.recipe.halo,this.mesh=new fe({packedSplats:this.packed,objectModifiers:[rr(this.uniforms)],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,r,i){let a=this.mesh.visible;if(this.mesh.visible=e.visible&&e.amount>0,!this.mesh.visible)return this.lastSeconds=NaN,a;let o=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,i-this.lastSeconds));return this.lastSeconds=i,this.phase+=o*e.drift,this.writePlace(e,t,n),this.copyLights(r),this.mesh.updateVersion(),!0}writePlace(e,t,n){let r=this.uniforms,i=this.mesh.parent;if(!i)return;i.updateMatrixWorld();let a=i.worldToLocal(this.a.set(t[0],t[1],t[2]));r.origin.value.copy(a);let o=(e,n,a,o)=>{e.copy(i.worldToLocal(this.b.set(t[0]+n,t[1]+a,t[2]+o))).sub(r.origin.value)};o(r.axisX.value,1,0,0),o(r.axisY.value,0,1,0),o(r.axisZ.value,0,0,1),r.unit.value=r.axisY.value.length(),r.eye.value.copy(i.worldToLocal(this.b.copy(n))),r.inner.value=e.inner,r.outer.value=e.outer,r.gapAt.value=e.gapAt,r.gap.value=e.gap,r.bottom.value=e.bottom,r.top.value=e.top,r.amount.value=e.amount,r.ambient.value=e.ambient,r.time.value=this.phase,r.size.value=or(e,this.recipe)}copyLights(e){let t=this.uniforms;for(let n=0;n<K;n+=1)t.lightA[n].value.copy(e.focusA[n].value),t.lightB[n].value.copy(e.focusB[n].value),t.lightC[n].value.copy(e.focusC[n].value),t.lightD[n].value.copy(e.focusD[n].value);t.lightCount.value=e.focusCount.value}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}};function or(e,t){let n=Math.max(e.outer,e.inner+.05),r=Math.PI*(n*n-e.inner*e.inner)-Math.PI*Math.max(0,e.gap)*(n+e.inner)*.5,i=Math.max(.1,r)*Math.max(.1,e.top-e.bottom),a=Math.cbrt(i/Math.max(1,t.points));return Math.min(t.size[1],Math.max(t.size[0],a*t.overlap))}var sr=.04,cr=225,lr=180,ur=.06,dr=.001;function fr(e){let t=Math.hypot(e[0],e[1],e[2]);return t>1e-9?[e[0]/t,e[1]/t,e[2]/t]:[0,0,1]}function pr(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function mr(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=pr(t,e),o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2];return[e[0]*r+a[0]*i+t[0]*o*(1-r),e[1]*r+a[1]*i+t[1]*o*(1-r),e[2]*r+a[2]*i+t[2]*o*(1-r)]}function hr(e,t,n){let r=[0,1,0],i=mr(e,r,t),a=pr(i,r);return fr(mr(i,Math.hypot(a[0],a[1],a[2])>1e-6?fr(a):[1,0,0],n))}function gr(e,t,n,r){let i=t-e,a=Math.abs(r*n);return Math.abs(i)<=a?t:e+Math.sign(i)*a}function _r(){return{commanded:{pan:0,tilt:0},shown:{pan:0,tilt:0}}}function vr(){return{on:!1,position:[0,0,0],direction:[0,0,1],cosCone:-2,edge:.25,size:1,aim:0,color:[0,0,0]}}function yr(e,t,n){if(!t)return vr();let r=[t.x,t.height,t.z],i=fr([t.aimX-t.x,t.aimHeight-t.height,t.aimZ-t.z]),a=i;if(e.kind===`moving`){let e=y.moveScale*t.moveScale;a=hr(i,(n?.shown.pan??0)*e*Math.PI/180,(n?.shown.tilt??0)*e*Math.PI/180)}let o=e.dimmer*t.force*y.force,s=[e.color[0]*o,e.color[1]*o,e.color[2]*o];return{on:s[0]>0||s[1]>0||s[2]>0,position:r,direction:a,cosCone:Math.cos(sr+.96*t.opening),edge:t.edge,size:t.size,aim:vt(r,[t.aimX,t.aimHeight,t.aimZ]),color:s}}var br={lights:[],version:0,active:!1,motors:[],mirrorVersion:-1,rigVersion:-1,running(){return this.active},tick(e){let t=Math.max(0,e),n=k.fixtures,r=!1;n.forEach((e,n)=>{if(e.kind!==`moving`)return;let i=this.motors[n];if(!i)return;let a=gr(i.commanded.pan,e.panDeg,t,cr),o=gr(i.commanded.tilt,e.tiltDeg,t,lr);i.commanded.pan=a,i.commanded.tilt=o;let s=1-Math.exp(-t/ur),c=(e,t)=>Math.abs(t-e)<dr?t:e+(t-e)*s,l=c(i.shown.pan,a),u=c(i.shown.tilt,o);(l!==i.shown.pan||u!==i.shown.tilt)&&(i.shown.pan=l,i.shown.tilt=u,r=!0)}),this.active=r,(r||k.version!==this.mirrorVersion||y.version!==this.rigVersion)&&(this.mirrorVersion=k.version,this.rigVersion=y.version,this.lights=n.map((e,t)=>yr(e,y.fixtures[t],this.motors[t])),this.version+=1)},reset(){this.motors=ie.map(()=>_r()),this.lights=ie.map(()=>vr()),this.active=!1,this.mirrorVersion=-1,this.rigVersion=-1,this.version+=1}};br.motors=ie.map(()=>_r()),br.lights=ie.map(()=>vr());var xr=[440,470,500,530,560,590,620,650],Sr=550,Cr=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function wr(e,t,n=7){let r=new Float64Array(e*e),i=e/2,a=Math.PI*2/n,o=Array.from({length:3},(e,n)=>({x:i+(Cr(n*3+1)-.5)*t*1.4,y:i+(Cr(n*3+2)-.5)*t*1.4,r:t*(.02+.03*Cr(n*3+3))}));for(let n=0;n<e;n+=1)for(let s=0;s<e;s+=1){let c=0;for(let e=0;e<4;e+=1)for(let r=0;r<4;r+=1){let l=s+(r+.5)/4-.5,u=n+(e+.5)/4-.5,d=l-i,f=u-i,p=Math.atan2(f,d),m=Math.cos(Math.floor(.5+p/a)*a-p)*Math.hypot(d,f)<=t*(1+.006*Math.sin(p*23+1.3));for(let e of o)Math.hypot(l-e.x,u-e.y)<e.r&&(m=!1);m&&(c+=1)}r[n*e+s]=c/16}return r}function Tr(e,t){let n=e.length;for(let r=1,i=0;r<n;r+=1){let a=n>>1;for(;i&a;a>>=1)i^=a;i^=a,r<i&&([e[r],e[i]]=[e[i],e[r]],[t[r],t[i]]=[t[i],t[r]])}for(let r=2;r<=n;r<<=1){let i=-2*Math.PI/r,a=Math.cos(i),o=Math.sin(i);for(let i=0;i<n;i+=r){let n=1,s=0;for(let c=0;c<r/2;c+=1){let l=i+c,u=l+r/2,d=e[u]*n-t[u]*s,f=e[u]*s+t[u]*n;e[u]=e[l]-d,t[u]=t[l]-f,e[l]=e[l]+d,t[l]=t[l]+f;let p=n*a-s*o;s=n*o+s*a,n=p}}}}function Er(e,t){let n=Float64Array.from(e),r=new Float64Array(t*t),i=new Float64Array(t),a=new Float64Array(t);for(let e of[!0,!1])for(let o=0;o<t;o+=1){for(let s=0;s<t;s+=1){let c=e?o*t+s:s*t+o;i[s]=n[c],a[s]=r[c]}Tr(i,a);for(let s=0;s<t;s+=1){let c=e?o*t+s:s*t+o;n[c]=i[s],r[c]=a[s]}}let o=new Float64Array(t*t),s=t/2;for(let e=0;e<t;e+=1)for(let i=0;i<t;i+=1){let a=(e+s)%t*t+(i+s)%t;o[e*t+i]=n[a]*n[a]+r[a]*r[a]}return o}function Dr(e){let t=0,n=0,r=0;return e<440?(t=(440-e)/60,r=1):e<490?(n=(e-440)/50,r=1):e<510?(n=1,r=(510-e)/20):e<580?(t=(e-510)/70,n=1):e<645?(t=1,n=(645-e)/65):t=1,[t,n,r]}function Or(e=256,t=7){let n=Er(wr(e,e/7,t),e),r=e/2,i=(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a,c=(t,r)=>t>=0&&r>=0&&t<e&&r<e?n[r*e+t]:0;return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s},a=new Float64Array(e*e*3),o=[0,0,0];for(let t of xr){let n=Dr(t),s=Sr/t;for(let e=0;e<3;e+=1)o[e]+=n[e];for(let t=0;t<e;t+=1)for(let o=0;o<e;o+=1){let c=i(r+(o-r)*s,r+(t-r)*s),l=(t*e+o)*3;a[l]=a[l]+c*n[0],a[l+1]=a[l+1]+c*n[1],a[l+2]=a[l+2]+c*n[2]}}let s=0;for(let e=0;e<a.length;e+=1)a[e]=a[e]/o[e%3],s=Math.max(s,a[e]);let c=s*3e-5,l=Math.log(1+s/c),u=new Uint8Array(e*e*4);for(let t=0;t<e;t+=1)for(let n=0;n<e;n+=1){let i=Math.hypot(n-r,t-r)/r,o=i>=1?0:i<=.6?1:.5+.5*Math.cos((i-.6)/.4*Math.PI),s=(t*e+n)*3,d=(t*e+n)*4,f=0;for(let e=0;e<3;e+=1){let t=Math.log(1+a[s+e]/c)/l*o;u[d+e]=Math.round(Math.min(1,Math.max(0,t))*255),f=Math.max(f,u[d+e])}u[d+3]=f}return u}var kr=e=>Number.isInteger(e)?`${e}.0`:String(e),Ar=r(5).map((e,t)=>`  color += texture2D(map, clamp(0.5 + c * (1.0 + shift * ${kr(1-t/4*2)}), 0.0, 1.0)).rgb * vec3(${e.map(kr).join(`, `)});`).join(`
`),jr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Mr=`
#define LAMP_MAX 16
uniform sampler2D map;
uniform float aspect;
uniform float amount;
uniform float aberration;
uniform float edgeOnly;
uniform float flare;
uniform float ghosts;
uniform float star;
uniform float veil;
uniform int lampCount;
uniform vec4 lampPlace[LAMP_MAX];
uniform vec3 lampTint[LAMP_MAX];
uniform vec3 veilColor;
uniform sampler2D starMap;
varying vec2 vUv;
#define STAR_REACH 0.55

// The iris: the distance of a point to the centre along the normal of the
// nearest of its seven blades (a heptagon whose edges are flat).
float iris(vec2 d) {
  float seg = 6.2831853 / ${kr(7)};
  float a = atan(d.y, d.x) + 0.3;
  return cos(floor(0.5 + a / seg) * seg - a) * length(d);
}

// One ghost of a lamp: the image of the iris on the line from the lamp
// through the centre, soft at the edge and a little brighter on the rim.
// Each channel sits a little farther and is a little bigger than the next
// one (the dispersion of the glass), so the rim has a fringe of colour.
vec3 ghost(vec2 p, vec2 lamp, float t, float radius, vec3 coating) {
  vec3 shape;
  for (int c = 0; c < 3; c++) {
    float k = float(c) - 1.0;
    vec2 at = lamp + (-2.0 * lamp) * (t * (1.0 - 0.012 * k));
    float r = radius * (1.0 - 0.035 * k);
    float d = iris(p - vec2(at.x * aspect, at.y));
    float inside = 1.0 - smoothstep(r * 0.78, r, d);
    shape[c] = inside * (0.7 + 0.3 * smoothstep(r * 0.45, r, d));
  }
  return shape * mix(coating, vec3(1.0), 0.45);
}

void main() {
  vec2 c = vUv - 0.5;
  // The radius of the pixel: 0 at the centre, 1 at a corner.
  float r = length(vec2(c.x * aspect, c.y)) / length(vec2(0.5 * aspect, 0.5));
  float zone = mix(1.0, smoothstep(0.15, 1.0, r), edgeOnly);
  float shift = aberration * amount * 0.018 * zone;
  vec3 color = vec3(0.0);
${Ar}

  // The flare: the pixel in the space of the device, with the x stretched by
  // the aspect so the discs stay round.
  vec2 p = vec2(c.x * aspect, c.y) * 2.0;
  vec3 glare = vec3(0.0);
  for (int i = 0; i < LAMP_MAX; i++) {
    if (i >= lampCount) break;
    vec4 lamp = lampPlace[i];
    float w = lamp.z;
    if (w <= 0.0) continue;
    vec3 tint = lampTint[i];
    vec2 d = p - vec2(lamp.x * aspect, lamp.y);
    float dist = length(d);
    // The lamp burned to white at its centre, its colour in the glare.
    float core = exp(-dist / 0.012);
    float halo = 0.2 / pow(1.0 + dist / 0.05, 2.5);
    vec3 light = mix(tint, vec3(1.0), 0.85) * core * 1.3 + mix(tint, vec3(1.0), 0.2) * halo;
    // The star: the diffraction of the iris, as long as STAR_REACH of the
    // height of the frame at full strength.
    vec2 st = d / (STAR_REACH * (0.6 + 0.4 * w)) * 0.5 + 0.5;
    if (all(greaterThan(st, vec2(0.0))) && all(lessThan(st, vec2(1.0)))) {
      light += texture2D(starMap, st).rgb * mix(tint, vec3(1.0), 0.5) * star * 0.9;
    }
    vec3 row = ghost(p, lamp.xy, 0.38, 0.028, vec3(0.55, 1.0, 0.6)) * 0.07
      + ghost(p, lamp.xy, 0.7, 0.07, vec3(0.8, 0.55, 1.0)) * 0.035
      + ghost(p, lamp.xy, 1.05, 0.045, vec3(1.0, 0.75, 0.45)) * 0.06
      + ghost(p, lamp.xy, 1.35, 0.16, vec3(0.5, 0.8, 1.0)) * 0.015;
    glare += w * (light + row * tint * ghosts * 3.0);
  }
  vec3 lit = clamp((glare + mix(veilColor, vec3(dot(veilColor, vec3(0.333))), 0.4) * veil * 0.05) * flare * amount, 0.0, 1.0);
  gl_FragColor = vec4(1.0 - (1.0 - color) * (1.0 - lit), 1.0);
}
`,Nr=class{texture=null;textureWidth=0;textureHeight=0;material;quad;scene=new Ne;camera=new ve(-1,1,1,-1,0,1);bufferSize=new ce;projected=new A;viewPosition=new A;lens=[0,0,0];places=Array.from({length:16},()=>new N);tints=Array.from({length:16},()=>new A);veil=new A;star;constructor(){this.star=new Te(Or(),256,256,ye),this.star.minFilter=Ae,this.star.magFilter=Ae,this.star.generateMipmaps=!1,this.star.needsUpdate=!0,this.material=new he({uniforms:{map:{value:null},aspect:{value:1},amount:{value:0},aberration:{value:0},edgeOnly:{value:0},flare:{value:0},ghosts:{value:0},star:{value:0},veil:{value:0},lampCount:{value:0},lampPlace:{value:this.places},lampTint:{value:this.tints},veilColor:{value:this.veil},starMap:{value:this.star}},vertexShader:jr,fragmentShader:Mr,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1}),this.quad=new _e(new Ce(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}render(e,t,n){let r=Math.min(1,Math.max(0,n.amount));if(!(r>0))return!1;e.getDrawingBufferSize(this.bufferSize);let i=this.bufferSize.x,a=this.bufferSize.y;if(!(i>0)||!(a>0))return!1;this.ensureTexture(i,a),e.copyFramebufferToTexture(this.texture);let o=n.state,s=this.material.uniforms;s.aspect.value=i/a,s.amount.value=r,s.aberration.value=o.aberration,s.edgeOnly.value=o.edge,s.flare.value=o.flare,s.ghosts.value=o.ghosts,s.star.value=o.star,s.veil.value=o.veil,s.lampCount.value=this.writeLamps(t,n.lamps),s.veilColor.value=this.veil;let c=e.autoClear;return e.autoClear=!1,e.render(this.scene,this.camera),e.autoClear=c,!0}dispose(){this.texture?.dispose(),this.texture=null,this.textureWidth=0,this.textureHeight=0,this.quad.geometry.dispose(),this.material.dispose(),this.star.dispose()}writeLamps(e,t){e.getWorldPosition(this.projected),this.lens[0]=this.projected.x,this.lens[1]=this.projected.y,this.lens[2]=this.projected.z,this.veil.set(0,0,0);let n=Math.min(16,t.length);for(let r=0;r<n;r+=1){let n=t[r],i=this.places[r],a=this.tints[r];i.set(0,0,0,0);let o=l(n,this.lens);if(!(o>0)||(this.viewPosition.set(n.position[0],n.position[1],n.position[2]).applyMatrix4(e.matrixWorldInverse),this.viewPosition.z>-1e-4))continue;this.projected.set(n.position[0],n.position[1],n.position[2]).project(e);let s=this.projected.x,c=this.projected.y;if(!Number.isFinite(s)||!Number.isFinite(c))continue;let u=Math.max(n.color[0],n.color[1],n.color[2],1e-6);a.set(n.color[0]/u,n.color[1]/u,n.color[2]/u),i.set(s,c,o*C(s,c),0);let d=o*(1-Math.min(1,Math.max(0,(Math.max(Math.abs(s),Math.abs(c))-1.35)/(2.2-1.35))));this.veil.addScaledVector(a,d)}return n}ensureTexture(e,t){if(this.texture&&this.textureWidth===e&&this.textureHeight===t)return;this.texture?.dispose();let n=new ge(e,t);n.minFilter=Ae,n.magFilter=Ae,n.generateMipmaps=!1,this.texture=n,this.textureWidth=e,this.textureHeight=t,this.material.uniforms.map.value=n}},Pr=.02,Fr=.4;function Ir(e,t){let n=0,r=0,i=0,a=0;if(e.forEach((e,o)=>{if(!t[ie[o]?.zone??e.zone])return;let s=Math.max(0,e.dimmer);if(s<=0)return;let c=e.color;n+=c[0]*s,r+=c[1]*s,i+=c[2]*s,a+=s}),a<Pr)return null;let o=[n/a,r/a,i/a],s=Math.max(o[0],o[1],o[2]);return s<=0?null:[o[0]/s,o[1]/s,o[2]/s]}var Lr=class{color=[0,0,0];lit=!1;get value(){return this.lit?this.color:null}update(e,t){if(!e)return this.value;if(!this.lit)return this.color[0]=e[0],this.color[1]=e[1],this.color[2]=e[2],this.lit=!0,this.color;let n=1-Math.exp(-Math.max(0,t)/Fr),[r,i,a]=this.color;return this.color[0]=r+(e[0]-r)*n,this.color[1]=i+(e[1]-i)*n,this.color[2]=a+(e[2]-a)*n,this.color}},{add:q,clamp:Rr,combine:zr,combineGsplat:Br,dot:Vr,dynoBlock:Hr,dynoConst:J,dynoFloat:Y,dynoVec3:X,exp:Ur,fract:Wr,length:Gr,lessThan:Kr,max:qr,mix:Jr,mul:Z,neg:Yr,select:Xr,sin:Zr,smoothstep:Q,split:Qr,splitGsplat:$r,sub:$,Gsplat:ei}=M;function ti(){return{opacity:Y(1),glowCenter:X(new A),glowInvRadius:Y(1),glowColor:X(new A(1,1,1)),glowAmount:Y(0),glowZones:X(new A(1,1,1)),zoneCenter:X(new A),zoneFront:Y(1e6),zoneMiddle:Y(2e6),zoneEdge:Y(.15),zoneVisible:X(new A(1,1,1)),zoneUp:X(new A(0,1,0)),zoneCeiling:X(new A(1e6,1e6,1e6)),zoneCeilingSoft:Y(1),zoneHorizon:Y(1e6),zoneHorizonSoft:Y(1),zoneStreak:Y(1e6),zoneStreakSoft:Y(1),zoneStreakFloor:Y(1e6),zoneScatter:Y(.35),zoneGain:X(new A(1,1,1)),layerTint:X(new A(0,0,0)),layerColorFront:X(new A(1,1,1)),layerColorMiddle:X(new A(1,1,1)),layerColorBack:X(new A(1,1,1)),layerColor2Middle:X(new A(1,1,1)),layerColor2Back:X(new A(1,1,1))}}function ni(e,t){return e.gain===t.gain&&e.tint===t.tint&&e.color[0]===t.color[0]&&e.color[1]===t.color[1]&&e.color[2]===t.color[2]&&e.color2[0]===t.color2[0]&&e.color2[1]===t.color2[1]&&e.color2[2]===t.color2[2]}function ri(e,t){return e.gain===t.gain&&e.tint===t.tint}function ii(e,t){return ni(e.front,t.front)&&ni(e.middle,t.middle)&&ni(e.back,t.back)}function ai(e,t){return t.front.tint!==0||t.middle.tint!==0||t.back.tint!==0?!ii(e,t):!ri(e.front,t.front)||!ri(e.middle,t.middle)||!ri(e.back,t.back)}function oi(){let e=ti(),t=J(`float`,0),n=J(`float`,1),r=J(`float`,.5),i=J(`float`,.25),a=J(`vec3`,new A(1,0,1)),o=J(`vec3`,new A(127.1,311.7,74.7)),s=J(`float`,43758.5453),c=J(`float`,.04),l=J(`float`,91.7),u=J(`float`,57.3),d=J(`vec3`,new A(.2126,.7152,.0722)),f=J(`float`,1.6),p=J(`float`,2),m=jt(),h=Mt(),g=(g,{gsplat:_})=>{if(!_)throw Error(`visual modifier: missing gsplat input`);let v=$r(_).outputs,y=v.center,b=Z($(y,e.zoneCenter),a),x=Gr(b),S=$(n,Q($(e.zoneFront,e.zoneEdge),q(e.zoneFront,e.zoneEdge),x)),C=Q($(e.zoneMiddle,e.zoneEdge),q(e.zoneMiddle,e.zoneEdge),x),w=qr($($(n,S),C),t),T=Qr(e.zoneVisible).outputs,E=zr({vectorType:`vec3`,x:S,y:w,z:C}),D=Vr($(y,e.zoneCenter),e.zoneUp),O=Qr(e.zoneCeiling).outputs,ee=$(n,Q(O.x,q(O.x,e.zoneCeilingSoft),D)),k=$(n,Q(O.y,q(O.y,e.zoneCeilingSoft),D)),te=$(n,Q(O.z,q(O.z,e.zoneCeilingSoft),D)),ne=$(n,Q(e.zoneHorizon,q(e.zoneHorizon,e.zoneHorizonSoft),x)),re=Qr(v.scales).outputs,ie=qr(qr(re.x,re.y),re.z),ae=Z(qr(C,Q(e.zoneStreakFloor,q(e.zoneStreakFloor,e.zoneCeilingSoft),D)),Q(e.zoneStreak,q(e.zoneStreak,e.zoneStreakSoft),ie)),oe=Z(ne,$(n,ae)),A=Z(q(q(Z(Z(S,T.x),ee),Z(Z(w,T.y),k)),Z(Z(C,T.z),te)),oe),j=Wr(Z(Zr(Vr(y,o)),s)),se=Q($(j,c),q(j,c),A),ce=Ft(y,E,v.rgb,v.scales,v.quaternion,se,v.index,T.x,m,h,g),le=Z($(n,se),e.zoneScatter),ue=q(q(y,Z(zr({vectorType:`vec3`,x:Zr(Z(j,l)),y:q(r,j),z:Zr(Z(j,u))}),le)),ce.offset),de=Z($(y,e.glowCenter),e.glowInvRadius),fe=Vr(E,e.glowZones),pe=Ur(Yr(Z(Vr(de,de),p))),me=Z(e.glowAmount,Z(pe,fe)),he=ce.color,ge=q(he,Z(Z(e.glowColor,me),q(i,he))),_e=Qr(e.zoneGain).outputs,M=Qr(e.layerTint).outputs,ve=Qr(b).outputs,ye=Xr(Kr(ve.x,t),n,t),be=Xr(Kr(ve.z,t),n,t),xe=$(q(ye,be),Z(p,Z(ye,be))),Se=Jr(e.layerColorMiddle,e.layerColor2Middle,xe),Ce=Jr(e.layerColorBack,e.layerColor2Back,xe),we=q(q(Z(e.layerColorFront,S),Z(Se,w)),Z(Ce,C)),Te=Rr(q(q(Z(M.x,S),Z(M.y,w)),Z(M.z,C)),t,n),Ee=Rr(q(q(Z(_e.x,S),Z(_e.y,w)),Z(_e.z,C)),t,n);return{gsplat:Br({gsplat:_,center:ue,rgb:Rr(Z(Jr(ge,Z(Z(Vr(ge,d),we),f),Te),Ee),t,n),opacity:Z(Z(v.opacity,e.opacity),ce.keep),scales:ce.scales,quaternion:ce.quaternion})}},_=e=>Hr({gsplat:ei},{gsplat:ei},g.bind(null,e)),v=_(!1),y=_(!0),x=null;return{modifier:v,liteModifier:y,uniforms:e,effects:m,shadow:h,write(t){e.opacity.value=t.values[b.opacity]},writeZones(t,n,r,i,a){e.zoneCenter.value.set(t[0]??0,t[1]??0,t[2]??0),e.zoneFront.value=n,e.zoneMiddle.value=r,e.zoneVisible.value.set(i[0]??1,i[1]??1,i[2]??1),a&&(e.zoneUp.value.set(...a.up),e.zoneCeiling.value.set(...a.ceiling),e.zoneCeilingSoft.value=a.ceilingSoft,e.zoneHorizon.value=a.horizon,e.zoneHorizonSoft.value=a.horizonSoft,e.zoneStreak.value=a.streak,e.zoneStreakSoft.value=a.streakSoft,e.zoneStreakFloor.value=a.streakFloor)},writeLayers(t){let n=x;return x=t,e.zoneGain.value.set(t.front.gain,t.middle.gain,t.back.gain),e.layerTint.value.set(t.front.tint,t.middle.tint,t.back.tint),e.layerColorFront.value.set(t.front.color[0],t.front.color[1],t.front.color[2]),e.layerColorMiddle.value.set(t.middle.color[0],t.middle.color[1],t.middle.color[2]),e.layerColorBack.value.set(t.back.color[0],t.back.color[1],t.back.color[2]),e.layerColor2Middle.value.set(t.middle.color2[0],t.middle.color2[1],t.middle.color2[2]),e.layerColor2Back.value.set(t.back.color2[0],t.back.color2[1],t.back.color2[2]),n===null||ai(n,t)},writeGlow(t,n,r,i,a){e.glowCenter.value.set(t[0]??0,t[1]??0,t[2]??0),e.glowInvRadius.value=1/Math.max(.001,n),e.glowColor.value.set(r[0]??0,r[1]??0,r[2]??0),e.glowAmount.value=Math.max(0,i),e.glowZones.value.set(a[0]??0,a[1]??0,a[2]??0)}}}var si=[1,.5,0],ci=.3,li=.4,ui={state:{enabled:!0,zones:[...si]},version:0,set(e){return e.enabled!==void 0&&(this.state.enabled=e.enabled),e.zones&&(this.state.zones=[e.zones[0],e.zones[1],e.zones[2]]),this.version+=1,this.state}};function di(e,t){let n=[String(t)];for(let t of e)n.push(t?t.map(e=>Math.round(e*100)).join(`,`):`-`);return n.join(`|`)}var fi=class{settle;fade;slots;constructor(e=4,t=ci,n=li){this.settle=t,this.fade=n,this.slots=Array.from({length:e},()=>({baked:null,pending:null,still:0,level:0}))}step(e,t){let n=Math.max(0,Number.isFinite(t)?t:0)/Math.max(.01,this.fade),r=-1,i=!1;return this.slots.forEach((a,o)=>{let s=e[o]??null;s===a.pending?a.still+=Math.max(0,t):(a.pending=s,a.still=0);let c=s!==null&&s===a.baked,l=c?Math.min(1,a.level+n):Math.max(0,a.level-n);l!==a.level&&(i=!0),a.level=l,r<0&&s!==null&&!c&&a.level<=0&&a.still>=this.settle&&(r=o)}),{bake:r,moved:i}}baked(e){let t=this.slots[e];t&&(t.baked=t.pending)}weight(e){let t=this.slots[e]?.level??0;return t*t*(3-2*t)}},pi=.05,mi=.3,hi=.3,gi=1.5;function _i(e,t,n){let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let t of e)for(let e=0;e<3;e+=1)r[e]=Math.min(r[e],t[e]),i[e]=Math.max(i[e],t[e]);let a=[0,1,2].map(e=>Math.max(2,Math.ceil((i[e]-r[e])/t)));return{min:[r[0],r[1],r[2]],dims:a,voxel:t,zone:n}}new Uint32Array(new Float32Array(1).buffer);var{Dyno:vi,dynoBlock:yi,dynoFloat:bi,dynoInt:xi,dynoSampler3D:Si,dynoVec3:Ci,dynoVec4:wi,readPackedSplat:Ti,splitGsplat:Ei}=M,Di=15,Oi=e=>Number.isInteger(e)?`${e}.0`:`${e}`,ki=`
vec3 shQuatVec(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 shNormal(vec3 s, vec4 q) {
  float m = min(s.x, min(s.y, s.z));
  vec3 n = s.z == m ? vec3(0.0, 0.0, 1.0) : (s.y == m ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  return shQuatVec(q, n);
}
float shMarch(sampler3D grid, vec3 p, vec3 N, vec4 lamp, vec3 gmin, vec3 gmax, vec3 ginv, float h, float density, int maxSteps) {
  if (lamp.w < 0.5) return 1.0;
  vec3 Lv = lamp.xyz - p;
  float d = length(Lv);
  if (d < 1e-6) return 1.0;
  vec3 L = Lv / d;
  float side = dot(N, L) >= 0.0 ? 1.0 : -1.0;
  vec3 q = p + N * (side * ${Oi(gi)} * h) + L * (${Oi(2)} * h);
  vec3 safe = vec3(abs(L.x) > 1e-6 ? L.x : 1e-6, abs(L.y) > 1e-6 ? L.y : 1e-6, abs(L.z) > 1e-6 ? L.z : 1e-6);
  vec3 t0 = (gmin - q) / safe;
  vec3 t1 = (gmax - q) / safe;
  vec3 tn = min(t0, t1);
  vec3 tf = max(t0, t1);
  // Each splat starts its march at its own fraction of a voxel: the steps of
  // neighbours never line up, so the grid never shows as rings of light.
  float jitter = fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  float enter = max(0.0, max(tn.x, max(tn.y, tn.z))) + jitter * h;
  float leave = min(d - ${Oi(2)} * h, min(tf.x, min(tf.y, tf.z)));
  int steps = min(maxSteps, int(max(0.0, floor((leave - enter) / h))));
  vec3 uvw = (q + L * enter - gmin) * ginv;
  vec3 duvw = L * h * ginv;
  float tau = 0.0;
  for (int k = 0; k < steps; k++) {
    tau += textureLod(grid, uvw, 0.0).r * density;
    if (tau > ${Oi(6)}) break;
    uvw += duvw;
  }
  return exp(-tau);
}
`;function Ai(){let e=new xe(new Uint16Array(1),1,1,1);return e.format=je,e.type=Se,e.needsUpdate=!0,{grid:Si(e),gridMin:Ci(new A),gridMax:Ci(new A(1,1,1)),gridInv:Ci(new A(1,1,1)),voxel:bi(pi),density:bi(1),zoneCenter:Ci(new A),reach:bi(0),on:bi(0),maxSteps:xi(160),lampSlots:xi(4),lamps:Array.from({length:4},()=>wi(new N))}}function ji(e,t){return yi({index:`int`},{rgba8:`vec4`},({index:n})=>{if(!n)throw Error(`shadow bake: missing index`);let r=Ei(Ti(e.dyno,n)).outputs,i=Object.fromEntries(t.lamps.map((e,t)=>[`lamp${t}`,e]));return{rgba8:new vi({inTypes:{active:`bool`,center:`vec3`,scales:`vec3`,quaternion:`vec4`,grid:`sampler3D`,gridMin:`vec3`,gridMax:`vec3`,gridInv:`vec3`,voxel:`float`,density:`float`,zoneCenter:`vec3`,reach:`float`,on:`float`,maxSteps:`int`,lampSlots:`int`,...Object.fromEntries(t.lamps.map((e,t)=>[`lamp${t}`,`vec4`]))},outTypes:{vis:`vec4`},inputs:{active:r.active,center:r.center,scales:r.scales,quaternion:r.quaternion,grid:t.grid,gridMin:t.gridMin,gridMax:t.gridMax,gridInv:t.gridInv,voxel:t.voxel,density:t.density,zoneCenter:t.zoneCenter,reach:t.reach,on:t.on,maxSteps:t.maxSteps,lampSlots:t.lampSlots,...i},globals:()=>[ki],statements:({inputs:e,outputs:t})=>{let n=t=>e[t]??`0.0`;return[`{
  vec4 vis = vec4(1.0);
  vec3 p = ${n(`center`)};
  // Only FRENTE and MEIO take shadows: the FUNDO keeps all the light.
  vec3 flatP = (p - ${n(`zoneCenter`)}) * vec3(1.0, 0.0, 1.0);
  if (${n(`active`)} && ${n(`on`)} > 0.5 && length(flatP) < ${n(`reach`)}) {
    vec3 N = shNormal(${n(`scales`)}, ${n(`quaternion`)});
    // One march in a loop the compiler cannot unroll: written four times, it
    // was half of the time the page took to open.
    for (int k = 0; k < ${n(`lampSlots`)}; k++) {
      vec4 lamp = k == 0 ? ${n(`lamp0`)} : (k == 1 ? ${n(`lamp1`)} : (k == 2 ? ${n(`lamp2`)} : ${n(`lamp3`)}));
      float one = shMarch(${n(`grid`)}, p, N, lamp, ${n(`gridMin`)}, ${n(`gridMax`)}, ${n(`gridInv`)}, ${n(`voxel`)}, ${n(`density`)}, ${n(`maxSteps`)});
      vis = vec4(k == 0 ? one : vis.x, k == 1 ? one : vis.y, k == 2 ? one : vis.z, k == 3 ? one : vis.w);
    }
  }
  ${t.vis??`vec4 shUnused`} = vis;
}`]}}).outputs.vis}})}var Mi=class e{renderer;bytes;shadow;stats={gridBuilds:0,gridMs:0,warmMs:0,uploadMs:0,gridDims:[0,0,0],bakes:[0,0,0,0]};readbacks;u=Ai();reader;count;schedule=new fi;grid=null;gridVersion=0;gridKey=null;worker=null;job=0;jobKey=null;clock=NaN;onLevel=0;weights=[NaN,NaN,NaN,NaN];corner=new A;places=Array.from({length:4},()=>Array.from({length:4},()=>null));keys=Array.from({length:4},()=>null);disposed=!1;constructor(e,t,n,r){this.renderer=e,this.bytes=n,this.shadow=r,this.count=t.numSplats,this.reader=ji(t,this.u),this.readbacks=this.shadow.maps.map(t=>{let n=new se({renderer:e});n.ensureCapacity(this.count);let r=n.getTexture();return r&&(t.value=r),n})}warm(){let e=performance.now();this.u.on.value=0;for(let e of this.readbacks)e.render({reader:this.reader,count:this.count,renderer:this.renderer});this.stats.warmMs=performance.now()-e}update(e,t,n){if(this.disposed)return!1;let r=g.now()/1e3,a=Number.isNaN(this.clock)?0:Math.min(.25,r-this.clock);this.clock=r,n&&this.ensureGrid(e,t,n);let o=t.effects.focusA;for(let e=0;e<4;e+=1){let t=this.places[e];for(let n=0;n<4;n+=1){let r=e*4+n,i=r<Di?o[r]?.value:void 0;t[n]=i?[i.x,i.y,i.z]:null}this.keys[e]=this.grid&&n?di(t,this.gridVersion):null}let{bake:s,moved:c}=this.schedule.step(this.keys,a);s>=0&&this.bakeFamily(s),this.onLevel=i(this.onLevel,ui.state.enabled&&n!==null,a,li);let l=c,d=u(this.onLevel);this.shadow.on.value!==d&&(this.shadow.on.value=d,l=!0);let f=ui.state.zones,p=this.shadow.zones.value;(p.x!==f[0]||p.y!==f[1]||p.z!==f[2])&&(p.set(f[0],f[1],f[2]),l=!0);for(let e=0;e<4;e+=1)this.weights[e]=this.schedule.weight(e);let m=this.shadow.ready.value;return(m.x!==this.weights[0]||m.y!==this.weights[1]||m.z!==this.weights[2]||m.w!==this.weights[3])&&(m.set(this.weights[0],this.weights[1],this.weights[2],this.weights[3]),l=!0),l}over(t){return new e(this.renderer,t,this.bytes,this.shadow)}bakeFamily(e){let t=this.readbacks[e];t&&(this.places[e].forEach((e,t)=>{this.u.lamps[t].value.set(e?.[0]??0,e?.[1]??0,e?.[2]??0,+!!e)}),this.u.on.value=1,t.render({reader:this.reader,count:this.count,renderer:this.renderer}),this.schedule.baked(e),this.stats.bakes[e]=(this.stats.bakes[e]??0)+1)}readback(e){return this.readbacks[e]??null}dispose(){this.disposed=!0,this.worker?.terminate(),this.worker=null;for(let e of this.readbacks)e.dispose();this.grid?.dispose(),this.grid=null}ensureGrid(e,t,n){let r=e.matrixWorld.elements;if(n===this.gridZones&&r.every((e,t)=>e===this.gridMatrix[t])||this.jobKey!==null)return;let i=`${n.center.join(`,`)}|${n.groundY}|${n.middle}|${r.map(e=>e.toFixed(4)).join(`,`)}`;if(this.gridZones=n,this.gridMatrix.set(r),i===this.gridKey)return;let a=n.middle+mi,o=[];for(let t=0;t<8;t+=1){let r=e.worldToLocal(this.corner.set(n.center[0]+(t&1?a:-a),n.groundY+(t&2?5:-hi),n.center[2]+(t&4?a:-a)));o.push([r.x,r.y,r.z])}let s=Math.max(1e-6,e.scale.x),c=t.uniforms,l={center:[c.zoneCenter.value.x,c.zoneCenter.value.y,c.zoneCenter.value.z],up:[c.zoneUp.value.x,c.zoneUp.value.y,c.zoneUp.value.z],front:c.zoneFront.value,middle:c.zoneMiddle.value,edge:c.zoneEdge.value,ceiling:[c.zoneCeiling.value.x,c.zoneCeiling.value.y,c.zoneCeiling.value.z],ceilingSoft:c.zoneCeilingSoft.value,horizon:c.zoneHorizon.value,horizonSoft:c.zoneHorizonSoft.value,streak:c.zoneStreak.value,streakSoft:c.zoneStreakSoft.value,streakFloor:c.zoneStreakFloor.value},u=_i(o,pi/s,l);this.job+=1,this.jobKey=i;let d=this.job,f=this.worker??this.startWorker(),p=this.bytes.slice(),m={id:d,bytes:p,spec:u};f.postMessage(m,[p.buffer]),this.pendingSpec=u,this.u.zoneCenter.value.set(...l.center),this.u.reach.value=l.middle+l.edge}pendingSpec=null;gridZones=null;gridMatrix=new Float64Array(16).fill(NaN);startWorker(){let e=new Worker(new URL(new URL(`shadowGrid.worker-B2-TyzRM.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return e.onmessage=e=>this.receiveGrid(e.data),this.worker=e,e}receiveGrid(e){let t=this.pendingSpec;if(this.disposed||e.id!==this.job||!t)return;let n=performance.now(),[r,i,a]=t.dims,o=new xe(e.data,r,i,a);o.format=je,o.type=Se,o.minFilter=Ae,o.magFilter=Ae,o.wrapS=we,o.wrapT=we,o.wrapR=we,o.unpackAlignment=1,o.needsUpdate=!0,this.renderer.initTexture(o),this.grid?.dispose(),this.grid=o,this.u.grid.value=o;let s=t.voxel;this.u.gridMin.value.set(...t.min),this.u.gridMax.value.set(t.min[0]+r*s,t.min[1]+i*s,t.min[2]+a*s),this.u.gridInv.value.set(1/(r*s),1/(i*s),1/(a*s)),this.u.voxel.value=s,this.gridVersion+=1,this.gridKey=this.jobKey,this.jobKey=null,this.stats.gridBuilds+=1,this.stats.gridMs=e.ms,this.stats.uploadMs=performance.now()-n,this.stats.gridDims=[r,i,a]}},Ni=class{stage=`wait`;frames=0;full=!1;next=0;scene=null;run=0;constructor(e=!0){e||(this.stage=`done`,this.full=!0)}get fullLinked(){return this.full}get done(){return this.stage===`done`}step(e){return this.stage===`done`||(this.scene!==e&&this.restart(e),this.stage===`linking`||!this.tick(e))?null:this.advance(e)}tick(e){return this.stage===`wait`&&e.spares().length===0||(this.frames+=1,this.frames<4)?!1:(this.frames=0,!0)}advance(e){if(this.stage===`wait`)return this.link(e);if(this.stage===`linked`)return this.full=!0,this.stage=`volumes`,null;let t=e.volumes(),n=t[this.next]??null;return this.next+=1,this.next>=t.length&&(this.stage=`done`),n}restart(e){this.scene=e,this.run+=1,this.stage=`wait`,this.frames=0,this.full=!1,this.next=0}link(e){this.stage=`linking`;let t=this.run,n=()=>{t===this.run&&(this.stage=`linked`,this.frames=0)};return e.link([...e.spares(),...e.volumes()]).then(n,n),null}},{add:Pi,combine:Fi,combineGsplat:Ii,distance:Li,div:Ri,dot:zi,dynoBlock:Bi,dynoConst:Vi,dynoFloat:Hi,dynoVec3:Ui,mix:Wi,mul:Gi,sin:Ki,smoothstep:qi,split:Ji,splitGsplat:Yi,sub:Xi,Gsplat:Zi}=M,Qi=`2.4.0`,$i=`0.180.0`,ea=128,ta=.3,na=.003,ra=.05,ia=.5,aa=.5,oa=3e3,sa=16,ca=5e3,la=Object.freeze({x:0,y:1,z:0});function ua(e,t,n){let r=e.position,i=e.target,a=i[0]-r[0],o=i[1]-r[1],s=i[2]-r[2],c=Math.sqrt(a*a+o*o+s*s)||1;Math.sqrt(a*a+s*s)/c<1e-6?t.up.set(0,0,-1):t.up.set(la.x,la.y,la.z),t.position.set(r[0],r[1],r[2]),t.lookAt(i[0],i[1],i[2]),t.fov=e.fovDeg,t.aspect=n,t.near=T,t.far=Math.max(500,c*4),t.updateProjectionMatrix(),t.updateMatrixWorld()}function da(e){let t=e.u?.grid?.value;return t instanceof Me?t:null}var fa=class{onFault;engine=`spark`;engineVersion=`@sparkjsdev/spark@${Qi}+three@${$i}`;capabilities;maxActors=8;gl;programs;renderer;camera=new Ee(60,16/9,T,500);assets=new ne(e=>{this.lost||e.dispose()});scenes=new Set;draining=new Set;active=null;appliedCameraVersion=NaN;aspect=16/9;asyncErrors=0;sceneUpdates=0;transformUpdates=0;cameraUpdates=0;meshUpdates=0;regeneratedSplats=0;lost=!1;disposed=!1;lostReadbackRejections=0;view;cameraFilterPass=new Nr;cameraFilterFade=0;flareLamps=[];flareLampsAt=-1;backgroundColor=new De;fogLampColor=new Lr;gpuTimer;genTimer;splatLimit=new Fe;backgroundWarm;constructor(e,t){this.onFault=t,this.view=e.ownerDocument.defaultView,this.gl=_(e,`spark`),this.programs=v(this.gl),this.gpuTimer=new E(this.gl),this.genTimer=new E(this.gl),this.backgroundWarm=new Ni(this.gl.getExtension(`KHR_parallel_shader_compile`)!==null);try{this.renderer=new ke({canvas:e,context:this.gl,antialias:!1})}catch(e){throw this.programs.restore(),O(this.gl),e}this.renderer.setClearColor(0,0),this.capabilities=Object.freeze({formats:Object.freeze([`splat`]),maxTextureSize:this.renderer.capabilities.maxTextureSize,objectModifiers:!0,worldModifiers:!0})}async prepareActor(e,t){let n=e.data,r=this.assets.peek(n);if(r)return{key:n,packed:r,splatCount:r.numSplats};let i=new j({fileBytes:n.bytes,fileType:ue.SPLAT});try{await i.initialized}catch(e){throw i.dispose(),e}if(this.disposed||t.aborted)throw i.dispose(),new DOMException(`Aborted`,`AbortError`);let a=this.assets.adopt(n,i);return{key:n,packed:a,splatCount:a.numSplats}}releaseActor(e){this.assets.release(e.key)}createScene(e,t){let n=new Ne,r={scene:null},i=new le({onDirty:()=>{r.scene&&i.enableLod&&(r.scene.needsUpdate=!0)},renderer:this.renderer,autoUpdate:!1,enableLod:!1,minSortIntervalMs:0,maxPixelRadius:ea,accumExtSplats:!0});n.add(i);let a=new sn;n.add(a.mesh);let o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=[];e.forEach((e,r)=>{let i=ft(),a=oi(),h=a.shadow.maps[0]?.value??null;h&&m.push(h);let g=new fe({packedSplats:e.packed,objectModifiers:[i.modifier,this.backgroundWarm.fullLinked?a.modifier:a.liteModifier],worldModifier:i.worldModifier,editable:!1,raycastable:!1,enableLod:!1});g.visible=t.slot(r).visible,n.add(g),o.push(g),s.push(e.packed.numSplats),c.push(i),l.push(a),u.push(this.backgroundWarm.fullLinked),d.push(r===0?new rn(g):null),f.push(r===0?{smoke:new ar(g,`smoke`),cloud:new ar(g,`cloud`),beams:new Ln(g)}:null),p.push(r===0?new Mi(this.renderer,e.packed,e.key.bytes,a.shadow):null)});let h=p[0]??null,g=h?da(h):null;g&&m.push(g);let _={three:n,spark:i,meshes:o,meshSplats:s,modifiers:c,visuals:l,fullEffects:u,spares:[],warm:{spares:()=>this.sparesOf(_),volumes:()=>this.volumesOf(_),link:e=>ze(this.renderer,i,n,this.camera,e)},fogs:d,hazes:f,shadows:p,floor:a,ownedTextures:m,appliedFog:new Float64Array(e.length).fill(NaN),appliedFogColor:new Float64Array(e.length*3).fill(NaN),appliedZones:new Float64Array(e.length).fill(NaN),appliedGlitch:new Float64Array(e.length).fill(NaN),appliedFocus:new Float64Array(e.length).fill(NaN),appliedStage:new Float64Array(e.length).fill(NaN),appliedEye:new Float64Array(e.length).fill(NaN),appliedTransform:new Float64Array(e.length).fill(NaN),appliedBlock:new Float64Array(e.length).fill(NaN),appliedVisual:new Float64Array(e.length).fill(NaN),appliedCamera:NaN,needsUpdate:!0,updateDuringSort:!1,updatesInFlight:0,updateOptions:{scene:n,camera:this.camera},released:!1,onUpdateDone:()=>{--_.updatesInFlight},onUpdateError:e=>{--_.updatesInFlight,!_.released&&this.asyncFault(e)}};return r.scene=_,this.applySlots(_,t),this.scenes.add(_),_}setSplatLimit(e){this.splatLimit.set(e)}applySplatLimit(e){let t=0;for(let n of e.meshSplats)t+=n;let n=e.spark.enableLod,r=this.splatLimit.apply(e.spark,e.meshes,e.spares,t,()=>{e.needsUpdate=!0});return e.spark.enableLod!==n&&this.rebakeShadows(e),r}rebakeShadows(e){e.shadows.forEach((t,n)=>{let r=e.meshes[n]?.packedSplats,i=e.spark.enableLod?r?.lodSplats:r;if(!t||!i)return;let a=t.over(i),o=da(a);o&&e.ownedTextures.push(o),t.dispose(),a.warm(),e.shadows[n]=a})}async warmScene(e,t,n,r){if(r.aborted||e.released)return;this.applyCamera(n),this.applySlots(e,t);let i=this.backgroundWarm.done?this.showVolumesForWarm(e):[];this.holdVolumes(e);for(let t of e.shadows)t?.warm();if(e.needsUpdate=!1,e.appliedCamera=n.version,await ze(this.renderer,e.spark,e.three,this.camera),r.aborted||e.released)this.hideWarmed(i);else{e.updatesInFlight+=1;try{await e.spark.update(e.updateOptions)}finally{--e.updatesInFlight,this.hideWarmed(i),i.length>0&&(e.needsUpdate=!0)}}}hideWarmed(e){for(let t of e)t.mesh.visible=t.visible,t.mesh.opacity=t.opacity}showVolumesForWarm(e){return this.showForWarm(this.volumesOf(e))}warmShown=[];beginWarm(e){this.holdVolumes(e);let t=this.backgroundWarm.step(e.warm);return this.warmShown=t?this.showForWarm([t]):[],this.warmShown.length>0}holdVolumes(e){if(!this.backgroundWarm.done)for(let t of this.volumesOf(e))t.visible=!1}endWarm(e){this.warmShown.length!==0&&(this.hideWarmed(this.warmShown),this.warmShown=[],e.needsUpdate=!0)}volumesOf(e){let t=[];for(let n of e.hazes)n&&t.push(n.smoke.mesh,n.cloud.mesh,n.beams.mesh);for(let n of e.fogs)n&&t.push(n.mesh);return t}showForWarm(e){return e.map(e=>{let t={mesh:e,visible:e.visible,opacity:e.opacity};return e.visible=!0,e.opacity=0,t})}sparesOf(e){let t=e.meshes[0]?.packedSplats,n=e.modifiers[0],r=e.visuals[0];return e.spares.length===0&&t&&n&&r&&e.spares.push(new fe({packedSplats:t,objectModifiers:[n.modifier,r.modifier],worldModifier:n.worldModifier,editable:!1,raycastable:!1,enableLod:!1})),e.spares}syncEffectsProgram(e,t){let n=e.visuals[t],r=this.backgroundWarm.fullLinked||It(n.effects);if(e.fullEffects[t]===r)return!1;let i=e.meshes[t];return i.objectModifiers=[e.modifiers[t].modifier,r?n.modifier:n.liteModifier],i.updateGenerator(),e.fullEffects[t]=r,!0}releaseScene(e){if(e.released)return;e.released=!0,this.scenes.delete(e);for(let t of e.meshes)e.three.remove(t);e.three.remove(e.spark);let t=e.spark;clearTimeout(t.sortTimeoutId),clearTimeout(t.updateTimeoutId),this.drainAndDispose(e,performance.now()+oa)}activate(e){this.active=e}render(e,t,r,i){this.applyCamera(r),this.stepFogColor(i.dtMs/1e3);let o=this.applySlots(e,t)||e.needsUpdate;o=this.applySplatLimit(e)||o,e.appliedCamera!==r.version&&(e.appliedCamera=r.version,o=!0),e.updateDuringSort&&!e.spark.sorting&&e.updatesInFlight===0&&(e.updateDuringSort=!1,o=!0),o=this.beginWarm(e)||o,o&&(e.needsUpdate=!1,e.spark.sorting&&(e.updateDuringSort=!0),e.updatesInFlight+=1,this.sceneUpdates+=1,this.genTimer.begin(),e.spark.update(e.updateOptions).then(e.onUpdateDone,e.onUpdateError),this.genTimer.end(),ee(this.genTimer.stats())),this.endWarm(e),this.writeNearEye(e),this.gpuTimer.begin(),this.renderer.render(e.three,this.camera),this.cameraFilterFade=a(`camera`,this.cameraFilterFade,n.state.active,i.dtMs/1e3),this.cameraFilterPass.render(this.renderer,this.camera,{amount:u(this.cameraFilterFade),state:n.state,lamps:this.lampsOfFlare()}),this.gpuTimer.end(),x(this.gpuTimer.stats())}redraw(e){this.renderer.render(e.three,this.camera),this.cameraFilterPass.render(this.renderer,this.camera,{amount:u(this.cameraFilterFade),state:n.state,lamps:this.lampsOfFlare()})}writeNearEye(e){e.meshes.forEach((t,n)=>{let r=e.visuals[n]?.effects;r&&(t.updateMatrixWorld(),t.worldToLocal(r.nearEye.value.copy(this.camera.position)),r.nearReach.value=ta/Math.max(1e-6,t.scale.x))})}lampsOfFlare(){if(this.flareLampsAt===br.version)return this.flareLamps;this.flareLampsAt=br.version;let e=k.fixtures;return this.flareLamps=br.lights.map((t,n)=>{let r=e[n],i=r?r.dimmer:0,a=r?[r.color[0]*i,r.color[1]*i,r.color[2]*i]:[0,0,0];return{on:a[0]>0||a[1]>0||a[2]>0,position:t.position,direction:t.direction,cosCone:t.cosCone,color:a}}),this.flareLamps}clear(){this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!1),this.renderer.setClearColor(0,0)}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.aspect=e/t,this.appliedCameraVersion=NaN;for(let e of this.scenes)e.appliedCamera=NaN;return{width:this.gl.drawingBufferWidth,height:this.gl.drawingBufferHeight}}readPixels(){this.renderer.setRenderTarget(null);let e=this.gl.drawingBufferWidth,t=this.gl.drawingBufferHeight,n=new Uint8Array(e*t*4),r=this.gl,i=r.getParameter(r.PIXEL_PACK_BUFFER_BINDING);return r.bindBuffer(r.PIXEL_PACK_BUFFER,null),r.readPixels(0,0,e,t,r.RGBA,r.UNSIGNED_BYTE,n),r.bindBuffer(r.PIXEL_PACK_BUFFER,i),{width:e,height:t,pixels:n}}pickPoint(e,t){let n=this.active;if(!n)return null;let r=new pe;r.setFromCamera(new ce(e*2-1,1-t*2),this.camera);let i=null,a=1/0;for(let e of n.meshes){let t=e.packedSplats;if(!t||!e.visible)continue;let n=e.matrixWorld.clone().invert(),o=r.ray.origin.clone().applyMatrix4(n),s=r.ray.direction.clone().transformDirection(n),c=[];t.forEachSplat((e,t,n,r,i)=>{let a=t.x-o.x,l=t.y-o.y,u=t.z-o.z,d=a*s.x+l*s.y+u*s.z;if(d<ia)return;let f=Math.min(ra,Math.max(n.x,n.y,n.z))+d*na;a*a+l*l+u*u-d*d<f*f&&c.push({along:d,opacity:i})}),c.sort((e,t)=>e.along-t.along);let l=1;for(let t of c)if(l*=1-t.opacity,!(l>aa)){if(t.along<a){a=t.along;let n=o.clone().addScaledVector(s,t.along).applyMatrix4(e.matrixWorld);i=[n.x,n.y,n.z]}break}}return i}diagnostics(){let e=this.active,t=this.renderer.info;return{shaderPrograms:t.programs?.length??null,backend:{contextLost:this.gl.isContextLost(),maxTextureSize:this.capabilities.maxTextureSize,sharedAssets:this.assets.size,backgroundWarmDone:this.backgroundWarm.done,engineScenes:this.scenes.size,drainingScenes:this.draining.size,sorting:e?e.spark.sorting:!1,sparkActiveSplats:e?e.spark.activeSplats:0,updatesInFlight:e?e.updatesInFlight:0,sceneUpdates:this.sceneUpdates,transformUpdates:this.transformUpdates,cameraUpdates:this.cameraUpdates,meshUpdates:this.meshUpdates,regeneratedSplats:this.regeneratedSplats,shaderCompiles:this.programs.compiles(),programLinks:this.programs.links(),asyncErrors:this.asyncErrors,lostReadbackRejections:this.lostReadbackRejections,geometries:t.memory.geometries,textures:t.memory.textures}}}contextLost(){this.lost=!0;let e=this.view;if(!e)return;let t=e=>{e.reason===void 0&&(e.preventDefault(),this.lostReadbackRejections+=1)};e.addEventListener(`unhandledrejection`,t),e.setTimeout(()=>e.removeEventListener(`unhandledrejection`,t),ca)}dispose(){if(!this.disposed){this.disposed=!0,this.active=null;for(let e of[...this.scenes])this.releaseScene(e);this.assets.clear(),this.cameraFilterPass.dispose(),this.gpuTimer.dispose(),this.genTimer.dispose(),ee(null),x(null),this.renderer.dispose(),this.programs.restore(),O(this.gl)}}applyCamera(e){this.appliedCameraVersion!==e.version&&(ua(e,this.camera,this.aspect),this.appliedCameraVersion=e.version,this.cameraUpdates+=1)}zoneVisible=new Float64Array([1,1,1]);zoneClock=NaN;zoneLocal=new A;stepZones(){let e=g.now()/1e3,t=Number.isNaN(this.zoneClock)?0:Math.min(.25,e-this.zoneClock);this.zoneClock=e;let n=o.zones;this.effectsFrame=n?c.tick(t,[n.center[0],n.groundY,n.center[2]],n.middle,n.front):null;let r=this.touchRunning;p.tick(t),this.touchRunning=p.running(),te.tick(t),br.tick(t);let i=o.target,a=t/Math.max(.05,o.seconds),s=!1;return[i.front,i.middle,i.back].forEach((e,t)=>{let n=this.zoneVisible[t];n!==e&&(this.zoneVisible[t]=e>n?Math.min(e,n+a):Math.max(e,n-a),s=!0)}),s||this.effectsFrame!==null&&c.running()||te.running()||br.running()||this.touchRunning||r}touchRunning=!1;effectsFrame=null;effectsInverse=new be;effectsVector=new A;touchVector=new A;focusVector=new A;focusAim=new A;rigVector=new A;rigPlace=new A;rigAim=new A;rigInverse=new be;fogColor(e){let t=this.fogLampColor.value;return t&&k.following&&k.connected?t:(e.followTheme?m.a:null)??e.color}stepFogColor(e){let t=S.state,n=k.following&&k.connected?Ir(k.fixtures,s(t)):null;this.fogLampColor.update(n,e)}writeEffects(e,n,r){let i=e.effects,a=this.effectsFrame,s=c.state,l=o.zones,u=[0,0,0];i.stageAmbient.value=t.ambient,n.updateMatrixWorld();let d=Math.max(1e-6,n.scale.x);if(!a||!l){for(let e of[`lineZones`,`expandZones`,`lightZones`,`voidZones`,`glitchZones`])i[e].value.set(...u);i.glitchBurst.value=0,i.focusCount.value=0,this.writeTouch(i,n,d);return}let p=this.effectsInverse.copy(n.quaternion).invert(),h=this.effectsVector,g=s.line.followTheme&&m.b?m.b:s.line.color,_=s.expand.followTheme&&m.b?m.b:s.expand.color,v=s.light.followTheme&&m.a?m.a:s.light.colorA,y=s.light.ambientColor,b=s.void.followTheme&&m.b?m.b:s.void.rim,x=(e,t)=>{t.copy(n.worldToLocal(h.set(e[0],e[1],e[2])))},S=(e,t)=>{t.set(e[0],e[1],e[2]).applyQuaternion(p).normalize()};i.time.value=a.time,x([l.center[0],l.groundY,l.center[2]],i.center.value),S([0,1,0],i.up.value),i.lineZones.value.set(...a.lineZones),i.lineA.forEach((e,t)=>{let n=a.lines[t];if(!n){i.lineB[t].value.set(0,0,0,0);return}let r=this.effectsVector;x(n.position,r);let o=r.x,s=r.z;S(n.heading,r);let c=Math.hypot(r.x,r.z)||1;e.value.set(o,s,r.x/c,r.z/c),i.lineB[t].value.set(n.halfLength/d,n.wake/d,n.strength,n.ash/d)}),i.lineWidth.value=s.line.width/d,i.lineDissolve.value=s.line.dissolve,i.lineRipple.value=s.line.ripple/d,i.lineChaos.value=s.line.chaos,i.lineGrain.value=s.line.grain,i.lineScatter.value=s.line.scatter/d,i.lineColor.value.set(...g),i.expandZones.value.set(...a.expandZones),i.expandProgress.value=a.expandProgress,i.expandReach.value=a.expandReach/d,i.expandWidth.value=s.expand.width,i.expandGrain.value=s.expand.grain,i.expandScatter.value=s.expand.scatter/d,i.expandRipple.value=s.expand.ripple,i.expandDissolve.value=s.expand.dissolve,i.expandColor.value.set(..._),i.lightZones.value.set(...a.lightZones),x(a.lightCenter,i.lightCenter.value),i.lightRadius.value=s.light.radius/d,i.lightIntensity.value=s.light.intensity,i.lightAmbient.value=s.light.ambient,i.lightFill.value=s.light.mode===`ring`?s.light.fill:0,i.lightPointOn.value=s.light.mode===`ring`?0:1,i.lightRingOn.value=+(s.light.mode===`ring`),i.lightBeam.value=s.light.mode===`beam`?Math.max(.01,s.light.beam):0,i.lightBeamSoft.value=s.light.beamSoft;let C=[0,0,0,0],w=this.effectsVector;i.lightPulses.forEach((e,t)=>{let n=a.lightPulses[t];n?(x(n.place,w),e.value.set(w.x,w.y,w.z,n.front/d),C[t]=n.gain):e.value.set(0,0,0,0)}),i.lightPulseGain.value.set(C[0],C[1],C[2],C[3]),S(a.lightDirection,i.lightDirection.value),i.lightColorA.value.set(...v),i.lightAmbientColor.value.set(...y);let T=f.lights,E=0;T.forEach((e,t)=>{let n=i.focusA[t];if(!n)return;let r=te.frame(t,e);x([l.center[0]+r.x,l.groundY+e.height,l.center[2]+r.z],this.focusVector),n.value.set(this.focusVector.x,this.focusVector.y,this.focusVector.z,e.size/d),i.focusB[t].value.set(e.color[0]*e.force*r.gain,e.color[1]*e.force*r.gain,e.color[2]*e.force*r.gain,e.on&&f.enabled?1:0),S([r.aimX-r.x,e.aimHeight-e.height,r.aimZ-r.z],this.focusAim),i.focusC[t].value.set(this.focusAim.x,this.focusAim.y,this.focusAim.z,Math.cos(.04+.96*e.opening)),i.focusD[t].value.set(e.edge,0,0,0),e.on&&f.enabled&&(E+=1)}),E+=this.writeRigLights(i,n,d),i.focusCount.value=E,i.voidZones.value.set(...a.voidZones),x(a.voidCenter,i.voidCenter.value),i.voidStrength.value=a.voidStrength,i.voidRadius.value=s.void.radius/d,i.voidSpin.value=s.void.spin,i.voidDarkness.value=s.void.darkness,i.voidRim.value.set(...b),i.glitchZones.value.set(...a.glitchZones),i.glitchAmount.value=s.glitch.amount*a.glitchFade,i.glitchBlock.value=s.glitch.block/d,i.glitchJump.value=s.glitch.jump,i.glitchStep.value=a.glitchStep,i.glitchAge.value=a.glitchAge,i.glitchRest.value=a.glitchRest,i.glitchBurst.value=a.glitchBurst,i.glitchMode.value=Math.min(2,Math.max(0,Math.round(s.glitch.mode))),i.glitchFlicker.value=Math.min(1,Math.max(0,s.glitch.flicker))*20,i.glitchChaos.value=Math.min(1,Math.max(0,s.glitch.chaos));let O=D.get();i.glitchObjCount.value=Math.min(O.length,i.glitchObjMin.length),O.slice(0,i.glitchObjMin.length).forEach((e,t)=>{this.writeGlitchObject(i,n,e,t)}),this.writeTouch(i,n,d)}writeGlitchObject(e,t,n,r){let i=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0],o=this.touchVector;for(let e=0;e<8;e+=1){t.worldToLocal(o.set(e&1?n.max[0]:n.min[0],e&2?n.max[1]:n.min[1],e&4?n.max[2]:n.min[2]));let r=[o.x,o.y,o.z];for(let e=0;e<3;e+=1)i[e]=Math.min(i[e],r[e]),a[e]=Math.max(a[e],r[e])}e.glitchObjMin[r].value.set(i[0],i[1],i[2],0),e.glitchObjMax[r].value.set(a[0],a[1],a[2],0)}writeTouch(e,t,n){let r=p.frame();if(e.touchKind.value=0,!r)return;if(r.kind===`light`){this.writeTouchLight(e,t,n,r);return}let i=this.touchVector;if(t.worldToLocal(i.set(r.point[0],r.point[1],r.point[2])),e.touchPoint.value.copy(i),e.touchUnit.value=1/n,e.touchAge.value=r.age,r.expand){let t=c.state;e.touchKind.value=1,e.touchFront.value=r.expand.front,e.touchGain.value=r.expand.gain,e.touchColor.value.set(...t.expand.followTheme&&m.b?m.b:t.expand.color)}else r.glitch&&(e.touchKind.value=2,e.touchRest.value=r.glitch.rest,e.touchSeed.value=r.glitch.seed)}writeTouchLight(e,t,n,r){let i=r.light;if(!i)return;let a=e.lightZones.value;if(a.x===0&&a.y===0&&a.z===0){let t=c.state,n=t.light.followTheme&&m.a?m.a:t.light.colorA;e.lightZones.value.set(1,1,1),e.lightAmbient.value=1,e.lightAmbientColor.value.set(1,1,1),e.lightFill.value=0,e.lightPointOn.value=0,e.lightBeam.value=0,e.lightIntensity.value=5,e.lightColorA.value.set(...n),e.lightPulseGain.value.set(0,0,0,0)}e.lightIntensity.value===0&&(e.lightIntensity.value=5,e.lightPointOn.value=0,e.lightBeam.value=0,e.lightPulseGain.value.set(0,0,0,0)),e.lightRingOn.value===0&&e.lightPulseGain.value.set(0,0,0,0),e.lightRingOn.value=1;let o=e.lightPulses[3];if(!o)return;let s=this.touchVector;t.worldToLocal(s.set(r.point[0],r.point[1],r.point[2])),o.value.set(s.x,s.y,s.z,i.front/n);let l=e.lightPulseGain.value;e.lightPulseGain.value.set(l.x,l.y,l.z,i.gain)}writeRigLights(e,t,n){let r=this.rigInverse.copy(t.quaternion).invert(),i=br.lights,a=0;return e.focusA.forEach((o,s)=>{if(s<4)return;let c=i[s-4];c?(this.rigPlace.copy(t.worldToLocal(this.rigVector.set(c.position[0],c.position[1],c.position[2]))),o.value.set(this.rigPlace.x,this.rigPlace.y,this.rigPlace.z,c.size/n),e.focusB[s].value.set(c.color[0],c.color[1],c.color[2],+!!c.on),this.rigAim.set(c.direction[0],c.direction[1],c.direction[2]).applyQuaternion(r).normalize(),e.focusC[s].value.set(this.rigAim.x,this.rigAim.y,this.rigAim.z,c.cosCone),e.focusD[s].value.set(c.edge,c.aim/n,0,0),c.on&&(a+=1)):(e.focusB[s].value.set(0,0,0,0),e.focusC[s].value.set(0,0,0,-2))}),a}applyHaze(e,t){let n=e.hazes[t],r=o.zones;if(!n)return!1;let i=ae.state,a={visible:!1,amount:0,inner:0,outer:1,gapAt:0,gap:0,bottom:0,top:1,drift:0,ambient:0},s=g.now()/1e3,c=Number.isNaN(this.hazeFadeAt)?0:Math.max(0,Math.min(.25,s-this.hazeFadeAt));this.hazeFadeAt=s;let l=this.fadedHaze(`smoke`,r?d(i.smoke,r):a,c),u=this.fadedHaze(`cloud`,r?h(i.cloud,r,y.fixtures):a,c),f=r?[r.center[0],r.groundY,r.center[2]]:[0,0,0],p=e.visuals[t].effects,m=n.smoke.update(l,f,this.camera.position,p,s),_=n.cloud.update(u,f,this.camera.position,p,s),v=this.beamSmoke;v.visible=l.visible,v.amount=l.amount,v.gain=oe(i.smoke);let b=n.beams.update(v,f,this.camera.position,p,s);return m||_||b}hazeFade={smoke:0,cloud:0};hazeShape={smoke:null,cloud:null};hazeFadeAt=NaN;fadedHaze(e,t,n){let r=a(e,this.hazeFade[e],t.visible,n);this.hazeFade[e]=r,t.visible&&(this.hazeShape[e]=t);let i=t.visible?t:this.hazeShape[e]??t;return{...i,visible:r>0,amount:i.amount*u(r)}}beamSmoke={visible:!1,amount:0,gain:1};writeZones(e,t){let n=o.zones;if(!n){e.writeZones([0,0,0],1e6,2e6,[1,1,1]);return}t.updateMatrixWorld();let r=t.worldToLocal(this.zoneLocal.set(n.center[0],n.groundY,n.center[2])),i=Math.max(1e-6,t.scale.x),a=t.worldToLocal(new A(n.center[0],n.groundY+1,n.center[2])).sub(r).normalize();e.writeZones([r.x,r.y,r.z],n.front/i,n.middle/i,this.zoneVisible,{up:[a.x,a.y,a.z],ceiling:[n.ceiling[0]/i,n.ceiling[1]/i,n.ceiling[2]/i],ceilingSoft:n.ceilingSoft/i,horizon:n.horizon/i,horizonSoft:n.horizonSoft/i,streak:n.streak/i,streakSoft:n.streakSoft/i,streakFloor:n.streakFloor/i})}applyFloor(t){let n=e.state,r=n.followTheme&&m.b?m.b:n.color;t.floor.update(n,this.camera.position,o.zones?.groundY??0,r);let i=n.background,a=i[0]===0&&i[1]===0&&i[2]===0;n.active&&!a?(this.backgroundColor.setRGB(i[0],i[1],i[2]),t.three.background=this.backgroundColor):t.three.background=null}applySlots(e,n){let r=!1;this.applyFloor(e);let i=this.stepZones(),a=re.get();for(let l=0;l<e.meshes.length;l+=1){let u=n.slot(l),d=e.meshes[l],p=!1;if(e.appliedTransform[l]!==u.transformVersion){let t=u.translation,n=u.rotation;d.position.set(t[0],t[1],t[2]),d.quaternion.set(n[0],n[1],n[2],n[3]),d.scale.setScalar(u.scale),d.updateMatrixWorld(),e.appliedTransform[l]=u.transformVersion,this.transformUpdates+=1,e.appliedEye[l]=NaN,p=!0}e.appliedBlock[l]!==u.blockVersion&&(e.modifiers[l].write(u.block),e.appliedBlock[l]=u.blockVersion,p=!0);let m=n.visual(l);e.appliedVisual[l]!==m.version&&(e.visuals[l].write(m),e.appliedVisual[l]=m.version,p=!0);let h=e.fogs[l];if(h){let t=S.state,n=this.fogColor(t);h.update(t,S.version,g.now()/1e3,n)&&(r=!0);let i=l*3,a=e.appliedFogColor[i]!==n[0]||e.appliedFogColor[i+1]!==n[1]||e.appliedFogColor[i+2]!==n[2];if(e.appliedFog[l]!==S.version||h.moved||a){let r=h.localCenter,a=s(t),o=[+!!a.front,+!!a.middle,+!!a.back];e.visuals[l].writeGlow([r.x,r.y,r.z],h.localRadius*t.glowReach,n,t.active?t.glow:0,o),e.appliedFog[l]=S.version,e.appliedFogColor[i]=n[0],e.appliedFogColor[i+1]=n[1],e.appliedFogColor[i+2]=n[2],p=!0}}let _=this.effectsFrame?this.effectsFrame.glitchBurst:0,v=f.version+te.version*1e6+br.version*1e9,y=o.version+c.version*1e6+D.version*1e11;if((i||e.appliedZones[l]!==y||e.appliedGlitch[l]!==_||e.appliedFocus[l]!==v||e.appliedStage[l]!==t.version)&&(this.writeZones(e.visuals[l],d),this.writeEffects(e.visuals[l],d,u),e.appliedZones[l]=y,e.appliedGlitch[l]=_,e.appliedFocus[l]=v,e.appliedStage[l]=t.version,p=!0),this.syncEffectsProgram(e,l)&&(p=!0),e.appliedEye[l]!==this.appliedCameraVersion){let t=e.visuals[l].effects;t.eye.value.copy(d.worldToLocal(this.effectsVector.copy(this.camera.position))),e.appliedEye[l]=this.appliedCameraVersion,t.focusCount.value>.5&&(p=!0)}let b=e.shadows[l];b&&b.update(d,e.visuals[l],o.zones)&&(p=!0),this.applyHaze(e,l)&&(r=!0),a&&e.visuals[l].writeLayers(a)&&(p=!0),p&&(d.updateVersion(),this.meshUpdates+=1,this.regeneratedSplats+=e.meshSplats[l],r=!0)}return r}drainAndDispose(e,t){let n=e.spark;if((n.sorting||e.updatesInFlight>0)&&performance.now()<t)this.draining.add(e),setTimeout(()=>this.drainAndDispose(e,t),sa);else{this.draining.delete(e),clearTimeout(n.sortTimeoutId),clearTimeout(n.updateTimeoutId);for(let t of e.fogs)t?.dispose();e.spares.length=0;for(let t of e.hazes)t?.smoke.dispose(),t?.cloud.dispose(),t?.beams.dispose();for(let t of e.shadows)t?.dispose();e.floor.dispose();for(let t of e.ownedTextures)t.dispose();this.lost?(n.sortWorker?.dispose(),n.sortWorker=null,n.lodWorker?.dispose(),n.lodWorker=null):(n.dispose(),n.geometry.dispose(),n.material.dispose())}}asyncFault(e){this.asyncErrors+=1,!(this.disposed||this.gl.isContextLost())&&this.onFault(e)}};async function pa(e,t){let n=new fa(e,t);return new w(n,e,t)}export{pa as createSparkRenderer};