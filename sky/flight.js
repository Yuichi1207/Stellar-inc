'use strict';
const $=s=>document.querySelector(s), frame=$('.frame'),hero=$('#top'),scene=$('.scene'),title=$('.title'),veil=$('.veil'),poster=$('#world'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
hero.classList.add('flight-path');
let screen3=$('#flight');
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(v,max));
const track=[[0.0, 0.0, 3.6500001, 0.9722222, 0.046, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0033436, 0.26875, 3.5767694, 0.9656145, 0.0460265, 0.006688, 0.0019028, 0.0130218, -0.0005136, 0.0003852, 0.0029532, 0.0008988, 0.0005136, 0.0017206, 0.0008346, 0.0, 0.0020544, 0.0016692, 0.0, 0.0021828], [0.0067491, 0.5375, 3.5039771, 0.9590303, 0.0461059, 0.0265842, 0.0075985, 0.051414, -0.0020255, 0.0015191, 0.0116464, 0.0035446, 0.0020255, 0.0067853, 0.0032914, 0.0, 0.0081019, 0.0065828, 0.0, 0.0086082], [0.0102783, 0.80625, 3.4320605, 0.9524925, 0.0462383, 0.0594372, 0.0170683, 0.114167, -0.0044922, 0.0033691, 0.0258301, 0.0078613, 0.0044922, 0.0150488, 0.0072998, 0.0, 0.0179688, 0.0145996, 0.0, 0.0190918], [0.0139931, 1.075, 3.3614538, 0.9460244, 0.0464236, 0.1049953, 0.0302934, 0.2002708, -0.0078704, 0.0059028, 0.0452546, 0.0137731, 0.0078704, 0.0263657, 0.0127894, 0.0, 0.0314815, 0.0255787, 0.0, 0.0334491], [0.0179552, 1.34375, 3.2925875, 0.9396485, 0.0466619, 0.163007, 0.047255, 0.308716, -0.0121166, 0.0090875, 0.0696705, 0.0212041, 0.0121166, 0.0405906, 0.0196895, 0.0, 0.0484664, 0.039379, 0.0, 0.0514956], [0.0222266, 1.6125, 3.2258868, 0.9333875, 0.0469531, 0.2332207, 0.0679341, 0.4384927, -0.0171875, 0.0128906, 0.0988281, 0.0300781, 0.0171875, 0.0575781, 0.0279297, 0.0, 0.06875, 0.0558594, 0.0, 0.0730469], [0.026869, 1.88125, 3.1617701, 0.9272629, 0.0472973, 0.3153849, 0.0923119, 0.5885913, -0.0230396, 0.0172797, 0.1324779, 0.0403194, 0.0230396, 0.0771828, 0.0374394, 0.0, 0.0921586, 0.0748788, 0.0, 0.0979185], [0.0319444, 2.1500001, 3.1006482, 0.9212963, 0.0476944, 0.409248, 0.1203695, 0.7580018, -0.0296296, 0.0222222, 0.1703704, 0.0518519, 0.0296296, 0.0992593, 0.0481481, 0.0, 0.1185185, 0.0962963, 0.0, 0.1259259], [0.0375146, 2.41875, 3.0429225, 0.9155081, 0.0481445, 0.5145584, 0.1520882, 0.9457147, -0.0369141, 0.0276855, 0.2122559, 0.0645996, 0.0369141, 0.1236621, 0.0599853, 0.0, 0.1476562, 0.1199707, 0.0, 0.1568848], [0.0436415, 2.6875, 2.9889843, 0.909918, 0.0486476, 0.6310646, 0.1874491, 1.1507206, -0.0448495, 0.0336372, 0.2578848, 0.0784867, 0.0448495, 0.1502459, 0.0728805, 0.0, 0.1793981, 0.145761, 0.0, 0.1906105], [0.0503868, 2.95625, 2.9392138, 0.9045453, 0.0492036, 0.7585149, 0.2264332, 1.372009, -0.0533927, 0.0400445, 0.3070077, 0.0934371, 0.0533927, 0.1788654, 0.0867631, 0.0, 0.2135706, 0.1735261, 0.0, 0.2269188], [0.0578125, 3.2249999, 2.8939779, 0.8994078, 0.0498125, 0.8966579, 0.2690218, 1.6085706, -0.0625, 0.046875, 0.359375, 0.109375, 0.0625, 0.209375, 0.1015625, 0.0, 0.25, 0.203125, 0.0, 0.265625], [0.0659804, 3.4937501, 2.8536308, 0.8945226, 0.0504744, 1.045242, 0.315196, 1.8593957, -0.0721282, 0.0540961, 0.414737, 0.1262243, 0.0721282, 0.2416294, 0.1172083, 0.0, 0.2885127, 0.2344166, 0.0, 0.3065448], [0.0749523, 3.7625, 2.8185117, 0.8899057, 0.0511892, 1.2040157, 0.364937, 2.1234746, -0.0822338, 0.0616753, 0.4728443, 0.1439091, 0.0822338, 0.2754832, 0.1336299, 0.0, 0.3289352, 0.2672598, 0.0, 0.3494937], [0.08479, 4.03125, 2.7889445, 0.885572, 0.051957, 1.3727275, 0.418226, 2.3997979, -0.0927734, 0.0695801, 0.5334472, 0.1623535, 0.0927734, 0.310791, 0.1507568, 0.0, 0.3710938, 0.3015137, 0.0, 0.3942871], [0.0955556, 4.3000002, 2.7652366, 0.8815349, 0.0527778, 1.5511255, 0.4750439, 2.687355, -0.1037037, 0.0777778, 0.5962963, 0.1814815, 0.1037037, 0.3474074, 0.1685185, 0.0, 0.4148149, 0.337037, 0.0, 0.4407408], [0.1073107, 4.5687499, 2.747679, 0.8778069, 0.0536515, 1.7389585, 0.5353721, 2.985137, -0.1149812, 0.0862359, 0.6611418, 0.2012171, 0.1149812, 0.385187, 0.1868444, 0.0, 0.4599248, 0.3736889, 0.0, 0.4886701], [0.1201172, 4.8375001, 2.7365439, 0.8743989, 0.0545781, 1.9359746, 0.5991916, 3.2921336, -0.1265625, 0.0949219, 0.7277344, 0.2214844, 0.1265625, 0.4239844, 0.2056641, 0.0, 0.50625, 0.4113281, 0.0, 0.5378906], [0.134037, 5.1062498, 2.7320859, 0.8713206, 0.0555577, 2.1419225, 0.6664836, 3.6073353, -0.1384042, 0.1038032, 0.7958243, 0.2422074, 0.1384042, 0.4636542, 0.2249069, 0.0, 0.5536169, 0.4498137, 0.0, 0.588218], [0.1491319, 5.375, 2.7345405, 0.8685802, 0.0565903, 2.3565505, 0.7372294, 3.9297328, -0.150463, 0.1128472, 0.865162, 0.2633102, 0.150463, 0.5040509, 0.2445023, 0.0, 0.6018518, 0.4890046, 0.0, 0.6394676], [0.1654639, 5.6437502, 2.744123, 0.8661846, 0.0576758, 2.5796072, 0.81141, 4.258316, -0.1626953, 0.1220215, 0.935498, 0.2847168, 0.1626953, 0.5450293, 0.2643799, 0.0, 0.6507813, 0.5287597, 0.0, 0.6914551], [0.1830946, 5.9124999, 2.76103, 0.8641389, 0.0588142, 2.8108408, 0.8890065, 4.5920749, -0.1750579, 0.1312934, 1.0065827, 0.3063512, 0.1750579, 0.5864439, 0.284469, 0.0, 0.7002316, 0.568938, 0.0, 0.743996], [0.202086, 6.1812501, 2.7854371, 0.8624469, 0.0600056, 3.05, 0.97, 4.9299998, -0.1875072, 0.1406304, 1.0781665, 0.3281376, 0.1875072, 0.6281492, 0.3046992, 0.0, 0.7500289, 0.6093984, 0.0, 0.7969057], [0.2225, 6.4499998, 2.8175001, 0.8611111, 0.06125, 3.2966428, 1.0542859, 5.2710266, -0.2, 0.15, 1.15, 0.35, 0.2, 0.67, 0.325, 0.0, 0.8, 0.65, 0.0, 0.85], [0.2443983, 6.71875, 2.8573537, 0.8601321, 0.0625473, 3.5495684, 1.1414152, 5.6138706, -0.2124928, 0.1593696, 1.2218333, 0.3718624, 0.2124928, 0.7118508, 0.3453007, 0.0, 0.8499711, 0.6906015, 0.0, 0.9030943], [0.2678429, 6.9875002, 2.9051127, 0.8595092, 0.0638976, 3.8073845, 1.230853, 5.9571919, -0.2249421, 0.1687066, 1.2934172, 0.3936487, 0.2249421, 0.7535562, 0.365531, 0.0, 0.8997685, 0.7310619, 0.0, 0.9560041], [0.2928955, 7.2562499, 2.960871, 0.8592401, 0.0653008, 4.0686994, 1.3220645, 6.2996516, -0.2373047, 0.1779785, 1.364502, 0.4152832, 0.2373047, 0.7949708, 0.3856201, 0.0, 0.9492188, 0.7712402, 0.0, 1.0085449], [0.319618, 7.5250001, 3.0247023, 0.859321, 0.0667569, 4.3321218, 1.4145149, 6.6399097, -0.249537, 0.1871528, 1.4348378, 0.4366898, 0.249537, 0.8359491, 0.4054977, 0.0, 0.9981481, 0.8109953, 0.0, 1.0605326], [0.3480724, 7.7937498, 3.0966604, 0.8597466, 0.0682661, 4.5962601, 1.5076692, 6.9766264, -0.2615958, 0.1961968, 1.5041757, 0.4577926, 0.2615958, 0.8763459, 0.4250931, 0.0, 1.0463831, 0.8501863, 0.0, 1.1117822], [0.3783203, 8.0625, 3.1767783, 0.86051, 0.0698281, 4.8597221, 1.6009927, 7.3084641, -0.2734375, 0.2050781, 1.5722655, 0.4785156, 0.2734375, 0.9160157, 0.4443359, 0.0, 1.09375, 0.8886719, 0.0, 1.1621094], [0.4104237, 8.3312502, 3.2650709, 0.8616032, 0.0714431, 5.1211166, 1.6939504, 7.6340814, -0.2850188, 0.2137641, 1.6388582, 0.4987829, 0.2850188, 0.9548131, 0.4631555, 0.0, 1.1400752, 0.9263111, 0.0, 1.2113299], [0.4444444, 8.6000004, 3.3615329, 0.8630164, 0.0731111, 5.3790526, 1.7860075, 7.9521394, -0.2962964, 0.2222222, 1.7037039, 0.5185185, 0.2962964, 0.9925926, 0.4814815, 0.0, 1.1851854, 0.9629629, 0.0, 1.2592592], [0.4804443, 8.8687496, 3.4661417, 0.8647386, 0.074832, 5.6321368, 1.8766292, 8.2612982, -0.3072266, 0.2304199, 1.7665528, 0.5376465, 0.3072266, 1.0292089, 0.4992432, 0.0, 1.2289064, 0.9984863, 0.0, 1.3057129], [0.5184852, 9.1374998, 3.578856, 0.8667576, 0.0766059, 5.8789792, 1.9652808, 8.5602198, -0.3177662, 0.2383247, 1.8271557, 0.5560908, 0.3177662, 1.064517, 0.5163701, 0.0, 1.2710648, 1.0327401, 0.0, 1.3505065], [0.558629, 9.40625, 3.6996179, 0.8690597, 0.0784327, 6.1181879, 2.0514269, 8.8475628, -0.3278718, 0.2459039, 1.885263, 0.5737756, 0.3278718, 1.0983707, 0.5327917, 0.0, 1.3114873, 1.0655833, 0.0, 1.3934554], [0.6009375, 9.6750002, 3.8283529, 0.87163, 0.0803125, 6.3483701, 2.1345329, 9.1219893, -0.3375, 0.253125, 1.9406252, 0.590625, 0.3375, 1.1306251, 0.5484375, 0.0, 1.3499999, 1.096875, 0.0, 1.4343749], [0.6454725, 9.9437504, 3.9649715, 0.8744526, 0.0822452, 6.5681353, 2.2140646, 9.3821592, -0.3466073, 0.2599555, 1.9929922, 0.6065628, 0.3466073, 1.1611347, 0.5632369, 0.0, 1.3864293, 1.1264738, 0.0, 1.4730812], [0.692296, 10.2124996, 4.1093693, 0.8775106, 0.0842309, 6.7760911, 2.2894859, 9.6267319, -0.3551505, 0.2663629, 2.0421152, 0.6215134, 0.3551505, 1.1897541, 0.5771195, 0.0, 1.4206018, 1.1542389, 0.0, 1.5093896], [0.7414697, 10.4812498, 4.2614284, 0.8807858, 0.0862695, 6.9708471, 2.3602631, 9.8543711, -0.3630859, 0.2723145, 2.0877442, 0.6354004, 0.3630859, 1.216338, 0.5900146, 0.0, 1.4523437, 1.1800293, 0.0, 1.5431154], [0.7930555, 10.75, 4.4210186, 0.8842593, 0.0883611, 7.1510105, 2.4258609, 10.0637341, -0.3703704, 0.2777778, 2.1296296, 0.6481482, 0.3703704, 1.2407409, 0.6018518, 0.0, 1.4814814, 1.2037036, 0.0, 1.5740741], [0.8471153, 11.0187502, 4.5879979, 0.8879111, 0.0905056, 7.3151903, 2.4857442, 10.2534828, -0.3769603, 0.2827203, 2.167522, 0.6596807, 0.3769603, 1.2628171, 0.6125606, 0.0, 1.5078412, 1.2251211, 0.0, 1.6020815], [0.903711, 11.2875004, 4.7622147, 0.8917209, 0.0927031, 7.4619942, 2.5393786, 10.4222775, -0.3828125, 0.2871094, 2.2011719, 0.6699219, 0.3828125, 1.2824219, 0.6220703, 0.0, 1.53125, 1.2441405, 0.0, 1.6269534], [0.9629042, 11.5562496, 4.9435081, 0.8956671, 0.0949536, 7.5900311, 2.5862291, 10.568779, -0.3878834, 0.2909126, 2.2303295, 0.6787961, 0.3878834, 1.2994095, 0.6303105, 0.0, 1.5515335, 1.260621, 0.0, 1.6485045], [1.0247569, 11.8249998, 5.1317081, 0.899728, 0.0972569, 7.6979084, 2.6257601, 10.6916466, -0.3921297, 0.2940972, 2.2547452, 0.6862268, 0.3921297, 1.3136344, 0.6372105, 0.0, 1.5685186, 1.274421, 0.0, 1.6665509], [1.089331, 12.09375, 5.3266406, 0.9038814, 0.0996133, 7.784236, 2.6574378, 10.7895422, -0.3955078, 0.2966309, 2.2741699, 0.6921387, 0.3955078, 1.3249514, 0.6427001, 0.0, 1.582031, 1.2854002, 0.0, 1.6809084], [1.1566883, 12.3625002, 5.5281234, 0.9081043, 0.1020226, 7.8476229, 2.680727, 10.8611259, -0.3979745, 0.2984809, 2.2883534, 0.6964554, 0.3979745, 1.3332148, 0.6467085, 0.0, 1.591898, 1.293417, 0.0, 1.6913915], [1.2268907, 12.6312504, 5.7359724, 0.9123739, 0.1044848, 7.8866749, 2.6950927, 10.9050598, -0.3994864, 0.2996148, 2.2970471, 0.6991013, 0.3994864, 1.3382795, 0.6491654, 0.0, 1.5979455, 1.2983308, 0.0, 1.6978173], [1.3, 12.8999996, 5.9499998, 0.9166667, 0.107, 7.9000001, 2.7, 10.9200001, -0.4, 0.3, 2.3, 0.7, 0.4, 1.34, 0.65, 0.0, 1.6, 1.3, 0.0, 1.7]];
const src=n=>'sky/'+String(n*3+1).padStart(2,'0')+'.webp';
const N=16;
function pose(t){
 let u=clamp(t)*48,k=Math.min(47,Math.floor(u)),f=u-k;
 return track[k].map((v,j)=>v+(track[k+1][j]-v)*f);
}
// Positions, lens shift, and five independent balloon paths from the Blender camera rig.
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec4 point;
uniform vec3 pos[3];
uniform vec2 lens[3];
uniform vec3 travel[18];
uniform bool sky;
out vec3 uvA,uvB;
vec3 project(vec3 v,int tag,int i){
 vec3 p=v+travel[i*6+tag]-pos[i];
 return vec3(p.y*.5+2.*lens[i].x*p.x,p.y*(.5+lens[i].y)-lens[i].x*p.z,p.y);
}
void main(){
 vec3 p=point.xyz/vec3(245.,120.,245.);
 int tag=int(point.w);
 if(sky){
  vec2 corner=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  p=vec3((corner.x-.5)*800.,1000.,(corner.y-.5)*1600.);tag=0;
 }
 vec3 projected=project(p,tag,0);
 gl_Position=vec4(2.*projected.x-projected.z,projected.z-2.*projected.y,projected.z-.5,projected.z);
 uvA=project(p,tag,1);
 uvB=project(p,tag,2);
}`;
const fragment=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec3 uvA,uvB;
uniform sampler2D a,b,da,db;
uniform float progress;
out vec4 color;
float visible(vec3 p,vec2 uv,sampler2D depth) {
 vec2 xy=vec2(uv.x,1.-uv.y);
 float z=texture(depth,xy).r;
 if(p.z>14.){
  z=min(z,min(min(textureOffset(depth,xy,ivec2(-1,0)).r,textureOffset(depth,xy,ivec2(1,0)).r),min(textureOffset(depth,xy,ivec2(0,-1)).r,textureOffset(depth,xy,ivec2(0,1)).r)));
 }
 float dz=(1.-z)*4.*p.z;
 vec2 inner=min(uv,1.-uv);
 float atEdge=smoothstep(0.,.003,min(inner.x,inner.y));
 return atEdge*(1.-smoothstep(1.06,1.24,dz));
}
void main(){
 vec2 x=uvA.xy/max(.001,uvA.z),y=uvB.xy/max(.001,uvB.z);
 float va=visible(uvA,x,da),vb=visible(uvB,y,db);
 float t=progress;
 float wa=(1.-t)*(.004+va),wb=t*(.004+vb);
 float f=mix(t,wb/(wa+wb),smoothstep(0.,.08,min(t,1.-t)));
 vec3 c=mix(texture(a,x).rgb,texture(b,y).rgb,f);
 float l=dot(c,vec3(.213,.715,.072));
 color=vec4((mix(vec3(l),c,1.16)-.5)*1.035+.5,1.);
}`;
const zfrag=`#version 300 es
precision highp float;
void main(){}`;
function renderer(gl,buffer){
 const shader=(kind,source)=>{
  let s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s
 };
 function program(src){
  const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,src));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const o={id:p};for(const key of ['pos','lens','travel','sky','progress','a','b','da','db'])o[key]=gl.getUniformLocation(p,key);
  return o;
 }
 const imageP=program(fragment),depthP=program(zfrag),count=new DataView(buffer).getUint32(0,true);
 const faces=new Uint16Array(buffer,4+count*8);
 function upload(type,data){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,data,gl.STATIC_DRAW)}
 upload(gl.ARRAY_BUFFER,new Int16Array(buffer,4,count*4));
 gl.vertexAttribPointer(0,4,gl.SHORT,false,8,0);gl.enableVertexAttribArray(0);
 upload(gl.ELEMENT_ARRAY_BUFFER,faces);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 const fb=gl.createFramebuffer(),sz=576;
 function draw(p,here,from,to){
  gl.useProgram(p.id);
  const points=[here,from,to];
  gl.uniform3fv(p.pos,points.flatMap(x=>x.slice(0,3)));
  gl.uniform2fv(p.lens,points.flatMap(x=>x.slice(3,5)));
  gl.uniform3fv(p.travel,points.flatMap(x=>[0,0,0,...x.slice(5)]));
  gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  gl.uniform1i(p.sky,0);gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0);
  gl.uniform1i(p.sky,1);gl.drawArrays(gl.TRIANGLES,0,3);
 }
 const T=gl.TEXTURE_2D;
 function texture(filter){
  const tex=gl.createTexture();gl.bindTexture(T,tex);
  gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,filter);
  gl.texParameteri(T,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(T,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  return tex
 }
 gl.useProgram(imageP.id);['a','b','da','db'].forEach((key,i)=>gl.uniform1i(imageP[key],i));
 return {
  allocate(im,k){
   gl.activeTexture(gl.TEXTURE0);
   const pic=texture(gl.LINEAR);
   gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   const z=texture(gl.NEAREST);
   gl.texImage2D(T,0,gl.DEPTH_COMPONENT24,sz,sz*2,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,T,z,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('depth');
   gl.viewport(0,0,sz,sz*2);const c=track[k*3];draw(depthP,c,c,c);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   return {pic,z,k}
  },
  release(pair){gl.deleteTexture(pair.pic);gl.deleteTexture(pair.z)},
  paint(t,l,r){
   gl.viewport(0,0,screen3.width,screen3.height);
   [l.pic,r.pic,l.z,r.z].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(T,x)});
   gl.useProgram(imageP.id);gl.uniform1f(imageP.progress,l.k===r.k?0:clamp((t*N-l.k)/(r.k-l.k)));
   draw(imageP,pose(t),track[l.k*3],track[r.k*3]);
  }
 }
}
// Fetch compressed files once. Only the nearby views stay resident as GPU textures.
const assets=new Map(),views=new Map(),pending=new Set(),failed=new Set();
let target=0,progress=0,rendered=-1,engine=null,mode='poster',busy=0,dirty=true,raf=0,old=0,started=false;
let version=0,draws=0;
const queue=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)};
function requestAsset(k){
 if(!assets.has(k))assets.set(k,fetch(src(k),{priority:k<2?'auto':'low'}).then(r=>{if(!r.ok)throw Error('sky '+k);return r.blob()}).catch(()=>null));
 return assets.get(k)
}
async function bitmap(k){
 let blob=await requestAsset(k);
 if(!blob)throw Error('no view '+k);
 if(window.createImageBitmap)try{return await createImageBitmap(blob)}catch{}
 let url=URL.createObjectURL(blob),im=new Image();
 try{im.src=url;await im.decode();return im}finally{URL.revokeObjectURL(url)}
}
function want(){
 const anchor=Math.floor(progress*N),end=Math.floor(target*N),sign=target>=progress?1:-1;
 const p=new Set([anchor,anchor+1,anchor+(sign>0?2:-1),end,end+1,anchor+(sign>0?-1:2)]);
 return [...p].filter(i=>i>=0&&i<=N)
}
function prepare(){
 if(!engine||reduce.matches)return;
 const near=want();
 for(const [key,v] of views)if(!near.includes(key)&&views.size>=5){engine.release(v);views.delete(key)}
 for(let k of near){
  if(busy>=2)break;
  if(views.has(k)||pending.has(k)||failed.has(k))continue;
  pending.add(k);busy++;
  const token=version;
  bitmap(k).then(im=>{
   if(token!==version){im.close?.();return}
   if(!want().includes(k)){im.close?.();return}
   views.set(k,engine.allocate(im,k));
   if(mode==='3d')im.close?.();
   dirty=true
  }).catch(err=>{console.warn('View unavailable',k);failed.add(k)}).finally(()=>{
   busy--;pending.delete(k);queue()
  })
 }
}
function draw(){
 const keys=Array.from(views.keys()).sort((a,b)=>a-b);
 if(!keys.length)return;
 const x=progress*N;
 let left=keys.filter(k=>k<=x).pop(),right=keys.find(k=>k>=x);
 if(left===undefined||right===undefined||right-left>1){
  const k=keys.reduce((m,i)=>Math.abs(x-i)<Math.abs(x-m)?i:m);
  if(Math.abs(k-x)>.82)return;
  left=right=k
 }
 if(left===right && Math.abs(x-left)>.001 && mode==='flat')return;
 engine.paint(progress,views.get(left),views.get(right));
 rendered=progress;draws++;screen3.style.opacity=progress<.0001?'0':'1';
}
function easeRange(value,from,to){
 const u=clamp((value-from)/(to-from));
 return u*u*(3-2*u)
}
function tick(now){
 raf=0;
 const dt=Math.min(34,Math.max(1,now-(old||now-16)));old=now;
 const delta=target-progress;
 // Let wheel notches and touch flings ease into the next view. The page
 // itself keeps its native scroll speed, including jumps to other sections.
 const step=delta*(1-Math.exp(-dt/112));
 // Catch up on a long jump (for example, returning to the top) without
 // dragging the camera behind the reader for several seconds.
 const limit=dt*(.00062+.0026*easeRange(Math.abs(delta),.16,.65));
 progress+=clamp(step,-limit,limit);
 if(Math.abs(progress-target)<.00009)progress=target;
 const copy=1-easeRange(progress,.025,.265);
 title.style.setProperty('--copy',copy);
 veil.style.setProperty('--a',copy);
 if(!reduce.matches&&engine){
  prepare();
  if(dirty||Math.abs(rendered-progress)>.000001){dirty=false;draw()}
 }
 if(progress===0||reduce.matches)screen3.style.opacity='0';
 if(progress!==target)queue()
}
function scrollFrame(){
 const distance=hero.offsetHeight-scene.offsetHeight;
 const u=reduce.matches?0:clamp(scrollY/Math.max(1,distance));
 // A gentler departure under the arch and a slower final approach.
 target=.58*u+.42*easeRange(u,0,1);
 if(scrollY>=hero.offsetHeight)progress=target;
 queue()
}
function resize(){
 const cssW=Math.max(frame.clientWidth,frame.clientHeight/2);
 const w=Math.round(Math.min(1440,cssW*Math.min(devicePixelRatio||1,3)));
 if(screen3.width!==w){screen3.width=w;screen3.height=w*2;dirty=true}
 scrollFrame();
}
function fallback(){
 if(mode==='flat')return;
 version++;
 let el=document.createElement('canvas');el.id='flight';el.setAttribute('aria-hidden','true');
 screen3.replaceWith(el);screen3=el;
 const ctx=el.getContext('2d',{alpha:false});views.clear();failed.clear();mode='flat';
 engine={
  allocate:(im,k)=>({im,k}),release:r=>r.im.close?.(),
  paint(t,l,r){
   ctx.globalAlpha=1;ctx.drawImage(l.im,0,0,el.width,el.height);
   if(l!==r){ctx.globalAlpha=clamp(t*N-l.k);ctx.drawImage(r.im,0,0,el.width,el.height);ctx.globalAlpha=1}
  }
 };resize();dirty=true;queue();
}
async function init(){
 if(started||reduce.matches)return;
 started=true;
 const load=requestAsset(0);requestAsset(1);
 try{
  const gl=screen3.getContext('webgl2',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
  if(!gl)throw Error('WebGL2 unavailable');
  const rr=await fetch('sky/world.bin');if(!rr.ok)throw Error('geometry missing');
  const mesh=await rr.arrayBuffer();
  screen3.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()},{once:true});
  engine=renderer(gl,mesh);mode='3d';
 }catch(err){console.warn(String(err));fallback()}
 resize();queue();
 // Let the opening image load first, then prefetch the path in order.
 await load;
 let cursor=2;
 async function worker(){while(cursor<=N&&!reduce.matches){await requestAsset(cursor++)}}
 worker();worker()
}
addEventListener('scroll',scrollFrame,{passive:true});addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{old=0;if(!document.hidden){dirty=true;queue()}});
reduce.addEventListener('change',()=>{if(reduce.matches){progress=target=0}else init();resize()});
resize();init();

// Only the arrow starts a guided pass. Touch, wheel and keyboard take over immediately.
const cue=$('.scroll'),mission=$('#mission');
let guided=0;
function stopPass(){
 cancelAnimationFrame(guided);
 guided=0;
}
for(const event of ['wheel','touchstart','pointerdown','keydown','pagehide','hashchange','popstate']){
 addEventListener(event,stopPass,{passive:true,capture:true});
}
document.addEventListener('visibilitychange',stopPass);
reduce.addEventListener('change',stopPass);
cue.addEventListener('click',event=>{
 if(reduce.matches||event.defaultPrevented||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 stopPass();
 const start=scrollY;
 const margin=parseFloat(getComputedStyle(mission).scrollMarginTop)||0;
 const pathLength=hero.offsetHeight-scene.offsetHeight;
 if(pathLength<=0||mission.offsetTop-margin<=start)return;
 const duration=1050+4300*clamp(1-start/pathLength);
 let elapsed=0,last;
 function fly(now){
  if(last!==undefined)elapsed+=Math.min(60,now-last);
  last=now;
  const t=clamp(elapsed/duration);
  // Ease only near the ends so the buildings pass at a steady pace.
  const ramp=.16;
  const x=t<ramp?t*t/(2*ramp):t>1-ramp?1-ramp-(1-t)**2/(2*ramp):t-ramp/2;
  const distance=mission.offsetTop-margin-start;
  scrollTo({top:start+distance*x/(1-ramp),behavior:'instant'});
  if(t<1){guided=requestAnimationFrame(fly);return}
  guided=0;
  if(location.hash!=='#mission')history.pushState(null,'','#mission');
  mission.setAttribute('tabindex','-1');
  mission.focus({preventScroll:true});
  mission.addEventListener('blur',()=>mission.removeAttribute('tabindex'),{once:true});
 }
 guided=requestAnimationFrame(fly);
});
