
typeof Object.getOwnPropertyDescriptors!="function"&&(Object.getOwnPropertyDescriptors=function(I){var F={},q=Object.getOwnPropertyNames(I);Object.getOwnPropertySymbols&&(q=q.concat(Object.getOwnPropertySymbols(I)));for(var Q=0;Q<q.length;Q++)F[q[Q]]=Object.getOwnPropertyDescriptor(I,q[Q]);return F});
function fn_1(I,F){var q=I<0!=F<0,Q=I<0?-I:I,me=F<0?-F:F,Ne=Math.floor(Q/65536),pe=Q%65536,Pe=Math.floor(me/65536),Oe=me%65536,Qe=pe*Oe,Je=pe*Pe,ge=Ne*Oe,Fe=Ne*Pe,Ie=Je+ge,Me=Qe+Ie%65536*65536,_e=Me%4294967296,et=Math.floor(Me/4294967296),ae=Fe+Math.floor(Ie/65536)+et;if(q){var tt=_e===0?0:1;_e=-_e>>>0,ae=-ae-tt>>>0}return[ae>>>0,_e>>>0]}
var CYRILLIC_GLYPHS={\u0410:[14,17,17,31,17,17,17],\u0411:[15,16,16,30,17,17,15],\u0412:[30,17,17,30,17,17,30],\u0413:[31,16,16,16,16,16,16],\u0414:[14,10,10,10,31,17,17],\u0415:[31,16,30,16,16,16,31],\u0401:[10,31,16,30,16,16,31],\u0416:[21,14,4,4,14,21,21],\u0417:[14,17,1,3,1,17,14],\u0418:[17,17,19,21,25,17,17],\u0419:[10,17,19,21,25,17,17],\u041A:[17,18,20,24,20,18,17],\u041B:[7,9,9,9,9,17,17],\u041C:[17,27,21,21,17,17,17],\u041D:[17,17,17,31,17,17,17],\u041E:[14,17,17,17,17,17,14],\u041F:[31,17,17,17,17,17,17],\u0420:[30,17,17,30,16,16,16],\u0421:[14,17,16,16,16,17,14],\u0422:[31,4,4,4,4,4,4],\u0423:[17,17,17,10,4,8,16],\u0424:[4,14,21,21,21,14,4],\u0425:[17,17,10,4,10,17,17],\u0426:[18,18,18,18,18,31,1],\u0427:[17,17,17,15,1,1,1],\u0428:[21,21,21,21,21,21,31],\u0429:[21,21,21,21,21,31,1],\u042A:[24,8,8,14,9,9,14],\u042B:[17,17,17,25,21,21,25],\u042C:[16,16,16,30,17,17,30],\u042D:[14,17,1,7,1,17,14],\u042E:[22,21,21,28,21,21,22],\u042F:[15,17,17,15,5,9,17]},
v_2=Object.defineProperty,v_3=Object.defineProperties,v_4=Object.getOwnPropertyDescriptors,v_5=Object.getOwnPropertySymbols,v_6=Object.prototype.hasOwnProperty,v_7=Object.prototype.propertyIsEnumerable,v_8=Math.pow,
fn_9=(I,F,q)=>F in I?v_2(I,F,{enumerable:!0,configurable:!0,writable:!0,value:q}):I[F]=q,
fn_10=(I,F)=>{for(var q in F||(F={}))v_6.call(F,q)&&fn_9(I,q,F[q]);if(v_5)for(var Q of v_5(F))v_7.call(F,Q)&&fn_9(I,Q,F[Q]);return I},
fn_11=(I,F)=>v_3(I,v_4(F)),
fn_12=(I,F,q)=>fn_9(I,typeof F!="symbol"?F+"":F,q);

(()=>{
var I={DEV:1,APP_ID:2,CERT_ID:3,NAME:4,VER:5,MEM_REQ:15,RESOLUTION_REQ:16,COMPILER:21,NAME_LIST:25,FILE_TYPE:33,RO_RW_ZIP:34,CHARSET:35},F=800,q=240,Q=320;
function me(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0}
function Ne(e){let t={offset:0,map:new Map,error:""},i=e.length;if(i<12)return t.error="too-small",t;let n=me(e,i-12);t.offset=n;let s=n,r=4294967295,h=0;for(;r!==0&&h++<64;){if(s+8>i)return t.error=`truncated@0x${s.toString(16)}`,t;r=me(e,s);let u=me(e,s+4);if(s+=8,r===0)break;if(s+u>i)return t.error=`oversize id=${r} @0x${s.toString(16)}`,t;t.map.set(r,e.slice(s,s+u)),s+=u}return r!==0&&(t.error="no-terminator"),t}
function pe(e,t){let i=e.map.get(t);return i&&i.length===4?me(i,0):0}
function Pe(e){let t=pe(e,I.MEM_REQ);return t===0?F:t}
function Oe(e){let t=pe(e,I.RESOLUTION_REQ);if(t===0)return{w:q,h:Q};let i=t>>>16&65535,n=t&65535;return i===0||n===0||i>2048||n>2048?{w:q,h:Q}:{w:i,h:n}}
function Qe(e){return pe(e,I.FILE_TYPE)}
function Je(e){return pe(e,I.RO_RW_ZIP)}
function ge(e,t,i){if(e.error)return"TAGERR";let n=Qe(e);return e.map.has(I.FILE_TYPE)&&(n===0||n===1||n===5)?Je(e)!==0?"ADS_ZIPPED":t?"ADS_ELF":i?"ADS_RAW_ZLIB":"ADS_RAW":t?"GCC_ELF":i?"GCC_ZLIB_ELF":"OTHER"}

var Fe=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],Ie=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Me=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],_e=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],et=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
function ae(e,t){if(t<0||t+2>e.length)return!1;let i=e[t],n=e[t+1];return(i&15)===8&&((i<<8)+n)%31===0}
function tt(e){let t=1,i=0,n=0;for(;n<e.length;){let s=Math.min(5552,e.length-n),r=n+s;for(;n<r;n++)t+=e[n],i+=t;t%=65521,i%=65521}return(i<<16|t)>>>0}
var ke=class{constructor(e,t){fn_12(this,"counts",new Int32Array(16)),fn_12(this,"symbols");for(let s=0;s<t;s++)this.counts[e[s]]++;this.counts[0]=0;let i=new Int32Array(16),n=0;for(let s=1;s<16;s++)i[s]=n,n+=this.counts[s];this.symbols=new Int32Array(n);for(let s=0;s<t;s++)e[s]!==0&&(this.symbols[i[e[s]]++]=s)}},
Ai=class{constructor(e,t){fn_12(this,"acc",0),fn_12(this,"nbits",0),this.src=e,this.pos=t}bits(e){for(;this.nbits<e;){if(this.pos>=this.src.length)throw new Error("inflate: input truncated");this.acc|=this.src[this.pos++]<<this.nbits,this.nbits+=8}let t=this.acc&(1<<e)-1;return this.acc>>>=e,this.nbits-=e,t}alignByte(){this.acc=0,this.nbits=0}byte(){if(this.pos>=this.src.length)throw new Error("inflate: input truncated");return this.src[this.pos++]}};
function it(e,t){let i=0,n=0,s=0;for(let r=1;r<=15;r++){i|=e.bits(1);let h=t.counts[r];if(i-h<n)return t.symbols[s+(i-n)];s+=h,n+=h,n<<=1,i<<=1}return-1}
function kt(e,t=0,i=64*1024*1024){if(!ae(e,t)||(e[t+1]&32)!==0)return null;try{let n=new Ai(e,t+2),s=new Uint8Array(Math.min(i,65536)),r=0,h=a=>{if(r+a<=s.length)return;let c=s.length;for(;c<r+a;)c*=2;if(c>i)throw new Error("inflate: output exceeds safety limit");let y=new Uint8Array(c);y.set(s.subarray(0,r)),s=y},u=0;do{u=n.bits(1);let a=n.bits(2);if(a===0){n.alignByte();let d=n.byte()|n.byte()<<8,_=n.byte()|n.byte()<<8;if(((d^65535)&65535)!==_)throw new Error("inflate: bad stored block length");h(d);for(let b=0;b<d;b++)s[r++]=n.byte();continue}if(a===3)throw new Error("inflate: bad block type");let c,y;if(a===1){let d=new Uint8Array(288),_=new Uint8Array(30);for(let b=0;b<144;b++)d[b]=8;for(let b=144;b<256;b++)d[b]=9;for(let b=256;b<280;b++)d[b]=7;for(let b=280;b<288;b++)d[b]=8;_.fill(5),c=new ke(d,288),y=new ke(_,30)}else{let d=n.bits(5)+257,_=n.bits(5)+1,b=n.bits(4)+4,p=new Uint8Array(19);for(let z=0;z<b;z++)p[et[z]]=n.bits(3);let w=new ke(p,19),M=new Uint8Array(d+_),A=d+_,E=0;for(;E<A;){let z=it(n,w);if(z<0)throw new Error("inflate: bad code-length symbol");if(z<16){M[E++]=z;continue}if(z===16){if(E===0)throw new Error("inflate: repeat with no prior length");let C=M[E-1],R=3+n.bits(2);for(let B=0;B<R&&E<A;B++)M[E++]=C}else if(z===17){let C=3+n.bits(3);for(let R=0;R<C&&E<A;R++)M[E++]=0}else{let C=11+n.bits(7);for(let R=0;R<C&&E<A;R++)M[E++]=0}}if(M[256]===0)throw new Error("inflate: no end-of-block code");c=new ke(M.subarray(0,d),d),y=new ke(M.subarray(d),_)}for(;;){let d=it(n,c);if(d<0)throw new Error("inflate: bad literal symbol");if(d<256){h(1),s[r++]=d;continue}if(d===256)break;let _=d-257;if(_>=Fe.length)throw new Error("inflate: bad length symbol");let b=Fe[_]+n.bits(Ie[_]),p=it(n,y);if(p<0||p>=Me.length)throw new Error("inflate: bad distance symbol");let w=Me[p]+n.bits(_e[p]);if(w>r)throw new Error("inflate: distance beyond output");h(b);for(let M=0;M<b;M++)s[r]=s[r-w],r++}}while(!u);n.alignByte();let o=s.subarray(0,r);if(n.pos+4>e.length)throw new Error("inflate: missing adler32");if((e[n.pos]<<24|e[n.pos+1]<<16|e[n.pos+2]<<8|e[n.pos+3])>>>0!==tt(o))throw new Error("inflate: adler32 mismatch");let f=n.pos+4;return{compressedOffset:t,compressedSize:f-t,bytes:o.slice()}}catch(n){return null}}

function Ct(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24|0}
function At(e,t=0){if(t<0||t+6>e.length)return!1;let i=e[t];if(i>=225||i%9>8||Math.floor(i/9)%5>4||Math.floor(i/45)>4)return!1;let n=Ct(e,t+1)>>>0;return n>=1&&n<=67108864}
function Et(e,t){let i=Math.max(0,Math.min(t,e.length));for(;i<e.length&&e[i]===0;)i++;return i}
function St(e,t=0,i=134217728){if(!At(e,t))return null;let n=Bt(e,t,t+5,i);if(n!==null)return n;if(t+14>e.length)return null;let s=0;for(let h=0;h<8;h++)s+=e[t+5+h]*v_8(2,8*h);let r=s<=0||s>i?-1:s;return Bt(e,t,t+13,i,r)}
function Bt(e,t,i,n,s=-1){if(i<0||i+6>e.length)return null;try{let r=e[t],h=r%9,u=Math.floor(r/9)%5,o=Math.floor(r/45);if(o>4||u>4||h>8)throw new Error("LZMA bad properties");let f=Ct(e,t+1)>>>0;if(f<1||f>67108864)throw new Error("LZMA bad dictionary size");let a=new zi(h,u,o,f,n);return{bytes:a.decode(e,i,s),nextInputOffset:a.inputConsumed}}catch(r){return null}}

var Ei=class{constructor(e){fn_12(this,"buf"),fn_12(this,"n",0),this.buf=new Uint8Array(Math.max(1024,Math.min(e,65536)))}get size(){return this.n}write(e){if(this.n===this.buf.length){let t=new Uint8Array(this.buf.length*2);t.set(this.buf),this.buf=t}this.buf[this.n++]=e&255}toBytes(){return this.buf.slice(0,this.n)}},
Si=class{constructor(e,t){fn_12(this,"pos"),fn_12(this,"range",-1),fn_12(this,"code",0),this.input=e,this.pos=t}init(){if(this.input[this.pos]!==0)throw new Error("LZMA range coder must start with zero byte");this.pos++,this.code=0;for(let e=0;e<4;e++){if(this.pos>=this.input.length)throw new Error("LZMA header truncated");this.code=this.code<<8|this.input[this.pos++]|0}}normalize(){if((this.range&4278190080)===0){if(this.pos>=this.input.length)throw new Error("LZMA stream truncated");this.range=this.range<<8|0,this.code=this.code<<8|this.input[this.pos++]|0}}decodeBit(e,t){let i=e[t]&65535,n=(this.range>>>11)*i>>>0|0;return this.code>>>0<n>>>0?(this.range=n,e[t]=i+(2048-i>>>5)&65535,this.normalize(),0):(this.range=this.range-n|0,this.code=this.code-n|0,e[t]=i-(i>>>5)&65535,this.normalize(),1)}decodeDirectBits(e){let t=0;for(let i=0;i<e;i++){this.range=this.range>>>1;let n=this.code-this.range>>>31;this.code=this.code-(this.range&n-1)|0,t=t<<1|1-n|0,this.normalize()}return t}},
Ce=class{constructor(e){fn_12(this,"probs"),this.numBitLevels=e,this.probs=new Int32Array(1<<e).fill(1024)}decode(e){let t=1;for(let i=0;i<this.numBitLevels;i++)t=t<<1|e.decodeBit(this.probs,t);return t-(1<<this.numBitLevels)}reverseDecode(e){let t=1,i=0;for(let n=0;n<this.numBitLevels;n++){let s=e.decodeBit(this.probs,t);t=t<<1|s,i|=s<<n}return i}},
zt=class{constructor(){fn_12(this,"choice",new Int32Array(2).fill(1024)),fn_12(this,"lowCoder",[]),fn_12(this,"midCoder",[]),fn_12(this,"highCoder",new Ce(8));for(let e=0;e<16;e++)this.lowCoder.push(new Ce(3)),this.midCoder.push(new Ce(3))}decode(e,t){return e.decodeBit(this.choice,0)===0?this.lowCoder[t].decode(e):e.decodeBit(this.choice,1)===0?8+this.midCoder[t].decode(e):16+this.highCoder.decode(e)}},
Bi=class{constructor(e,t){fn_12(this,"posMask"),fn_12(this,"lc"),fn_12(this,"coders",[]),this.posMask=(1<<e)-1,this.lc=t;let i=1<<e+t;for(let n=0;n<i;n++)this.coders.push(new Int32Array(768).fill(1024))}probsFor(e,t){return this.coders[((e&this.posMask)<<this.lc)+((t&255)>>>8-this.lc)]}decodeNormal(e,t,i){let n=this.probsFor(t,i),s=1;for(let r=0;r<8;r++)s=s<<1|e.decodeBit(n,s);return s&255}decodeWithMatchByte(e,t,i,n){let s=this.probsFor(t,i),r=1,h=n;for(let u=7;u>=0;u--){let o=h>>7&1;h<<=1;let f=e.decodeBit(s,(1+o<<8)+r);if(r=r<<1|f,f!==o){for(;r<256;)r=r<<1|e.decodeBit(s,r);break}}return r&255}},
zi=class{constructor(e,t,i,n,s){fn_12(this,"inputConsumed",-1),fn_12(this,"posStateMask"),fn_12(this,"isMatch",new Int32Array(192).fill(1024)),fn_12(this,"isRep",new Int32Array(12).fill(1024)),fn_12(this,"isRepG0",new Int32Array(12).fill(1024)),fn_12(this,"isRepG1",new Int32Array(12).fill(1024)),fn_12(this,"isRepG2",new Int32Array(12).fill(1024)),fn_12(this,"isRep0Long",new Int32Array(192).fill(1024)),fn_12(this,"posSlotDecoder",[]),fn_12(this,"posDecoders",new Int32Array(114).fill(1024)),fn_12(this,"alignDecoder",new Ce(4)),fn_12(this,"lenDecoder",new zt),fn_12(this,"repLenDecoder",new zt),fn_12(this,"literalDecoder"),fn_12(this,"dict"),fn_12(this,"dictPos",0),fn_12(this,"out"),fn_12(this,"maxOutput"),this.posStateMask=(1<<i)-1;for(let r=0;r<4;r++)this.posSlotDecoder.push(new Ce(6));this.literalDecoder=new Bi(t,e),this.dict=new Uint8Array(n),this.out=new Ei(s),this.maxOutput=s}dictGet(e){let t=this.dict.length;return this.dict[(this.dictPos-e-1+t)%t]}reverseDecode(e,t,i,n){let s=1,r=0;for(let h=0;h<n;h++){let u=i.decodeBit(e,t+s);s=s<<1|u,r|=u<<h}return r}dictPut(e){this.dict[this.dictPos]=e&255,this.dictPos++,this.dictPos===this.dict.length&&(this.dictPos=0),this.out.write(e)}decode(e,t,i){let n=new Si(e,t);n.init();let s=this.dict.length,r=0,h=0,u=0,o=0,f=0,a=0;for(;i<0||a<i;){if(this.out.size>this.maxOutput)throw new Error("LZMA output exceeds cap");let c=a&this.posStateMask;if(n.decodeBit(this.isMatch,(r<<4)+c)===0){let y=a===0?0:this.dict[(this.dictPos-1+s)%s],d=r>=7?this.literalDecoder.decodeWithMatchByte(n,a,y,this.dict[(this.dictPos-h-1+s)%s]):this.literalDecoder.decodeNormal(n,a,y);this.dictPut(d),a++,r=r<4?0:r<10?r-3:r-6}else{let y;if(n.decodeBit(this.isRep,r)===1){if(y=0,n.decodeBit(this.isRepG0,r)===0)n.decodeBit(this.isRep0Long,(r<<4)+c)===0&&(r=r<7?9:11,y=1);else{let d;n.decodeBit(this.isRepG1,r)===0?d=u:(n.decodeBit(this.isRepG2,r)===0?d=o:(d=f,f=o),o=u),u=h,h=d}y===0&&(y=2+this.repLenDecoder.decode(n,c),r=r<7?8:11)}else{f=o,o=u,u=h,y=2+this.lenDecoder.decode(n,c),r=r<7?7:10;let d=this.posSlotDecoder[y<6?y-2:3].decode(n);if(d>=4){let _=(d>>1)-1;h=(2|d&1)<<_|0,d<14?h=h+this.reverseDecode(this.posDecoders,h-d-1,n,_)|0:(h=h+(n.decodeDirectBits(_-4)<<4|0)|0,h=h+this.alignDecoder.reverseDecode(n)|0)}else h=d;if(h>>>0===4294967295){if(i>=0)throw new Error("LZMA EOS marker with known size");break}}if(i>=0&&a+y>i)throw new Error("LZMA length overrun");if(h<0||h>=s||h>=a)throw new Error("LZMA invalid distance");for(let d=0;d<y;d++)this.dictPut(this.dictGet(h)),a++}}return this.inputConsumed=n.pos,this.out.toBytes()}},
st=class Le{constructor(){fn_12(this,"regions",[]),fn_12(this,"lowPage",new Uint8Array(4096)),fn_12(this,"mappedBytesTotal",0),fn_12(this,"last",null)}map(t,i,n,s,r){if(i<=0)throw new Error("size must be > 0");if(i>33554432)throw new Error("guest mapping exceeds region limit");if(this.mappedBytesTotal+i>134217728)throw new Error("guest mappings exceed total limit");let h=t>>>0,u=h+i;if(u>4294967296)throw new Error("guest mapping wraps address space");for(let f of this.regions){let a=f.start>>>0,c=a+f.size;if(!(u<=a||h>=c))throw new Error(`guest mapping overlaps @0x${h.toString(16)} size=${i} with @0x${a.toString(16)} size=${f.size}`)}let o={start:t|0,size:i,readable:n,writable:s,executable:r,data:new Uint8Array(i)};return this.regions.push(o),this.regions.sort((f,a)=>(f.start>>>0)-(a.start>>>0)),this.mappedBytesTotal+=i,o}static contains(t,i,n){return n<0||n>t.size?!1:i-t.start>>>0<=t.size-n>>>0}find(t,i){if(i<0)return null;let n=this.last;if(n!==null&&Le.contains(n,t,i))return n;for(let s of this.regions)if(Le.contains(s,t,i))return this.last=s,s;return null}hasRealMapping(t,i){let n=this.last;if(n!==null&&Le.contains(n,t,i))return!0;for(let s of this.regions)if(Le.contains(s,t,i))return!0;return!1}isMapped(t,i=1){if(this.hasRealMapping(t,i))return!0;let n=t>>>0;return i>=0&&n+i<=4096}off(t,i){return i-t.start|0}read8(t){let i=this.find(t,1);if(i!==null){if(!i.readable)throw new Error(`Read protect @0x${(t>>>0).toString(16)}`);return i.data[this.off(i,t)]}let n=t>>>0;if(n<4096)return this.lowPage[n];throw new Error(`Unmapped read @0x${n.toString(16)}`)}read16(t){let i=this.find(t,2);if(i!==null){if(!i.readable)throw new Error(`Read protect @0x${(t>>>0).toString(16)}`);let n=this.off(i,t);return i.data[n]|i.data[n+1]<<8}return this.read8(t)|this.read8(t+1)<<8}read32(t){let i=this.find(t,4);if(i!==null){if(!i.readable)throw new Error(`Read protect @0x${(t>>>0).toString(16)}`);let n=this.off(i,t),s=i.data;return s[n]|s[n+1]<<8|s[n+2]<<16|s[n+3]<<24|0}return this.read8(t)|this.read8(t+1)<<8|this.read8(t+2)<<16|this.read8(t+3)<<24|0}write8(t,i,n=!1){let s=this.find(t,1);if(s!==null){if(!n&&!s.writable)throw new Error(`Write protect @0x${(t>>>0).toString(16)}`);s.data[this.off(s,t)]=i&255;return}let r=t>>>0;if(r<4096){this.lowPage[r]=i&255;return}throw new Error(`Unmapped write @0x${r.toString(16)}`)}write16(t,i,n=!1){let s=this.find(t,2);if(s!==null){if(!n&&!s.writable)throw new Error(`Write protect @0x${(t>>>0).toString(16)}`);let r=this.off(s,t);s.data[r]=i&255,s.data[r+1]=i>>>8&255;return}this.write8(t,i,n),this.write8(t+1,i>>>8,n)}write32(t,i,n=!1){let s=this.find(t,4);if(s!==null){if(!n&&!s.writable)throw new Error(`Write protect @0x${(t>>>0).toString(16)}`);let r=this.off(s,t),h=s.data;h[r]=i&255,h[r+1]=i>>>8&255,h[r+2]=i>>>16&255,h[r+3]=i>>>24&255;return}this.write8(t,i,n),this.write8(t+1,i>>>8,n),this.write8(t+2,i>>>16,n),this.write8(t+3,i>>>24,n)}readBytes(t,i){let n=this.find(t,i);if(n!==null)return n.data.subarray(this.off(n,t),this.off(n,t)+i).slice();let s=new Uint8Array(i);for(let r=0;r<i;r++)s[r]=this.read8(t+r);return s}writeBytes(t,i,n=0,s=i.length-n,r=!1){let h=this.find(t,s);if(h===null)throw new Error(`Unmapped guest memory @0x${(t>>>0).toString(16)} size=${s}`);if(!r&&!h.writable)throw new Error(`Write protection fault @0x${(t>>>0).toString(16)}`);h.data.set(i.subarray(n,n+s),this.off(h,t))}readCString(t,i=256){let n="";for(let s=0;s<i;s++){let r=this.read8(t+s);if(r===0)break;n+=String.fromCharCode(r)}return n}fillBytes(t,i,n,s=!1){if(n<=0)return;let r=this.find(t,n);if(r!==null){if(!s&&!r.writable)throw new Error(`Write protection fault @0x${(t>>>0).toString(16)}`);r.data.fill(i&255,this.off(r,t),this.off(r,t)+n);return}for(let h=0;h<n;h++)this.write8(t+h,i,s)}copyBytes(t,i,n,s=!1){n<=0||this.writeBytes(i,this.readBytes(t,n),0,n,s)}};

function Rt(e,t){return e+t-1&-t}
var Ri=2e7,Li=8e7,Lt=8e3;
function nt(e,t){let i=t&31,n=e>>>0;return i===0?n:(n>>>i|n<<32-i)>>>0}

var Ni=class{constructor(e){fn_12(this,"r",new Int32Array(16)),fn_12(this,"n",!1),fn_12(this,"z",!1),fn_12(this,"c",!1),fn_12(this,"v",!1),fn_12(this,"thumb",!0),fn_12(this,"halted",!1),fn_12(this,"instructions",0),fn_12(this,"apiCalls",0),fn_12(this,"exitRequested",!1),fn_12(this,"maxIns",2e6),fn_12(this,"haltAddr",16842748),fn_12(this,"apiBase",16777216),fn_12(this,"apiEnd",16842748),fn_12(this,"onApiCall",null),fn_12(this,"fault",null),fn_12(this,"unknownCount",0),fn_12(this,"semihostingExitAsReturn",!1),fn_12(this,"onExit",null),this.mem=e}reset(e){this.r.fill(0),this.jump(e),this.r[13]=68157424,this.r[14]=0,this.halted=!1,this.exitRequested=!1,this.instructions=0,this.apiCalls=0,this.fault=null,this.unknownCount=0,this.n=this.z=this.c=this.v=!1}jump(e){this.thumb=(e&1)===1,this.r[15]=e&-2|0}setPc(e){this.r[15]=e&-2|0}isApi(e){let t=e>>>0;return t>=this.apiBase>>>0&&t<this.apiEnd>>>0&&(t&3)===0}setNZ(e){this.n=(e|0)<0,this.z=(e|0)===0}addWithCarry(e,t,i){let n=(e>>>0)+(t>>>0)+(i&1),s=n|0;return this.c=n>4294967295,this.v=((e^s)&(t^s)|0)<0,this.setNZ(s),s}subWithCarry(e,t,i){return this.addWithCarry(e,(~t|0)>>>0,i&1)}arg(e){return e<4?this.r[e]|0:this.mem.read32((this.r[13]|0)+(e-4<<2))}callGuest(e,t,i,n,s=0){if((e|0)===0)throw new Error("Guest function address is null");let r=this.r[15]|0,h=this.r[14]|0,u=this.thumb,o=this.halted,f=this.instructions,a=this.fault;for(let w=0;w<4;w++)this.r[w]=(w<t.length?t[w]:0)|0;this.r[14]=this.haltAddr,this.thumb=(e&1)===1,this.r[15]=e&-2|0,this.halted=!1,this.fault=null;let c=i>=Ri,y=c?Math.min(Li,i*4):i,d=i,_=0,b=f;for(;!this.halted&&!this.exitRequested&&((this.r[15]|0)&-2)!==(this.haltAddr|0);){if(this.instructions-f>=d){if(!c||d>=y){this.fault={kind:"budget",pc:this.r[15]|0,word:0,detail:`callback limit ${d} function=0x${(e>>>0).toString(16)}`},this.exitRequested=!0;break}let w=Date.now();if(_===0)_=w+Lt;else if(w>=_){this.fault={kind:"budget",pc:this.r[15]|0,word:0,detail:`callback wall watchdog ${Lt}ms after soft limit function=0x${(e>>>0).toString(16)}`},this.exitRequested=!0;break}d=Math.min(y,d+i);continue}if(n&&s>0&&this.instructions-b>=s&&(b=this.instructions,n(this)))break;this.step()}let p=this.r[0]|0;return this.exitRequested?this.instructions===f&&!this.fault&&(this.fault=a):(this.r[15]=r,this.r[14]=h,this.thumb=u,this.halted=o,this.fault||(this.fault=a)),p}run(e=this.maxIns){for(this.maxIns=e;!this.halted&&!this.exitRequested&&this.instructions<e;)this.step();!this.halted&&!this.exitRequested&&!this.fault&&(this.fault={kind:"budget",pc:this.r[15]|0,word:0,detail:`maxIns=${e}`},this.exitRequested=!0)}step(){if(this.exitRequested)return!1;let e=this.r[15]|0;if(e>>>0===this.haltAddr>>>0)return this.exitRequested=!0,!1;if(this.isApi(e))return(!this.onApiCall||!this.onApiCall(e))&&(this.r[0]=0),this.apiCalls++,this.instructions++,this.halted||this.jump(this.r[14]|0),!0;if(e>=0&&e<65536&&!this.mem.hasRealMapping(e&-2,4)){let t=this.r[14]|0,i=t&-2|0;return i>=0&&i<65536&&!this.mem.hasRealMapping(i,4)?this.halted=!0:(this.thumb=(t&1)===1,this.r[15]=i),this.instructions++,!0}try{this.thumb?this.stepThumb(e):this.stepArm(e)}catch(t){return this.fault={kind:"unmapped",pc:e,word:0,detail:t instanceof Error?t.message:String(t)},this.exitRequested=!0,!1}return this.instructions++,!0}condOk(e){switch(e){case 0:return this.z;case 1:return!this.z;case 2:return this.c;case 3:return!this.c;case 4:return this.n;case 5:return!this.n;case 6:return this.v;case 7:return!this.v;case 8:return this.c&&!this.z;case 9:return!this.c||this.z;case 10:return this.n===this.v;case 11:return this.n!==this.v;case 12:return!this.z&&this.n===this.v;case 13:return this.z||this.n!==this.v;default:return!0}}fail(e,t,i){this.unknownCount++,this.fault={kind:"undefined",pc:e,word:t,detail:i},this.exitRequested=!0}read32Safe(e,t){try{return this.mem.read32(e)|0}catch(i){return t}}semihosting(){let e=this.r[0]|0,t=this.r[1]|0;switch(e){case 1:{let i=this.read32Safe(t,0),n=Math.min(Math.max(this.read32Safe(t+8,0),0),256),s="";if(i!==0&&n>0)try{for(let r=0;r<n;r++)s+=String.fromCharCode(this.mem.read8(i+r))}catch(r){s=""}this.r[0]=s===":tt"?1:-1;return}case 2:this.r[0]=0;return;case 3:case 4:this.r[0]=0;return;case 5:{let i=this.read32Safe(t,-1),n=Math.max(this.read32Safe(t+8,0),0);this.r[0]=i===1||i===2?0:n;return}case 6:this.r[0]=Math.max(this.read32Safe(t+8,0),0);return;case 7:this.r[0]=-1;return;case 8:this.r[0]=t<0?1:0;return;case 9:this.r[0]=t===1||t===2?1:0;return;case 10:case 12:case 14:case 15:case 18:this.r[0]=-1;return;case 16:this.r[0]=Math.floor(Date.now()/10)&2147483647|0;return;case 17:this.r[0]=Math.min(Math.floor(Date.now()/1e3),2147483647)|0;return;case 19:this.r[0]=0;return;case 21:{let i=this.read32Safe(t,0);try{i!==0&&this.mem.write8(i,0)}catch(n){}try{this.mem.write32(t+4,0)}catch(n){}this.r[0]=0;return}case 24:case 32:this.semihostingExitAsReturn?this.halted=!0:this.onExit?this.onExit(0):this.exitRequested=!0,this.r[0]=0;return;case 48:{let i=Date.now();try{this.mem.write32(t,i|0),this.mem.write32(t+4,Math.floor(i/4294967296)|0)}catch(n){}this.r[0]=0;return}case 49:this.r[0]=1e3;return;default:this.r[0]=-1;return}}stepArm(e){if((e&3)!==0){this.fault={kind:"align",pc:e,word:0,detail:"arm-fetch-unaligned"},this.exitRequested=!0;return}let t=this.mem.read32(e)|0,i=e+4|0,n=t>>>28&15;if(!this.condOk(n)){this.r[15]=i;return}let s=t>>>25&7;if(s===5){if(n===15){let u=(t&16777215)<<8>>8,o=e+8+(u<<2)+((t>>>24&1)<<1)|0;this.r[14]=i,this.thumb=!0,this.setPc(o);return}let r=(t&16777215)<<8>>8,h=e+8+(r<<2)|0;if((t>>>24&1)===0){this.r[15]=h;return}this.r[14]=i|(this.thumb?1:0),this.r[15]=h;return}if(s===7){if((t>>>24&15)===15){if((t|0)===-284019626){this.semihosting(),this.r[15]=i;return}this.fault={kind:"swi",pc:e,word:t,detail:`swi 0x${(t&16777215).toString(16)}`},this.exitRequested=!0;return}this.r[15]=i;return}if(s===6){this.r[15]=i;return}if(s===4){this.blockArm(e,t,i);return}if(s===2||s===3){this.ldstArm(e,t,s===3,i);return}if(s===0||s===1){this.miscArm(e,t,i);return}this.fail(e,t,`arm-class${s}`)}blockArm(e,t,i){let n=t>>>24&1,s=t>>>23&1,r=t>>>21&1,h=t>>>20&1,u=t>>>16&15,o=[];for(let d=0;d<16;d++)t>>>d&1&&o.push(d);if(o.length===0){this.r[15]=i;return}let f=this.r[u]|0,a=o.length*4,c=(s===1?n===1?f+4:f:f-a)|0;if(h)for(let d of o){let _=this.mem.read32(c);d===15?(this.thumb=(_&1)===1,this.r[15]=_&-2|0):this.r[d]=_|0,c=c+4|0}else for(let d of o)this.mem.write32(c,d===15?e+12&-4:this.r[d]|0),c=c+4|0;let y=h===1&&(t>>>u&1)===1;r===1&&!y&&(this.r[u]=(s===1?f+a:f-a)|0),h===1&&(t>>>15&1)===1||(this.r[15]=i)}ldstArm(e,t,i,n){let s=t>>>24&1,r=t>>>23&1,h=t>>>22&1,u=t>>>21&1,o=t>>>20&1,f=t>>>16&15,a=t>>>12&15,c;i?c=this.decodeShiftedRegister(e,t&4095).v>>>0:c=t&4095;let y=(r===1?c:-c)|0,d=f===15?e+8|0:this.r[f]|0,_=(s===1?d+y|0:d)|0;if((s===0||u===1)&&(this.r[f]=d+y|0),o){let b=h?this.mem.read8(_):this.mem.read32(_);if(a===15){this.thumb=(b&1)===1,this.setPc(b);return}this.r[a]=b|0}else h?this.mem.write8(_,this.r[a]):this.mem.write32(_,a===15?e+12&-4:this.r[a]);this.r[15]=n}dataProcessing(e,t,i){let n=t>>>21&15,s=(t&1048576)!==0,r=t>>>16&15,h=t>>>12&15,u={n:this.n,z:this.z,c:this.c,v:this.v},o=this.c,f=r===15?e+8|0:this.r[r]|0,a=this.operand2(e,t),c=a.v;a.c!==null&&(this.c=a.c);let y=o?1:0,d=0,_=!0;switch(n){case 0:d=f&c|0,this.setNZ(d);break;case 1:d=f^c|0,this.setNZ(d);break;case 2:d=this.subWithCarry(f,c,1);break;case 3:d=this.subWithCarry(c,f,1);break;case 4:d=this.addWithCarry(f,c,0);break;case 5:d=this.addWithCarry(f,c,y);break;case 6:d=this.subWithCarry(f,c,y?0:1);break;case 7:d=this.subWithCarry(c,f,y?0:1);break;case 8:d=f&c|0,this.setNZ(d),_=!1;break;case 9:d=f^c|0,this.setNZ(d),_=!1;break;case 10:d=this.subWithCarry(f,c,1),_=!1;break;case 11:d=this.addWithCarry(f,c,0),_=!1;break;case 12:d=f|c|0,this.setNZ(d);break;case 13:d=c|0,this.setNZ(d);break;case 14:d=f&~c|0,this.setNZ(d);break;default:d=~c|0,this.setNZ(d);break}if(s||(this.n=u.n,this.z=u.z,this.c=u.c,this.v=u.v),!_){this.r[15]=i;return}if(h===15){this.r[15]=d&-4|0;return}this.r[h]=d|0,this.r[15]=i}miscArm(e,t,i){let n=t>>>16&15,s=t>>>12&15,r=t>>>8&15,h=t&15,u=t>>>4&15;if((t&268435440)===19922704){this.jump(this.r[h]|0);return}if((t&268435440)===19922736){this.r[14]=i|(this.thumb?1:0),this.jump(this.r[h]|0);return}if((t&263254016)===16838656){this.r[n]=this.cpsr()|0,this.r[15]=i;return}if((t&263254016)===18935808||(t&263254016)===52490240){let d=(t&33554432)!==0,_;if(d){let b=(t>>>8&15)*2;_=b===0?t&255:nt(t&255,b)|0}else _=this.r[h]|0;this.setCpsr(_,n),this.r[15]=i;return}if((t&268374e3)===24055568){let d=this.r[h]|0;this.r[s]=(d===0?32:Math.clz32(d))|0,this.r[15]=i;return}if((t&33554432)!==0){this.dataProcessing(e,t,i);return}{let d=t&267387024;if(d===16777344||d===20971648||d===23068800||d===18874496){let _=(A,E)=>(E?A>>16:A<<16>>16)|0,b=t&15,p=t>>>8&15,w=(t&32)!==0,M=(t&64)!==0;if(d===16777344){let A=t>>>16&15,E=t>>>12&15;this.r[A]=_(this.r[b],w)*_(this.r[p],M)+(this.r[E]|0)|0}else if(d===20971648){let A=t>>>16&15,E=t>>>12&15,z=fn_1(_(this.r[b],w),_(this.r[p],M)),C=(this.r[E]>>>0)+z[1],R=(this.r[A]|0)+z[0]+(C>=4294967296?1:0);this.r[E]=C|0,this.r[A]=R|0}else if(d===23068800){let A=t>>>16&15;this.r[A]=_(this.r[b],w)*_(this.r[p],M)|0}else{let A=t>>>16&15,E=t>>>12&15,z=fn_1(this.r[b]|0,_(this.r[p],M)),C=z[1]>>>16|z[0]<<16|0;this.r[A]=(t&32)!==0?C:C+(this.r[E]|0)|0}this.r[15]=i;return}}let o=t>>>24&1,f=t>>>23&1,a=t>>>22&1,c=t>>>21&1,y=t>>>20&1;if(u===9){if(o===1){let A=this.r[n]|0,E=a===1?this.mem.read8(A):this.mem.read32(A);a===1?this.mem.write8(A,this.r[h]):this.mem.write32(A,this.r[h]),this.r[s]=E|0,this.r[15]=i;return}let d=t>>>21&7;if(d<=1){let A=Math.imul(this.r[h]|0,this.r[r]|0)|0,E=d===1?A+(this.r[s]|0)|0:A;n===15?this.r[15]=E&-4|0:this.r[n]=E|0,y===1&&this.setNZ(E),this.r[15]=i;return}if(d<4){this.fail(e,t,"arm-mul-undefined");return}let _=(d&2)!==0,b=(d&1)!==0,p=fn_1(_?this.r[h]|0:this.r[h]>>>0,_?this.r[r]|0:this.r[r]>>>0),w=p[1]>>>0,M=p[0]>>>0;if(b){let A=(this.r[s]>>>0)+w;w=A>>>0,M=(this.r[n]>>>0)+M+(A>4294967295?1:0)>>>0}this.r[s]=w|0,this.r[n]=M|0,y===1&&(this.n=(M|0)<0,this.z=w===0&&M===0),this.r[15]=i;return}if((u&9)===9){let d=t>>>5&3,_=a===1?(t>>>8&15)<<4|t&15:this.r[h]|0,b=n===15?e+8|0:this.r[n]|0,p=(f===1?_:-_)|0,w=(o===1?b+p|0:b)|0;if(n!==15&&(o===0?this.r[n]=b+p|0:c===1&&(this.r[n]=w|0)),y){let M;if(d===1?M=this.mem.read16(w):d===2?M=this.mem.read8(w)<<24>>24:d===3?M=this.mem.read16(w)<<16>>16:M=0,s===15){this.thumb=(M&1)===1,this.setPc(M);return}this.r[s]=M|0}else if(d===1)this.mem.write16(w,this.r[s]);else if(d===2||d===3){if(s>=15){this.fail(e,t,d===2?"LDRD invalid Rd":"STRD invalid Rd");return}d===2?(this.r[s]=this.mem.read32(w)|0,this.r[s+1]=this.mem.read32(w+4)|0):(this.mem.write32(w,this.r[s]),this.mem.write32(w+4,this.r[s+1]))}else{this.fail(e,t,"arm-half-undefined");return}this.r[15]=i;return}if((t&16)===0||(u&8)===0){this.dataProcessing(e,t,i);return}this.fail(e,t,"arm-undefined")}cpsr(){return(this.n?2147483648:0)|(this.z?1073741824:0)|(this.c?536870912:0)|(this.v?268435456:0)|(this.thumb?32:0)|0}setCpsr(e,t){(t&8)!==0&&(this.n=(e&2147483648)!==0),(t&4)!==0&&(this.z=(e&1073741824)!==0),(t&2)!==0&&(this.c=(e&536870912)!==0),(t&1)!==0&&(this.v=(e&268435456)!==0)}barrel(e,t,i,n){let s=e>>>0;switch(!n&&(t===1||t===2)&&i===0&&(i=32),t){case 0:return i===0?{v:e|0,c:null}:i>=32?{v:0,c:i===32?(s&1)!==0:!1}:{v:s<<i|0,c:(s>>>32-i&1)!==0};case 1:return i===0?{v:e|0,c:null}:i>=32?{v:0,c:i===32?s>>>31!==0:!1}:{v:s>>>i|0,c:(s>>>i-1&1)!==0};case 2:return i===0?{v:e|0,c:null}:i>=32?{v:(s|0)>>31,c:s>>>31!==0}:{v:(s|0)>>i,c:(s>>>i-1&1)!==0};default:{if(!n&&i===0)return{v:(this.c?1:0)<<31|s>>>1|0,c:(s&1)!==0};let r=i&31;return r===0?{v:e|0,c:null}:{v:nt(s,r)|0,c:(s>>>r-1&1)!==0}}}}operand2(e,t){if((t&33554432)!==0){let i=(t>>>8&15)*2,n=t&255;if(i===0)return{v:n,c:null};let s=nt(n,i);return{v:s|0,c:s>>>31!==0}}return this.decodeShiftedRegister(e,t&4095)}decodeShiftedRegister(e,t){let i=t&15,n=i===15?e+8|0:this.r[i]|0,s=t>>>5&3;if((t&16)===0)return this.barrel(n,s,t>>>7&31,!1);let r=t>>>8&15,h=r===15?e+8|0:this.r[r]|0;return this.barrel(n,s,h&255,!0)}stepThumb(e){if((e&1)!==0){this.fault={kind:"align",pc:e,word:0,detail:"thumb-fetch-odd"},this.exitRequested=!0;return}let t=this.mem.read16(e),i=this.r,n=e+2|0;if((t&63488)<=4096){let s=t>>>11&3,r=t>>>6&31,h=this.barrel(i[t>>>3&7]|0,s,s===0?r:r===0?32:r,!1);i[t&7]=h.v|0,h.c!==null&&(this.c=h.c),this.setNZ(h.v),i[15]=n;return}if((t&63488)===6144){let s=t>>>9&1,r=t>>>6&7,h=t>>>3&7,u=t&7,o=(t>>>10&1)===1?r:i[r]|0;i[u]=s===1?this.subWithCarry(i[h]|0,o,1):this.addWithCarry(i[h]|0,o,0),i[15]=n;return}if((t&57344)===8192){let s=t>>>11&3,r=t>>>8&7,h=t&255;s===0?(i[r]=h,this.setNZ(h)):s===1?this.subWithCarry(i[r]|0,h,1):s===2?i[r]=this.addWithCarry(i[r]|0,h,0):i[r]=this.subWithCarry(i[r]|0,h,1),i[15]=n;return}if((t&64512)===16384){this.aluThumb(t,n);return}if((t&64512)===17408){let s=t>>>8&3,r=t>>>7&1,h=t>>>3&15,u=r<<3|t&7,o=e+4|0,f=h===15?o:i[h]|0,a=u===15?o:i[u]|0,c={n:this.n,z:this.z,c:this.c,v:this.v};if(s===0){let y=this.addWithCarry(a,f,0);if(u===15){this.thumb=!0,this.r[15]=y&-2|0;return}i[u]=y,i[15]=n}else if(s===1){this.subWithCarry(a,f,1),i[15]=n;return}else if(s===2){if(u===15){this.thumb=!0,this.r[15]=f&-2|0;return}i[u]=f,i[15]=n}else{r===1&&(this.r[14]=n|1),this.jump(f);return}this.n=c.n,this.z=c.z,this.c=c.c,this.v=c.v;return}if((t&63488)===18432){i[t>>>8&7]=this.mem.read32((e&-3)+4+((t&255)<<2)|0)|0,i[15]=n;return}if((t&61440)===20480){let s=t>>>9&7,r=(i[t>>>3&7]|0)+(i[t>>>6&7]|0)|0;this.memAccess(t&7,s,r,n);return}if((t&57344)===24576){let s=t>>>11&3,r=[0,4,2,6],h=(i[t>>>3&7]|0)+(t>>>6&31)*(s>=2?1:4)|0;this.memAccess(t&7,r[s],h,n);return}if((t&61440)===32768){let s=(i[t>>>3&7]|0)+(t>>>6&31)*2|0;this.memAccess(t&7,(t>>>11&1)===1?5:1,s,n);return}if((t&61440)===36864){let s=t>>>8&7,r=(i[13]|0)+((t&255)<<2)|0;(t>>>11&1)===1?i[s]=this.mem.read32(r)|0:this.mem.write32(r,i[s]),i[15]=n;return}if((t&61440)===40960){let s=(t>>>11&1)===1?i[13]|0:(e&-3)+4|0;i[t>>>8&7]=s+((t&255)<<2)|0,i[15]=n;return}if((t&65280)===45056){let s=(t&127)<<2;i[13]=((t>>>7&1)===1?(i[13]|0)-s:(i[13]|0)+s)|0,i[15]=n;return}if((t&65280)===48640){this.fault={kind:"breakpoint",pc:e,word:t,detail:`bkpt #${t&255}`},this.exitRequested=!0;return}if((t&65024)===46080||(t&65024)===48128){this.pushPop(t)||(i[15]=n);return}if((t&61440)===49152){let s=(t>>>11&1)===1,r=t>>>8&7,h=t&255,u=i[r]|0;for(let o=0;o<8;o++)(h>>>o&1)!==0&&(s?i[o]=this.mem.read32(u):this.mem.write32(u,i[o]),u=u+4|0);h!==0&&!(s&&(h>>>r&1)===1)&&(i[r]=u|0),i[15]=n;return}if((t&61440)===53248){let s=t>>>8&15;if(s===15){if((t&255)===171){this.semihosting(),i[15]=n;return}this.fault={kind:"swi",pc:e,word:t,detail:`svc #${t&255}`},this.exitRequested=!0;return}if(s===14){this.fail(e,t,"thumb-undefined-branch");return}let r=(t&255)<<24>>23;i[15]=this.condOk(s)?e+4+r&-2|0:n;return}if((t&63488)===57344){let s=(t&2047)<<21>>20;i[15]=e+4+s&-2|0;return}if((t&63488)===61440){let s=this.mem.read16(e+2|0),r=s>>>11&31,h=r===29;if(r!==31&&!h){this.fail(e,s,"thumb-bl-second-word");return}let u=((t&2047)<<12|(s&2047)<<1)<<9>>9;i[14]=e+4|1,this.thumb=!h,i[15]=h?e+4+u&-4|0:e+4+u&-2|0;return}this.fail(e,t,"thumb-undefined")}aluThumb(e,t){let i=this.r,n=e>>>6&15,s=e>>>3&7,r=e&7,h=i[r]|0,u=i[s]|0,o;switch(n){case 0:o=h&u|0,this.setNZ(o),i[r]=o;break;case 1:o=h^u|0,this.setNZ(o),i[r]=o;break;case 2:case 3:case 4:case 7:{let f=this.barrel(h,n===2?0:n===3?1:n===4?2:3,u&255,!0);f.c!==null&&(this.c=f.c),o=f.v|0,this.setNZ(o),i[r]=o;break}case 5:i[r]=this.addWithCarry(h,u,this.c?1:0);break;case 6:i[r]=this.subWithCarry(h,u,this.c?1:0);break;case 8:o=h&u|0,this.setNZ(o);break;case 9:i[r]=this.subWithCarry(0,u,1);break;case 10:this.subWithCarry(h,u,1);break;case 11:this.addWithCarry(h,u,0);break;case 12:o=h|u|0,this.setNZ(o),i[r]=o;break;case 13:o=Math.imul(h,u)|0,this.setNZ(o),this.c=!1,i[r]=o;break;case 14:o=h&~u|0,this.setNZ(o),i[r]=o;break;default:o=~u|0,this.setNZ(o),i[r]=o;break}i[15]=t}memAccess(e,t,i,n){let s=this.r;switch(t){case 0:this.mem.write32(i,s[e]);break;case 1:this.mem.write16(i,s[e]);break;case 2:this.mem.write8(i,s[e]);break;case 3:s[e]=this.mem.read8(i)<<24>>24;break;case 4:case 5:{let r=t===4?this.mem.read32(i):this.mem.read16(i);if(e===15){this.thumb=(r&1)===1,this.setPc(r);return}s[e]=r|0;break}case 6:s[e]=this.mem.read8(i);break;default:s[e]=this.mem.read16(i)<<16>>16;break}s[15]=n}pushPop(e){let t=this.r,i=(e>>>11&1)===1,n=(e>>>8&1)===1,s=e&255;if(!i){let h=t[13]|0;n&&(h=h-4|0,this.mem.write32(h,t[14]));for(let u=7;u>=0;u--)(s>>>u&1)===1&&(h=h-4|0,this.mem.write32(h,t[u]));return t[13]=h|0,!1}let r=t[13]|0;for(let h=0;h<8;h++)(s>>>h&1)!==0&&(t[h]=this.mem.read32(r),r=r+4|0);if(n){let h=this.mem.read32(r);return t[13]=r+4|0,this.thumb=(h&1)===1,t[15]=h&-2|0,!0}return t[13]=r|0,!1}};

var Nt={" ":[0,0,0,0,0,0,0],"!":[4,4,4,4,4,0,4],'"':[10,10,0,0,0,0,0],"#":[10,10,31,10,31,10,10],$:[4,15,20,14,5,30,4],"%":[25,26,2,4,8,19,25],"&":[12,18,20,8,21,18,13],"'":[4,4,0,0,0,0,0],"(":[2,4,4,4,4,4,2],")":[8,4,4,4,4,4,8],"*":[4,21,4,21,4,0,0],"+":[0,4,4,31,4,4,0],",":[0,0,0,0,0,12,8],"-":[0,0,0,31,0,0,0],".":[0,0,0,0,0,12,12],"/":[1,2,4,8,16,0,0],":":[0,12,12,0,12,12,0],";":[0,12,12,0,12,8,0],"<":[2,4,8,16,8,4,2],"=":[0,0,31,0,31,0,0],">":[8,4,2,1,2,4,8],"?":[14,17,1,6,4,0,4],"@":[14,17,23,21,23,16,14],"[":[14,16,16,16,16,16,14],"\\":[16,8,4,2,1,0,0],"]":[7,1,1,1,1,1,7],"^":[4,10,17,0,0,0,0],_:[0,0,0,0,0,0,31],"`":[8,4,2,0,0,0,0],"{":[6,8,8,16,8,8,6],"|":[4,4,4,4,4,4,4],"}":[12,2,2,1,2,2,12],"~":[0,0,8,25,2,0,0],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,17,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31]},Pi=[31,17,17,17,17,17,31];
function Ae(e,t,i){return e<t?t:e>i?i:e}
var Oi=class Ci{constructor(){fn_12(this,"fontId",0),fn_12(this,"explicitSize",0)}setFont(t){this.fontId=t&255,this.explicitSize=0}setFontSize(t){this.explicitSize=Ae(t,0,64)}currentFontId(){return this.fontId}scale(){if(this.explicitSize>0)return Ae(Math.floor((this.explicitSize+7)/8),1,8);switch(this.fontId){case 0:case 7:return 1;case 1:case 2:case 3:return 2;case 4:case 5:case 6:return 3;default:return Ae(Math.floor((Ae(this.fontId,8,32)+7)/8),1,4)}}measure(t){let i=this.scale();return t.length===0?[0,8*i]:[t.length*6*i,8*i]}charWidth(t){return 6*this.scale()}height(){return 8*this.scale()}scaleFor(t){return t<=0?this.scale():Ae(Math.floor((t+7)/8),1,8)}baseline(t){return 7*this.scaleFor(t)}inkWidth(t){return 5*this.scaleFor(t)}cellHeight(t){return 8*this.scaleFor(t)}advance(t){return 6*this.scaleFor(t)}rasterize(t,i=Number.MAX_SAFE_INTEGER){let n=this.scale(),s=Math.max(t.length*6*n,1),r=Math.min(s,Math.max(i,1)),h=8*n,u=new Int32Array(r*h),o=0;for(let f=0;f<t.length&&!(o>=r);f++){let a=Ci.glyph(t.charCodeAt(f));for(let c=0;c<7;c++){let y=a[c];for(let d=0;d<5;d++)if((y&1<<4-d)!==0)for(let _=0;_<n;_++)for(let b=0;b<n;b++){let p=o+d*n+b,w=c*n+_;p>=0&&p<r&&w>=0&&w<h&&(u[w*r+p]=255)}}o+=6*n}return{width:r,height:h,baseline:7*n,alpha:u}}static glyph(t){var i;let n=String.fromCharCode(t).toUpperCase();return CYRILLIC_GLYPHS[n]?CYRILLIC_GLYPHS[n]:t<32||t===127?Nt[" "]:(i=Nt[n])!=null?i:Pi}};

function lt(e){return e<0?0:e>255?255:e|0}
function Y(e,t,i){let n=lt(e),s=lt(t),r=lt(i),h=(n*31+127)/255|0,u=(s*63+127)/255|0,o=(r*31+127)/255|0;return(h<<11|u<<5|o)&65535}
function De(e){let t=e&65535,i=t>>>11&31,n=t>>>5&63,s=t&31;return[i<<3|i>>>2,n<<2|n>>>4,s<<3|s>>>2]}
function ie(e){return((e<0?0:e>65535?65535:e)*255+32767)/65535|0}
function rt(e,t,i){let n=i<0?0:i>255?255:i|0;if(n<=0)return e&65535;if(n>=255)return t&65535;let s=255-n,[r,h,u]=De(t),[o,f,a]=De(e);return Y((r*n+o*s+127)/255|0,(h*n+f*s+127)/255|0,(u*n+a*s+127)/255|0)}

/* ---------------- Pure-JS Baseline JPEG Decoder ---------------- */
var JPEG_ZZ=new Uint8Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]);
var JPEG_COS=(function(){let m=new Float64Array(64);for(let u=0;u<8;u++)for(let x=0;x<8;x++)m[u*8+x]=Math.cos(((2*x+1)*u*Math.PI)/16)*(u===0?1/Math.SQRT2:1)*0.5;return m})();

function idct8x8(src,dst){
  let tmp=new Float64Array(64);
  for(let y=0;y<8;y++){
    let row=y*8;
    if(src[row+1]===0&&src[row+2]===0&&src[row+3]===0&&src[row+4]===0&&src[row+5]===0&&src[row+6]===0&&src[row+7]===0){
      let dc=src[row]*JPEG_COS[0];
      for(let x=0;x<8;x++)tmp[row+x]=dc;
      continue;
    }
    for(let x=0;x<8;x++){
      let s=0;
      for(let u=0;u<8;u++)s+=src[row+u]*JPEG_COS[u*8+x];
      tmp[row+x]=s;
    }
  }
  for(let x=0;x<8;x++){
    for(let y=0;y<8;y++){
      let s=0;
      for(let v=0;v<8;v++)s+=tmp[v*8+x]*JPEG_COS[v*8+y];
      let val=Math.round(s)+128;
      dst[y*8+x]=val<0?0:val>255?255:val;
    }
  }
}

function decodeJpeg(e){
  if(!e||e.length<4||e[0]!==255||e[1]!==216)return null;
  try{
    let pos=2,len=e.length,qt=[],htDc=[],htAc=[],restartInterval=0,sof=null;
    while(pos<len){
      while(pos<len&&e[pos]!==255)pos++;
      if(pos>=len)break;
      while(pos<len&&e[pos]===255)pos++;
      if(pos>=len)break;
      let marker=e[pos++];
      if(marker===217)break;
      if(marker===216||marker===0||marker===1||(marker>=208&&marker<=215))continue;
      if(pos+2>len)return null;
      let segLen=(e[pos]<<8)|e[pos+1],segEnd=pos+segLen;
      if(segLen<2||segEnd>len)return null;
      let p=pos+2;
      if(marker===219){
        while(p<segEnd){
          let info=e[p++],pq=info>>4,tq=info&15;
          if(tq>3)return null;
          let tab=new Int32Array(64);
          if(pq===0){if(p+64>segEnd)return null;for(let i=0;i<64;i++)tab[i]=e[p++]}
          else{if(p+128>segEnd)return null;for(let i=0;i<64;i++){tab[i]=(e[p]<<8)|e[p+1];p+=2}}
          qt[tq]=tab;
        }
      }else if(marker===196){
        while(p<segEnd){
          let info=e[p++],tc=info>>4,th=info&15;
          if(th>3||p+16>segEnd)return null;
          let counts=new Uint8Array(17),total=0;
          for(let l=1;l<=16;l++){counts[l]=e[p++];total+=counts[l]}
          if(p+total>segEnd)return null;
          let vals=e.slice(p,p+total);p+=total;
          let minc=new Int32Array(17),maxc=new Int32Array(17),valp=new Int32Array(17);
          let code=0,idx=0;
          for(let l=1;l<=16;l++){
            if(counts[l]===0)maxc[l]=-1;
            else{valp[l]=idx;minc[l]=code;idx+=counts[l];maxc[l]=code+counts[l]-1;code+=counts[l]}
            code<<=1;
          }
          let tbl={minc,maxc,valp,vals};
          if(tc===0)htDc[th]=tbl;else htAc[th]=tbl;
        }
      }else if(marker===221){
        if(segLen>=4)restartInterval=(e[p]<<8)|e[p+1];
      }else if(marker===192||marker===193){
        if(p+6>segEnd)return null;
        let prec=e[p++],h=(e[p]<<8)|e[p+1],w=(e[p+2]<<8)|e[p+3],nc=e[p+4];p+=5;
        if(prec!==8||w<=0||h<=0||w>4096||h>4096||w*h>4194304)return null;
        if((nc!==1&&nc!==3&&nc!==4)||p+nc*3>segEnd)return null;
        let comps=[],maxH=1,maxV=1;
        for(let c=0;c<nc;c++){
          let id=e[p++],hv=e[p++],tq=e[p++],ch=hv>>4,cv=hv&15;
          if(ch<1||ch>4||cv<1||cv>4)return null;
          if(ch>maxH)maxH=ch;if(cv>maxV)maxV=cv;
          comps.push({id,h:ch,v:cv,tq,dcIdx:0,acIdx:0});
        }
        sof={w,h,nc,comps,maxH,maxV};
      }else if(marker===194){
        return null;
      }else if(marker===218){
        if(!sof)return null;
        let ns=e[p++];if(p+ns*2+3>segEnd)return null;
        let scanComps=[];
        for(let s=0;s<ns;s++){
          let cid=e[p++],tdta=e[p++],comp=sof.comps.find(c=>c.id===cid);
          if(!comp)return null;
          comp.dcIdx=tdta>>4;comp.acIdx=tdta&15;
          scanComps.push(comp);
        }
        pos=segEnd;
        let bitBuf=0,bitCnt=0,eoi=!1,rstSeen=0;
        let nextByte=()=>{
          if(pos>=len||eoi)return-1;
          let b=e[pos++];
          if(b===255){
            while(pos<len&&e[pos]===255)pos++;
            if(pos>=len)return-1;
            let m=e[pos++];
            if(m===0)return 255;
            if(m>=208&&m<=215){rstSeen=m;return-1}
            if(m===217){eoi=!0;return-1}
            return-1;
          }
          return b;
        };
        let readBit=()=>{
          if(bitCnt===0){let b=nextByte();if(b<0)return-1;bitBuf=b;bitCnt=8}
          return(bitBuf>>--bitCnt)&1;
        };
        let readBits=n=>{
          let v=0;
          for(let i=0;i<n;i++){let b=readBit();if(b<0)return-1;v=(v<<1)|b}
          return v;
        };
        let huffDec=tbl=>{
          if(!tbl)return-1;
          let code=0;
          for(let l=1;l<=16;l++){
            let b=readBit();if(b<0)return-1;
            code=(code<<1)|b;
            if(tbl.maxc[l]>=0&&code<=tbl.maxc[l])return tbl.vals[tbl.valp[l]+(code-tbl.minc[l])];
          }
          return-1;
        };
        let extend=(v,t)=>t===0?0:(v<(1<<(t-1))?v+(-1<<t)+1:v);
        let mcuW=sof.maxH*8,mcuH=sof.maxV*8;
        let mcuCols=Math.ceil(sof.w/mcuW),mcuRows=Math.ceil(sof.h/mcuH);
        let dcPred=new Int32Array(sof.nc),pixels=new Uint16Array(sof.w*sof.h);
        let blkCoeffs=new Float64Array(64),mcuIdx=0;
        let cBlocks=sof.comps.map(c=>{let arr=[];for(let i=0;i<c.h*c.v;i++)arr.push(new Uint8Array(64));return arr});
        for(let my=0;my<mcuRows;my++){
          for(let mx=0;mx<mcuCols;mx++){
            if(restartInterval>0&&mcuIdx>0&&mcuIdx%restartInterval===0){
              bitCnt=0;bitBuf=0;dcPred.fill(0);
              if(!rstSeen&&pos+1<len&&e[pos]===255&&e[pos+1]>=208&&e[pos+1]<=215)pos+=2;
              rstSeen=0;
            }
            mcuIdx++;
            for(let ci=0;ci<sof.comps.length;ci++){
              let comp=sof.comps[ci],qtab=qt[comp.tq],dcT=htDc[comp.dcIdx],acT=htAc[comp.acIdx];
              if(!qtab||!dcT||!acT)return null;
              let bIdx=0;
              for(let bv=0;bv<comp.v;bv++){
                for(let bh=0;bh<comp.h;bh++){
                  blkCoeffs.fill(0);
                  let s=huffDec(dcT);if(s<0)break;
                  let diff=0;
                  if(s>0){let v=readBits(s);if(v<0)break;diff=extend(v,s)}
                  dcPred[ci]+=diff;
                  blkCoeffs[0]=dcPred[ci]*qtab[0];
                  let k=1;
                  while(k<64){
                    let rs=huffDec(acT);if(rs<0)break;
                    let r=rs>>4,sz=rs&15;
                    if(sz===0){if(r===15){k+=16;continue}break}
                    k+=r;if(k>=64)break;
                    let v=readBits(sz);if(v<0)break;
                    blkCoeffs[JPEG_ZZ[k]]=extend(v,sz)*qtab[k];
                    k++;
                  }
                  idct8x8(blkCoeffs,cBlocks[ci][bIdx++]);
                }
              }
            }
            let baseX=mx*mcuW,baseY=my*mcuH;
            let limY=Math.min(mcuH,sof.h-baseY),limX=Math.min(mcuW,sof.w-baseX);
            for(let ly=0;ly<limY;ly++){
              let py=(baseY+ly)*sof.w;
              for(let lx=0;lx<limX;lx++){
                if(sof.nc===1){
                  let c0=sof.comps[0];
                  let cx=Math.floor(lx*c0.h/sof.maxH),cy=Math.floor(ly*c0.v/sof.maxV);
                  let yv=cBlocks[0][(cy>>3)*c0.h+(cx>>3)][(cy&7)*8+(cx&7)];
                  pixels[py+baseX+lx]=Y(yv,yv,yv);
                }else{
                  let c0=sof.comps[0],c1=sof.comps[1],c2=sof.comps[2];
                  let x0=Math.floor(lx*c0.h/sof.maxH),y0=Math.floor(ly*c0.v/sof.maxV);
                  let x1=Math.floor(lx*c1.h/sof.maxH),y1=Math.floor(ly*c1.v/sof.maxV);
                  let x2=Math.floor(lx*c2.h/sof.maxH),y2=Math.floor(ly*c2.v/sof.maxV);
                  let yv=cBlocks[0][(y0>>3)*c0.h+(x0>>3)][(y0&7)*8+(x0&7)];
                  let cb=cBlocks[1][(y1>>3)*c1.h+(x1>>3)][(y1&7)*8+(x1&7)]-128;
                  let cr=cBlocks[2][(y2>>3)*c2.h+(x2>>3)][(y2&7)*8+(x2&7)]-128;
                  pixels[py+baseX+lx]=Y(yv+1.402*cr,yv-0.344136*cb-0.714136*cr,yv+1.772*cb);
                }
              }
            }
          }
        }
        return{width:sof.w,height:sof.h,pixels,alpha:null,transparentColor565:-1};
      }
      pos=segEnd;
    }
    return null;
  }catch(err){return null}
}

function Fi(e){var t,i,n;return(n=(i=(t=Gi(e))!=null?t:Zi(e))!=null?i:Vi(e))!=null?n:decodeJpeg(e)}

var Ii=[{x0:0,y0:0,dx:1,dy:1}],Di=[{x0:0,y0:0,dx:8,dy:8},{x0:4,y0:0,dx:8,dy:8},{x0:0,y0:4,dx:4,dy:8},{x0:2,y0:0,dx:4,dy:4},{x0:0,y0:2,dx:2,dy:4},{x0:1,y0:0,dx:2,dy:2},{x0:0,y0:1,dx:1,dy:2}];
function $e(e,t,i){return e<=t?0:Math.floor((e-t+i-1)/i)}
function $i(e,t,i){let n=e+t-i,s=Math.abs(n-e),r=Math.abs(n-t),h=Math.abs(n-i);return s<=r&&s<=h?e:r<=h?t:i}
function Pt(e,t,i,n){if(n===8)return e[t+i];if(n!==1&&n!==2&&n!==4)throw new Error(`sample depth ${n}`);let s=8/n,r=e[t+Math.floor(i/s)],h=(s-1-i%s)*n;return r>>>h&(1<<n)-1}
function Ti(e,t){switch(t){case 1:return e===0?0:255;case 2:return e*85;case 4:return e*17;case 8:return e;case 16:return ie(e);default:throw new Error(`sample depth ${t}`)}}
function Hi(e,t,i,n,s,r,h){let u=(o,f)=>(f&255)<<16|o&65535;switch(s){case 3:{let o=Pt(e,t,i,n),f=r!==null&&o<r.length?r[o]:0,a=h!==null&&o<h.length?h[o]:255;return u(f,a)}case 0:{let o=n===16?V(e,t+i*2):Pt(e,t,i,n),f=Ti(o,n),a=h!==null&&h.length>=2?V(h,0):-1;return u(Y(f,f,f),o===a?0:255)}case 2:{let o,f,a,c,y,d;if(n===16){let b=t+i*6;o=V(e,b),f=V(e,b+2),a=V(e,b+4),c=ie(o),y=ie(f),d=ie(a)}else{let b=t+i*3;o=e[b],f=e[b+1],a=e[b+2],c=o,y=f,d=a}let _=h!==null&&h.length>=6&&o===V(h,0)&&f===V(h,2)&&a===V(h,4);return u(Y(c,y,d),_?0:255)}case 4:{if(n===16){let f=t+i*4;return u(Y(ie(V(e,f)),ie(V(e,f)),ie(V(e,f))),ie(V(e,f+2)))}let o=t+i*2;return u(Y(e[o],e[o],e[o]),e[o+1])}case 6:{if(n===16){let f=t+i*8;return u(Y(ie(V(e,f)),ie(V(e,f+2)),ie(V(e,f+4))),ie(V(e,f+6)))}let o=t+i*4;return u(Y(e[o],e[o+1],e[o+2]),e[o+3])}default:throw new Error(`PNG color type ${s}`)}}
function Wi(e,t,i,n,s){let r=new Uint8Array(i*n),h=t,u=-1;for(let o=0;o<i;o++){let f=e[h++],a=o*n;for(let c=0;c<n;c++){let y=e[h++],d=c>=s?r[a+c-s]:0,_=u>=0?r[u+c]:0,b=u>=0&&c>=s?r[u+c-s]:0,p;switch(f){case 0:p=y;break;case 1:p=y+d;break;case 2:p=y+_;break;case 3:p=y+(d+_>>>1);break;case 4:p=y+$i(d,_,b);break;default:throw new Error(`PNG filter ${f}`)}r[a+c]=p&255}u=a}return r}
function Ui(e){let t=[63519,2016,31,0,65535,65504,2047];for(let i of t)if(e[i]===0)return i;for(let i=0;i<=65535;i++)if(e[i]===0)return i;return 63519}
function Gi(e){try{return qi(e)}catch(t){return null}}
function qi(e){let t=[137,80,78,71,13,10,26,10];if(e.length<33)throw new Error("Not PNG");for(let C=0;C<8;C++)if(e[C]!==t[C])throw new Error("Not PNG");let i=8,n=null,s=null,r=null,h=[],u=0;e:for(;i+12<=e.length;){let C=ot(e,i);if(i+=4,C<0||i+4+C+4>e.length)throw new Error("Bad PNG chunk");let R=String.fromCharCode(e[i],e[i+1],e[i+2],e[i+3]);i+=4;let B=i;switch(R){case"IHDR":{if(C!==13)throw new Error("IHDR len");let P=ot(e,B),T=ot(e,B+4);if(e[B+10]!==0)throw new Error("Unsupported PNG compression");if(e[B+11]!==0)throw new Error("Unsupported PNG filter method");n={width:P,height:T,bitDepth:e[B+8],colorType:e[B+9],interlace:e[B+12]};break}case"PLTE":{if(C%3!==0)throw new Error("PLTE len");s=new Uint16Array(C/3);for(let P=0;P<s.length;P++)s[P]=Y(e[B+P*3],e[B+P*3+1],e[B+P*3+2]);break}case"tRNS":r=e.slice(B,B+C);break;case"IDAT":{if(u+C>33554432)throw new Error("PNG IDAT exceeds compressed-data safety limit");h.push(e.slice(B,B+C)),u+=C;break}case"IEND":break e}i+=C+4}let o=n;if(o===null)throw new Error("PNG missing IHDR");if(!(o.width>=1&&o.width<=4096&&o.height>=1&&o.height<=4096))throw new Error("PNG size");if(o.width*o.height>4194304)throw new Error("PNG pixel count exceeds safety limit");if(o.interlace!==0&&o.interlace!==1)throw new Error(`PNG interlace=${o.interlace}`);let f=o.colorType===0?1:o.colorType===2?3:o.colorType===3?1:o.colorType===4?2:o.colorType===6?4:-1;if(f<0)throw new Error(`PNG color type ${o.colorType}`);if(!(o.colorType===3?o.bitDepth===1||o.bitDepth===2||o.bitDepth===4||o.bitDepth===8:o.colorType===0?o.bitDepth===1||o.bitDepth===2||o.bitDepth===4||o.bitDepth===8||o.bitDepth===16:o.bitDepth===8||o.bitDepth===16))throw new Error(`PNG bit depth ${o.bitDepth} type=${o.colorType}`);if(o.colorType===3&&s===null)throw new Error("Indexed PNG missing PLTE");let a=o.interlace===0?Ii:Di,c=0;for(let C of a){let R=$e(o.width,C.x0,C.dx),B=$e(o.height,C.y0,C.dy);if(R<=0||B<=0)continue;let P=Math.floor((R*f*o.bitDepth+7)/8);if(c+=B*(P+1),c>67108864)throw new Error("PNG inflated scanlines exceed safety limit")}let y=new Uint8Array(u),d=0;for(let C of h)y.set(C,d),d+=C.length;let _=kt(y,0,c);if(_===null||_.bytes.length!==c)throw new Error(`PNG inflated size != expected ${c}`);let b=_.bytes,p=new Uint16Array(o.width*o.height),w={plane:null},M=(C,R,B,P)=>{let T=R*o.width+C;p[T]=B&65535,P!==255&&(w.plane===null&&(w.plane=new Uint8Array(p.length).fill(255)),w.plane[T]=P<0?0:P>255?255:P)},A=0;for(let C of a){let R=$e(o.width,C.x0,C.dx),B=$e(o.height,C.y0,C.dy);if(R<=0||B<=0)continue;let P=Math.floor((R*f*o.bitDepth+7)/8),T=Math.max(1,Math.floor((f*o.bitDepth+7)/8)),N=B*(P+1);if(A+N>b.length)throw new Error("PNG data short pass");let le=Wi(b,A,B,P,T);A+=N;for(let K=0;K<B;K++){let j=C.y0+K*C.dy,re=K*P;for(let J=0;J<R;J++){let wt=C.x0+J*C.dx,Be=Hi(le,re,J,o.bitDepth,o.colorType,s,r);M(wt,j,Be&65535,Be>>>16&255)}}}let E=-1,z=w.plane;if(z!==null&&z.includes(0)){let C=new Uint8Array(65536);for(let R=0;R<p.length;R++)z[R]!==0&&(C[p[R]]=1);E=Ui(C);for(let R=0;R<p.length;R++)z[R]===0&&(p[R]=E)}return{width:o.width,height:o.height,pixels:p,alpha:z,transparentColor565:E}}

/* Multi-frame GIF decoder */
function Zi(e){
  if(e.length<13)return null;
  let t=String.fromCharCode(e[0],e[1],e[2],e[3],e[4],e[5]);
  if(t!=="GIF87a"&&t!=="GIF89a")return null;
  let i=6,n=se(e,i);i+=2;let s=se(e,i);if(i+=2,n<=0||s<=0||n>4096||s>4096||n*s>4194304)return null;
  let r=e[i++],h=(r&128)!==0,u=1<<(r&7)+1;i+=2;
  let o=h?Ot(e,i,u):null;if(h&&o===null)return null;h&&(i+=u*3);
  let f=-1,disposal=0,frames=[],canvasPx=new Uint16Array(n*s),canvasAlpha=new Uint8Array(n*s);
  for(;i<e.length;){
    let a=e[i++];if(a===59)break;
    if(a===33){
      if(i>=e.length)break;
      if(e[i++]===249){
        if(i>=e.length)break;
        let N=e[i++];
        if(N<4||i+N>e.length)break;
        disposal=(e[i]>>2)&7;
        f=(e[i]&1)!==0?e[i+3]:-1;
        i+=N;
        if(i>=e.length||e[i++]!==0)break;
      }else{
        let N=Xi(e,i);if(N===null)break;i=N;
      }
      continue;
    }
    if(a===0)continue;
    if(a!==44||i+9>e.length)break;
    let c=se(e,i);i+=2;let y=se(e,i);i+=2;let d=se(e,i);i+=2;let _=se(e,i);i+=2;let b=e[i++];
    if(d<=0||_<=0||c<0||y<0||c+d>n||y+_>s)break;
    let p=(b&128)!==0,w=(b&64)!==0,M=1<<(b&7)+1,A=p?Ot(e,i,M):o;
    if(A===null)break;p&&(i+=M*3);if(i>=e.length)break;
    let E=e[i++];if(E<2||E>8)break;
    let z=ji(e,i);if(z===null)break;
    let C=Ki(z.bytes,E,d*_);if(C===null)break;
    i=z.nextOffset;
    let snapPx=disposal===3?canvasPx.slice():null,snapAl=disposal===3?canvasAlpha.slice():null;
    let P=0,T=N=>{
      if(N<0||N>=_)return;
      let le=(y+N)*n+c;
      for(let K=0;K<d;K++){
        if(P>=C.length)return;
        let j=C[P++],J=le+K;
        if(f>=0&&j===f)continue;
        let re=j<A.length?A[j]:0;
        canvasPx[J]=Te(re);canvasAlpha[J]=255;
      }
    };
    if(w){for(let N=0;N<_;N+=8)T(N);for(let N=4;N<_;N+=8)T(N);for(let N=2;N<_;N+=4)T(N);for(let N=1;N<_;N+=2)T(N)}
    else for(let N=0;N<_;N++)T(N);
    let fAlpha=canvasAlpha.includes(0)?canvasAlpha.slice():null;
    frames.push({pixels:canvasPx.slice(),alpha:fAlpha});
    if(disposal===2){
      for(let N=0;N<_;N++){let le=(y+N)*n+c;for(let K=0;K<d;K++){canvasPx[le+K]=0;canvasAlpha[le+K]=0}}
    }else if(disposal===3&&snapPx!==null){
      canvasPx.set(snapPx);canvasAlpha.set(snapAl);
    }
    f=-1;disposal=0;
    if(frames.length>=64)break;
  }
  if(frames.length===0)return null;
  return{width:n,height:s,pixels:frames[0].pixels,alpha:frames[0].alpha,transparentColor565:-1,frames:frames};
}

function Ki(e,t,i){let n=1<<t,s=n+1,r=new Int32Array(4096),h=new Uint8Array(4096),u=new Uint8Array(4097);for(let p=0;p<n;p++)r[p]=-1,h[p]=p;let o=t+1,f=s+1,a=0,c=-1,y=0,d=new Uint8Array(i),_=0,b=p=>{if(a+p>e.length*8)return-1;let w=0;for(let M=0;M<p;M++){let A=e[a+M>>>3];w|=(A>>>(a+M&7)&1)<<M}return a+=p,w};for(;_<i;){let p=b(o);if(p<0)break;if(p===n){o=t+1,f=s+1,c=-1;continue}if(p===s)break;if(c<0){if(p>=n)return null;d[_++]=h[p],y=h[p],c=p;continue}let w=p,M=p,A=0;if(M>=f){if(M!==f)return null;u[A++]=y,M=c}let E=0;for(;M>=n;){if(M>=4096||E++>4096)return null;u[A++]=h[M],M=r[M]}if(M<0||M>=n)return null;for(y=h[M],u[A++]=y;A>0&&_<i;)d[_++]=u[--A];f<4096&&(r[f]=c,h[f]=y,f++,f===1<<o&&o<12&&o++),c=w}return _===i?d:null}
function Ot(e,t,i){if(t<0||i<=0||t+i*3>e.length)return null;let n=new Int32Array(i),s=t;for(let r=0;r<i;r++){let h=e[s++],u=e[s++],o=e[s++];n[r]=h<<16|u<<8|o}return n}
function ji(e,t){let i=t,n=0,s=[];for(;;){if(i>=e.length)return null;let u=e[i++];if(u===0)break;if(i+u>e.length||n>33554432-u)return null;s.push([i,u]),n+=u,i+=u}let r=new Uint8Array(n),h=0;for(let[u,o]of s)r.set(e.subarray(u,u+o),h),h+=o;return{bytes:r,nextOffset:i}}
function Xi(e,t){let i=t;for(;;){if(i>=e.length)return null;let n=e[i++];if(n===0)return i;if(i+n>e.length)return null;i+=n}}
function Vi(e){try{return Yi(e)}catch(t){return null}}
function Yi(e){if(e.length<26||e[0]!==66||e[1]!==77)return null;let t=ut(e,14),i,n,s,r,h,u=ut(e,10);if(t===12)i=se(e,18),n=se(e,20),s=se(e,22),r=se(e,24),h=0;else if(t>=40)i=ht(e,18),n=ht(e,22),s=se(e,26),r=se(e,28),h=ut(e,30);else return null;if(s!==1||h!==0&&!(r===8&&h===1)||i<=0||i>4096)return null;let o=Math.abs(n);if(o<=0||o>4096||i*o>4194304||r!==1&&r!==4&&r!==8&&r!==24&&r!==32)return null;let f=r===1?2:r===4?16:r===8?256:0,a=14+t,c=Math.floor((i*r+31)/32)*4,y=n>0,d=new Uint16Array(i*o);if(f>0){let _=t===12?3:4;if(e.length<a+f*_)return null;let b=new Int32Array(f);for(let p=0;p<f;p++){let w=a+p*_;b[p]=e[w+2]<<16|e[w+1]<<8|e[w]}if(u<0||u+c*o>e.length)return null;for(let p=0;p<o;p++){let w=y?o-1-p:p,M=u+w*c,A=p*i;for(let E=0;E<i;E++){let z;if(r===8)z=e[M+E];else if(r===4){let C=e[M+Math.floor(E/2)];z=(E&1)===0?C>>>4:C&15}else z=e[M+Math.floor(E/8)]>>>7-(E&7)&1;d[A+E]=Te(z<f?b[z]:0)}}}else{let _=r/8;if(u<0||u+c*o>e.length)return null;for(let b=0;b<o;b++){let p=y?o-1-b:b,w=u+p*c,M=b*i;for(let A=0;A<i;A++){let E=w+A*_;d[M+A]=Te(e[E+2]<<16|e[E+1]<<8|e[E])}}}return{width:i,height:o,pixels:d,alpha:null,transparentColor565:-1}}
function Te(e){return Y(e>>>16&255,e>>>8&255,e&255)}
function se(e,t){return e[t]|e[t+1]<<8}
function ht(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24|0}
function ut(e,t){return ht(e,t)>>>0}
function V(e,t){return e[t]<<8|e[t+1]}
function ot(e,t){return e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3]|0}

var He=1610612736,We=8*1024*1024,U=-1,Ft=0,Qi=48,It=32;
var Ji=class{
  constructor(e,t,i){
    fn_12(this,"fb565"),fn_12(this,"layers",new Map),fn_12(this,"surfacesByAddr",new Map),fn_12(this,"surfacesByHandle",new Map),fn_12(this,"active",U),fn_12(this,"pendingBlt",null),fn_12(this,"nextHandle",1),fn_12(this,"arenaTop",He),fn_12(this,"freeArenaBlocks",[]),fn_12(this,"decodedImageCache",new Map),fn_12(this,"dirty",!1),fn_12(this,"flushCount",0),fn_12(this,"currentColor",65535),fn_12(this,"text",new Oi),fn_12(this,"screenLayerHandle",U);
    this.mem=e,this.sw=t,this.sh=i,this.fb565=new Uint16Array(t*i),e.map(He,We,!0,!0,!1);
  }
  get screenWidth(){return this.sw}
  get screenHeight(){return this.sh}
  get activeLayerHandle(){return this.active}
  allocBytes(e){let t=e+3&-4;if(t<=0)throw new Error("graphics arena exhausted");let i=-1,n=Number.MAX_SAFE_INTEGER;for(let h=0;h<this.freeArenaBlocks.length;h++){let u=this.freeArenaBlocks[h];u.bytes>=t&&u.bytes<n&&(i=h,n=u.bytes)}if(i>=0)return this.freeArenaBlocks.splice(i,1)[0].addr;let s=this.arenaTop,r=s+t;if(r-He>We)throw new Error("graphics arena exhausted");return this.arenaTop=r,s}
  releaseBytes(e,t){t<=0||e<He||this.freeArenaBlocks.push({addr:e,bytes:t})}
  createLayer(e,t,i,n,s=-1,r=-1){if(i<=0||n<=0||i>4096||n>4096||i*n*2>We)return U;let h=i*n*2+3&-4,u=r<0,o=u?this.allocBytes(h):r,f=this.nextHandle++,a={handle:f,x:e,y:t,w:i,h:n,buf:o,transparentColor:s,clip:{x:0,y:0,w:i,h:n},bytes:u?h:0,opacity:100,alphaBlending:!1};return this.layers.set(f,a),this.surfacesByAddr.set(o,a),this.active===U&&(this.active=f),f}
  createCanvas(e,t,i=-1){if(e<=0||t<=0||(e*t+16)*2>We)return U;let n=It+e*t*2+3&-4,s=this.allocBytes(n),r={buf:s+It,w:e,h:t,transparentColor:i,clip:null,bytes:n,header:s,alpha:null,frames:null,frameCount:1};return this.surfacesByHandle.set(s,r),this.surfacesByAddr.set(s,r),this.surfacesByAddr.set(r.buf,r),s}
  releaseCanvas(e){var t,i,n,s,r;let h=(t=this.surfacesByHandle.get(e))!=null?t:this.surfacesByAddr.get(e);return h?(this.surfacesByHandle.delete((i=h.header)!=null?i:h.buf),this.surfacesByAddr.delete((n=h.header)!=null?n:h.buf),this.surfacesByAddr.delete(h.buf),this.releaseBytes((s=h.header)!=null?s:h.buf,(r=h.bytes)!=null?r:0),0):-1}
  deleteLayer(e){let t=this.layers.get(e);return t?(this.layers.delete(e),this.surfacesByAddr.delete(t.buf),this.releaseBytes(t.buf,t.bytes),this.screenLayerHandle===e&&(this.screenLayerHandle=U),this.active===e&&(this.active=this.layers.size>0?this.layers.keys().next().value:U),0):-1}
  resizeLayer(e,t,i){let n=this.layers.get(this.resolveLayerHandle(e));if(!n||t<=0||i<=0||t>4096||i>4096)return-1;let s=t*i*2+3&-4;if(n.bytes>0&&s>n.bytes){let r=this.allocBytes(s);this.surfacesByAddr.delete(n.buf);this.releaseBytes(n.buf,n.bytes);n.buf=r;n.bytes=s;this.surfacesByAddr.set(r,n)}n.w=t;n.h=i;n.clip={x:0,y:0,w:t,h:i};return 0}
  layer(e){return this.layers.get(e)}
  layerBuf(e){return this.layers.get(e)}
  getLayerBuffer(e){let t=this.layers.get(e);if(t)return t.buf;if(e===Ft){let i=this.drawTarget(),n=this.layers.get(i);if(n)return n.buf}return 0}
  activeLayer(e){return e!==U&&!this.layers.has(e)?U:(this.active=e,0)}
  drawTarget(){return this.layers.has(this.active)?this.active:this.screenLayerHandle}
  ensureScreenLayer(){if(this.screenLayerHandle!==U)return this.screenLayerHandle;let e=this.active;if(this.layers.has(e))return this.screenLayerHandle=e,this.screenLayerHandle;let t=this.createLayer(0,0,this.sw,this.sh,-1);return t!==U&&(this.screenLayerHandle=t,e===U&&(this.active=U)),t}
  screenBufferAddress(){let e=this.layers.get(this.screenLayerHandle);return e?e.buf:0}
  resolveLayerHandle(e){return e===0||e===-1||e===U?this.drawTarget():e}
  canvasBuffer(e){var t,i;let n=(t=this.surfacesByHandle.get(e))!=null?t:this.surfacesByAddr.get(e);return n?(i=n.header)!=null?i:n.buf:0}
  loadImage(e){let t=this.decodeCached(e);if(t===null)return 0;let i=this.createCanvas(t.width,t.height);if(i===U)return 0;let n=this.surfacesByHandle.get(i);return n?(this.uploadRgb565(n.buf,t.pixels),t.transparentColor565>=0&&(n.transparentColor=t.transparentColor565),n.alpha=t.alpha!==null?t.alpha.slice():null,t.frames&&t.frames.length>1&&(n.frames=t.frames,n.frameCount=t.frames.length),i):0}
  loadImageResized(e,t,i){let n=this.decodeCached(e);if(n===null||t<=0||i<=0)return 0;let s=this.createCanvas(t,i);if(s===U)return 0;let r=this.surfacesByHandle.get(s);if(!r)return 0;let h=new Uint16Array(t*i),u=n.alpha!==null?new Uint8Array(t*i):null;for(let o=0;o<i;o++){let f=Math.floor(o*n.height/i)*n.width;for(let a=0;a<t;a++){let c=f+Math.floor(a*n.width/t);h[o*t+a]=n.pixels[c];if(u!==null)u[o*t+a]=n.alpha[c]}}this.uploadRgb565(r.buf,h);if(n.transparentColor565>=0)r.transparentColor=n.transparentColor565;r.alpha=u;return s}
  getImageBuffer(e){let t=this.surfacesByHandle.get(e);if(t)return t.buf;let i=this.layers.get(e);return i?i.buf:0}
  releaseImage(e){return this.releaseCanvas(e)}
  imageWidth(e){var t;let i=(t=this.surfacesByHandle.get(e))!=null?t:this.surfacesByAddr.get(e);if(i)return i.w;let n=this.layers.get(e);return n?n.w:0}
  imageHeight(e){var t;let i=(t=this.surfacesByHandle.get(e))!=null?t:this.surfacesByAddr.get(e);if(i)return i.h;let n=this.layers.get(e);return n?n.h:0}
  setCanvasTransparentColor(e,t){var i;let n=(i=this.surfacesByHandle.get(e))!=null?i:this.surfacesByAddr.get(e);return n?(n.transparentColor=t<0?-1:t&65535,n.alpha=null,0):-1}
  canvasFrameCount(e){let t=this.surfacesByAddr.get(e)||this.surfacesByHandle.get(e);return t!==void 0&&t.clip===null?(t.frameCount||1):0}
  drawImageFromMemory(e,t,i,n,s=0){if(!n||n.length===0)return-1;let r=this.loadImage(n);if(r===0)return-1;try{let h=this.surfacesByHandle.get(r);return h?this.blt(e,t,i,h.buf,0,0,h.w,h.h,s):-1}finally{this.releaseImage(r)}}
  drawResizedImageFromMemory(e,t,i,n,s,r,h=0){if(!r||r.length===0||n<=0||s<=0)return-1;let u=this.decodeCached(r);if(u===null)return-1;let o=this.surface(e);if(!o)return-1;let f=u.frames&&u.frames.length>0?u.frames[((h%u.frames.length)+u.frames.length)%u.frames.length]:{pixels:u.pixels,alpha:u.alpha};let a=o.clip?o.clip:{x:0,y:0,w:o.w,h:o.h},c=Math.max(0,a.x,t),y=Math.max(0,a.y,i),d=Math.min(o.w,a.x+a.w,t+n),_=Math.min(o.h,a.y+a.h,i+s);for(let b=y;b<_;b++){let p=Math.floor((b-i)*u.height/s)*u.width;for(let w=c;w<d;w++){let M=p+Math.floor((w-t)*u.width/n),A=f.pixels[M],E=f.alpha!==null?f.alpha[M]:255;if(f.alpha!==null){if(E===0)continue}else if(u.transparentColor565>=0&&A===u.transparentColor565)continue;let z=o.buf+(b*o.w+w)*2;this.mem.write16(z,E>=255?A:rt(this.mem.read16(z),A,E),!0)}}return 0}
  decodeCached(e){if(e.length===0)return null;let t=gi(e),i=this.decodedImageCache.get(t);if(i!==void 0)return this.decodedImageCache.delete(t),this.decodedImageCache.set(t,i),i;let n=Fi(e);if(n===null)return null;if(this.decodedImageCache.set(t,n),this.decodedImageCache.size>Qi){let s=this.decodedImageCache.keys().next();s.done||this.decodedImageCache.delete(s.value)}return n}
  uploadRgb565(e,t){if(t.length===0)return;let i=t.length*2,n=this.mem.find(e,i);if(n!==null){let r=new DataView(n.data.buffer,n.data.byteOffset+(e-n.start|0),i);for(let h=0;h<t.length;h++)r.setUint16(h*2,t[h],!0);return}let s=e;for(let r=0;r<t.length;r++)this.mem.write16(s,t[r],!0),s+=2}
  surface(e){var t,i,n;return e===0||e===-1||e===U?(t=this.layers.get(this.drawTarget()))!=null?t:null:this.surfacesByAddr.get(e)||((n=(i=this.surfacesByHandle.get(e))!=null?i:this.layers.get(e))!=null?n:null)}
  setPixelOnSurface(e,t,i,n){let s=this.surface(e);if(s===null||t<0||i<0||t>=s.w||i>=s.h)return-1;let r=s.clip;return r!==null&&(t<r.x||i<r.y||t>=r.x+r.w||i>=r.y+r.h)||(this.mem.write16(s.buf+(i*s.w+t)*2,n&65535),this.dirty=!0),0}
  getPixelFromSurface(e,t,i){let n=this.surface(e);return n===null||t<0||i<0||t>=n.w||i>=n.h?0:this.mem.read16(n.buf+(i*n.w+t)*2)&65535}
  clearLayerBg(e){let t=this.layers.get(e);if(!t)return-1;let i=t.transparentColor>=0?t.transparentColor&65535:0,n=t.w*t.h,s=n*2,r=this.mem.find(t.buf,s);if(r!==null){let h=new DataView(r.data.buffer,r.data.byteOffset+(t.buf-r.start|0),s);for(let u=0;u<n;u++)h.setUint16(u*2,i,!0)}else{let h=t.buf;for(let u=0;u<n;u++)this.mem.write16(h,i),h+=2}return this.dirty=!0,0}
  blt(e,t,i,n,s,r,h,u,o=0,alphaOverride=255){
    var f,a;let c=this.surface(e),y=this.surface(n);if(!c||!y||h<=0||u<=0)return-1;
    let d=(f=c.clip)!=null?f:{x:0,y:0,w:c.w,h:c.h},_=Math.max(0,-r,-i,d.y-i),b=Math.min(u,y.h-r,c.h-i,d.y+d.h-i),p=Math.max(0,-s,-t,d.x-t),w=Math.min(h,y.w-s,c.w-t,d.x+d.w-t);
    if(_>=b||p>=w)return 0;
    let gAlpha=alphaOverride<0?0:alphaOverride>255?255:alphaOverride|0;
    if(y.frames&&y.frames.length>1&&o>0){
      let fr=y.frames[((o%y.frames.length)+y.frames.length)%y.frames.length];
      let M=y.transparentColor,A=fr.alpha!==null?fr.alpha:null;
      for(let B=_;B<b;B++){let P=(r+B)*y.w,T=(i+B)*c.w;for(let N=p;N<w;N++){let le=P+s+N,K=fr.pixels[le],j=A!==null?A[le]:255;if(A!==null){if(j===0)continue}else if(M>=0&&K===(M&65535))continue;let eff=(j*gAlpha/255)|0;if(eff<=0)continue;let re=c.buf+(T+t+N)*2;this.mem.write16(re,eff>=255?K:rt(this.mem.read16(re),K,eff),!0)}}
      return 0;
    }
    let M=y.transparentColor,A=(a=y.alpha)!=null?a:null,E=y.buf===c.buf,z=(w-p)*2;
    if(!E&&A===null&&M<0&&gAlpha>=255){let B=this.mem.find(y.buf,y.w*y.h*2),P=this.mem.find(c.buf,c.w*c.h*2);if(B!==null&&P!==null){let T=B.data,N=P.data,le=y.buf-B.start|0,K=c.buf-P.start|0;for(let j=_;j<b;j++){let re=le+((r+j)*y.w+s+p)*2;N.set(T.subarray(re,re+z),K+((i+j)*c.w+t+p)*2)}return 0}}
    let C=E&&i<r+(b-_)&&r<i+(b-_),R=[];for(let B=_;B<b;B++)R.push(B);C&&i>r&&R.reverse();
    for(let B of R){let P=(r+B)*y.w,T=(i+B)*c.w;for(let N=p;N<w;N++){let le=P+s+N,K=this.mem.read16(y.buf+le*2),j=A!==null?A[le]:255;if(A!==null){if(j===0)continue}else if(M>=0&&K===(M&65535))continue;let eff=(j*gAlpha/255)|0;if(eff<=0)continue;let re=c.buf+(T+t+N)*2;this.mem.write16(re,eff>=255?K:rt(this.mem.read16(re),K,eff),!0)}}
    return 0;
  }
  rotateSurface(e,t,i,n,s){
    let c=this.surface(e),y=this.surface(n);if(!c||!y)return-1;
    let deg=s===1?90:s===2?180:s===3?270:((s%360)+360)%360;
    if(deg===0)return this.blt(e,t,i,n,0,0,y.w,y.h,0);
    let sw=y.w,sh=y.h,dw=(deg===90||deg===270)?sh:sw,dh=(deg===90||deg===270)?sw:sh;
    let clip=c.clip?c.clip:{x:0,y:0,w:c.w,h:c.h},tc=y.transparentColor,al=y.alpha;
    for(let dy=0;dy<dh;dy++){
      let cy=i+dy;if(cy<0||cy>=c.h||cy<clip.y||cy>=clip.y+clip.h)continue;
      for(let dx=0;dx<dw;dx++){
        let cx=t+dx;if(cx<0||cx>=c.w||cx<clip.x||cx>=clip.x+clip.w)continue;
        let sx,sy;
        if(deg===90){sx=dy;sy=sh-1-dx}
        else if(deg===180){sx=sw-1-dx;sy=sh-1-dy}
        else{sx=sw-1-dy;sy=dx}
        let sIdx=sy*sw+sx,px=this.mem.read16(y.buf+sIdx*2),pa=al!==null?al[sIdx]:255;
        if(al!==null){if(pa===0)continue}else if(tc>=0&&px===(tc&65535))continue;
        let dAddr=c.buf+(cy*c.w+cx)*2;
        this.mem.write16(dAddr,pa>=255?px:rt(this.mem.read16(dAddr),px,pa),!0);
      }
    }
    return 0;
  }
  rotateLayer(e,t){
    let l=this.layers.get(this.resolveLayerHandle(e));if(!l)return-1;
    let deg=t===1?90:t===2?180:t===3?270:((t%360)+360)%360;
    if(deg===0)return 0;
    let sw=l.w,sh=l.h,dw=(deg===90||deg===270)?sh:sw,dh=(deg===90||deg===270)?sw:sh;
    let tmp=new Uint16Array(dw*dh);
    for(let sy=0;sy<sh;sy++)for(let sx=0;sx<sw;sx++){
      let px=this.mem.read16(l.buf+(sy*sw+sx)*2),dx,dy;
      if(deg===90){dx=sh-1-sy;dy=sx}else if(deg===180){dx=sw-1-sx;dy=sh-1-sy}else{dx=sy;dy=sw-1-sx}
      tmp[dy*dw+dx]=px;
    }
    l.w=dw;l.h=dh;l.clip={x:0,y:0,w:dw,h:dh};
    this.uploadRgb565(l.buf,tmp);return 0;
  }
  mirrorSurface(e,t,i,n,s){
    let c=this.surface(e),y=this.surface(n);if(!c||!y)return-1;
    let sw=y.w,sh=y.h,clip=c.clip?c.clip:{x:0,y:0,w:c.w,h:c.h},tc=y.transparentColor,al=y.alpha;
    let mx=(s===0||s===2),my=(s===1||s===2);
    for(let dy=0;dy<sh;dy++){
      let cy=i+dy;if(cy<0||cy>=c.h||cy<clip.y||cy>=clip.y+clip.h)continue;
      let sy=my?(sh-1-dy):dy;
      for(let dx=0;dx<sw;dx++){
        let cx=t+dx;if(cx<0||cx>=c.w||cx<clip.x||cx>=clip.x+clip.w)continue;
        let sx=mx?(sw-1-dx):dx,sIdx=sy*sw+sx,px=this.mem.read16(y.buf+sIdx*2),pa=al!==null?al[sIdx]:255;
        if(al!==null){if(pa===0)continue}else if(tc>=0&&px===(tc&65535))continue;
        let dAddr=c.buf+(cy*c.w+cx)*2;
        this.mem.write16(dAddr,pa>=255?px:rt(this.mem.read16(dAddr),px,pa),!0);
      }
    }
    return 0;
  }
  fillRect(e,t,i,n,s,r){var h;let u=this.surface(e);if(!u||n<=0||s<=0)return-1;let o=(h=u.clip)!=null?h:{x:0,y:0,w:u.w,h:u.h},f=Math.max(t,0,o.x),a=Math.max(i,0,o.y),c=Math.min(u.w,t+n,o.x+o.w),y=Math.min(u.h,i+s,o.y+o.h),d=r&65535;for(let _=a;_<y;_++){let b=u.buf+(_*u.w+f)*2;for(let p=f;p<c;p++)this.mem.write16(b+(p-f)*2,d,!0)}return 0}
  cleanSurface(e,t){let i=this.surface(e);if(!i)return-1;let n=i.w*i.h,s=n*2,r=t&65535,h=this.mem.find(i.buf,s);if(h!==null){let u=new DataView(h.data.buffer,h.data.byteOffset+(i.buf-h.start|0),s);for(let o=0;o<n;o++)u.setUint16(o*2,r,!0)}else{let u=i.buf;for(let o=0;o<n;o++)this.mem.write16(u,r,!0),u+=2}return this.dirty=!0,0}
  gradientPaintRect(e,t,i,n,s,r,h,u){var o;let f=this.surface(e);if(!f)return-1;let a=(o=f.clip)!=null?o:{x:0,y:0,w:f.w,h:f.h},c=Math.max(Math.min(t,n),0,a.x),y=Math.max(Math.min(i,s),0,a.y),d=Math.min(Math.max(t,n),f.w-1,a.x+a.w-1),_=Math.min(Math.max(i,s),f.h-1,a.y+a.h-1);if(c>d||y>_)return 0;let b=De(r&65535),p=De(h&65535),w=Math.max(d-c,1),M=Math.max(_-y,1);for(let A=y;A<=_;A++){let E=f.buf+(A*f.w+c)*2;for(let z=c;z<=d;z++){let C=z-c,R=A-y,B=(u&7)===0?C/w:(u&7)===1?R/M:(u&7)===2?(C+R)/(w+M):(u&7)===3?(w-C+R)/(w+M):Math.max(Math.abs(C-w/2),Math.abs(R-M/2))/Math.max(w,M)/2;B>=0?B>1&&(B=1):B=0,this.mem.write16(E+(z-c)*2,Y(b[0]+(p[0]-b[0])*B,b[1]+(p[1]-b[1])*B,b[2]+(p[2]-b[2])*B),!0)}}return this.dirty=!0,0}
  drawRoundRectBuffer(e,t,i,n,s,r,h=this.currentColor){var u;if(n<=0||s<=0)return 0;let o=this.surface(e);if(!o)return-1;let f=Math.min(Math.max(r,0),Math.min(n,s)>>1);if(f===0)return this.drawRectBuffer(e,t,i,n,s,h);let a=(u=o.clip)!=null?u:{x:0,y:0,w:o.w,h:o.h},c=h&65535,y=(b,p)=>{b<a.x||p<a.y||b>=a.x+a.w||p>=a.y+a.h||b<0||p<0||b>=o.w||p>=o.h||this.mem.write16(o.buf+(p*o.w+b)*2,c,!0)};for(let b=t+f;b<t+n-f;b++)y(b,i),y(b,i+s-1);for(let b=i+f;b<i+s-f;b++)y(t,b),y(t+n-1,b);let d=f*f,_=(f-1)*(f-1);for(let b=1;b<=f;b++)for(let p=1;p<=f;p++){let w=p*p+b*b;w>d||w<=_||(y(t+f-p,i+f-b),y(t+n-1-f+p,i+f-b),y(t+f-p,i+s-1-f+b),y(t+n-1-f+p,i+s-1-f+b))}return 0}
  fillRoundRectBuffer(e,t,i,n,s,r,h=this.currentColor){var u;if(n<=0||s<=0)return 0;let o=this.surface(e);if(!o)return-1;let f=Math.min(Math.max(r,0),Math.min(n,s)>>1);if(f===0)return this.fillRect(e,t,i,n,s,h);let a=(u=o.clip)!=null?u:{x:0,y:0,w:o.w,h:o.h},c=Math.min(t+n,a.x+a.w),y=Math.min(i+s,a.y+a.h),d=h&65535,_=f*f;for(let b=Math.max(i,a.y);b<y;b++)for(let p=Math.max(t,a.x);p<c;p++){if(p<0||b<0||p>=o.w||b>=o.h)continue;let w=p<t+f?t+f-p:p>=t+n-f?p-(t+n-1-f):0,M=b<i+f?i+f-b:b>=i+s-f?b-(i+s-1-f):0;w>0&&M>0&&w*w+M*M>_||this.mem.write16(o.buf+(b*o.w+p)*2,d,!0)}return 0}
  fillEllipseBuffer(e,t,i,n,s,r=this.currentColor){var h;if(n<=0||s<=0)return 0;let u=this.surface(e);if(!u)return-1;let o=(h=u.clip)!=null?h:{x:0,y:0,w:u.w,h:u.h},f=r&65535,a=n/2,c=s/2;for(let y=Math.max(i,o.y,0);y<=Math.min(i+s-1,o.y+o.h-1,u.h-1);y++){let d=y+.5-(i+c);for(let _=Math.max(t,o.x,0);_<=Math.min(t+n-1,o.x+o.w-1,u.w-1);_++){let b=_+.5-(t+a);b*b/(a*a)+d*d/(c*c)>1||this.mem.write16(u.buf+(y*u.w+_)*2,f,!0)}}return 0}
  drawEllipseBuffer(e,t,i,n,s,r=this.currentColor){if(n<=0||s<=0)return 0;let u=this.surface(e);if(!u)return-1;let rx=n/2,ry=s/2,cx=t+rx,cy=i+ry,steps=Math.max(16,Math.ceil(Math.PI*(rx+ry)*2)),col=r&65535,clip=u.clip?u.clip:{x:0,y:0,w:u.w,h:u.h};for(let k=0;k<steps;k++){let a=k*2*Math.PI/steps,px=Math.round(cx+rx*Math.cos(a)-0.5),py=Math.round(cy+ry*Math.sin(a)-0.5);px>=clip.x&&py>=clip.y&&px<clip.x+clip.w&&py<clip.y+clip.h&&px>=0&&py>=0&&px<u.w&&py<u.h&&this.mem.write16(u.buf+(py*u.w+px)*2,col,!0)}return 0}
  setClip(e,t,i,n){let s=this.layers.get(this.drawTarget());if(!s)return-1;if(i<=e||n<=t)return s.clip={x:0,y:0,w:s.w,h:s.h},0;let r=Math.min(Math.max(e,0),s.w-1),h=Math.min(Math.max(t,0),s.h-1);return s.clip={x:r,y:h,w:Math.min(Math.max(i-r+1,1),s.w-r),h:Math.min(Math.max(n-h+1,1),s.h-h)},0}
  resetClip(){let e=this.layers.get(this.drawTarget());return e?(e.clip={x:0,y:0,w:e.w,h:e.h},0):-1}
  setLayerClip(e,t,i,n,s){let r=this.layers.get(this.resolveLayerHandle(e));if(!r)return-1;if(n<=t||s<=i)return r.clip={x:0,y:0,w:r.w,h:r.h},0;let h=Math.min(Math.max(t,0),r.w-1),u=Math.min(Math.max(i,0),r.h-1);return r.clip={x:h,y:u,w:Math.min(Math.max(n-h+1,1),r.w-h),h:Math.min(Math.max(s-u+1,1),r.h-u)},0}
  resetLayerClip(e){let t=this.layers.get(this.resolveLayerHandle(e));return t?(t.clip={x:0,y:0,w:t.w,h:t.h},0):-1}
  setLayerTransColor(e,t){let i=this.layers.get(this.resolveLayerHandle(e));return i?(i.transparentColor=t,0):-1}
  setLayerOpacity(e,t){let i=this.layers.get(this.resolveLayerHandle(e));return i?(i.opacity=Math.min(Math.max(t,0),100),0):-1}
  setFont(e){return this.text.setFont(e),0}
  setFontSize(e){return e<0||e>64?-1:(this.text.setFontSize(e),0)}
  characterWidth(e){return this.text.charWidth(e&65535)}
  characterHeight(){return this.text.height()}
  highestCharHeight(){return this.text.height()}
  charBaseline(e){return this.text.baseline(e)}
  characterInfo(){let e=this.text.cellHeight(0),t=this.text.baseline(0);return{dwidth:this.text.advance(0),width:this.text.inkWidth(0),height:e,ascent:t,descent:e-t}}
  stringWidth(e){return this.text.measure(e)[0]}
  stringHeight(e){return e.length===0?this.text.height():this.text.measure(e)[1]}
  drawTextBuffer(e,t,i,n,s=Number.MAX_SAFE_INTEGER,r=this.currentColor){let h=this.surface(e);return h?this.drawTextSurface(h,t,i,n,s,r):-1}
  drawTextLayer(e,t,i,n,s=Number.MAX_SAFE_INTEGER,r=this.currentColor){let h=this.layers.get(this.resolveLayerHandle(e));return h?this.drawTextSurface(h,t,i,n,s,r):-1}
  drawTextOnTarget(e,t,i,n=this.currentColor){let s=this.drawTarget();return this.drawTextLayer(s!==U?s:this.ensureScreenLayer(),e,t,i,Number.MAX_SAFE_INTEGER,n)}
  drawTextSurface(e,t,i,n,s,r){var h;if(n.length===0)return 0;let u=(h=e.clip)!=null?h:{x:0,y:0,w:e.w,h:e.h},o=this.text.rasterize(n,s),f=i-(o.baseline*2/3|0),a=f<u.y?i:f,c=u.y+u.h-a,y=o.height>c&&c>=(o.height/2|0)?c:o.height,d=r&65535,_=u.y+u.h,b=u.x+u.w;for(let p=0;p<y;p++){let w=p*o.height/y|0,M=a+p;if(M<0||M>=e.h||M<u.y||M>=_)continue;let A=e.buf+M*e.w*2,E=w*o.width;for(let z=0;z<o.width;z++){let C=o.alpha[E+z];if(C===0)continue;let R=t+z;if(R<0||R>=e.w||R<u.x||R>=b)continue;let B=A+R*2;C>=248?this.mem.write16(B,d,!0):this.mem.write16(B,rt(this.mem.read16(B),d,C),!0)}}return 0}
  fillPolygonOnSurface(e,t,i,n){var s;let r=this.surface(e);if(!r)return-1;let h=Math.min(t.length,i.length);if(h<3)return 0;let u=(s=r.clip)!=null?s:{x:0,y:0,w:r.w,h:r.h},o=Number.MAX_SAFE_INTEGER,f=Number.MIN_SAFE_INTEGER;for(let d=0;d<h;d++)i[d]<o&&(o=i[d]),i[d]>f&&(f=i[d]);let a=Math.max(o,u.y),c=Math.min(f,u.y+u.h-1,r.h-1),y=n&65535;for(let d=a;d<=c;d++){let _=d+.5,b=[];for(let p=0;p<h;p++){let w=(p+1)%h,M=i[p],A=i[w];if(M<=_&&A>_||A<=_&&M>_){let E=t[p],z=t[w];b.push(E+(_-M)/(A-M)*(z-E))}}b.sort((p,w)=>p-w);for(let p=0;p+1<b.length;p+=2){let w=Math.max(b[p]|0,u.x,0),M=Math.min(b[p+1]|0,u.x+u.w,r.w);if(w<M){let A=r.buf+(d*r.w+w)*2;for(let E=w;E<M;E++)this.mem.write16(A+(E-w)*2,y,!0)}}}return 0}
  strokePolygonOnSurface(e,t,i,n){let s=Math.min(t.length,i.length);if(s<2)return 0;for(let r=0;r<s;r++){let h=(r+1)%s;this.drawLineBuffer(e,t[r],i[r],t[h],i[h],n)}return 0}
  drawRectBuffer(e,t,i,n,s,r=this.currentColor){return n<=0||s<=0||(this.fillRect(e,t,i,n,1,r),this.fillRect(e,t,i+s-1,n,1,r),this.fillRect(e,t,i,1,s,r),this.fillRect(e,t+n-1,i,1,s,r)),0}
  drawLineBuffer(e,t,i,n,s,r=this.currentColor){if(e===0||e===-1||e===U)return this.drawLine(t,i,n,s,r);let h=this.surface(e);return h?this.drawLineOnSurface(h,t,i,n,s,r):-1}
  drawLine(e,t,i,n,s=this.currentColor){let r=this.layers.get(this.drawTarget());return r?this.drawLineOnSurface(r,e,t,i,n,s):-1}
  drawLineOnSurface(e,t,i,n,s,r){var h;let u=t,o=i,f=n,a=s,c=Math.abs(f-u),y=u<f?1:-1,d=-Math.abs(a-o),_=o<a?1:-1,b=c+d,p=(h=e.clip)!=null?h:{x:0,y:0,w:e.w,h:e.h},w=r&65535;for(;u>=p.x&&o>=p.y&&u<p.x+p.w&&o<p.y+p.h&&u>=0&&o>=0&&u<e.w&&o<e.h&&this.mem.write16(e.buf+(o*e.w+u)*2,w,!0),!(u===f&&o===a);){let M=2*b;M>=d&&(b+=d,u+=y),M<=c&&(b+=c,o+=_)}return 0}
  flushLayers(e){for(let t of e)this.flushLayer(t);return 0}
  setBltLayers(e){return this.pendingBlt=e.length>0?e:null,0}
  flushActiveLayer(){if(this.pendingBlt!==null){let t=this.pendingBlt;return this.pendingBlt=null,this.flushLayers(t)}let e=this.drawTarget();return e===U?-1:this.flushLayers([e])}
  flushLayer(e){let t=this.layers.get(e);if(!t)return;let i=t.w*t.h*2,n=this.mem.find(t.buf,i),s=n!==null?n.data:null,r=n!==null?t.buf-n.start|0:0,h=this.fb565,u=this.sw,o=this.sh,f=t.opacity>=100?255:Math.round(t.opacity*255/100),a=t.transparentColor;for(let c=0;c<t.h;c++){let y=t.y+c;if(y<0||y>=o)continue;let d=y*u;for(let _=0;_<t.w;_++){let b=t.x+_;if(b<0||b>=u)continue;let p=(c*t.w+_)*2,w=s!==null?(s[r+p]|s[r+p+1]<<8)&65535:(this.mem.read8(t.buf+p)|this.mem.read8(t.buf+p+1)<<8)&65535,M=d+b;if(!(a>=0&&w===(a&65535))){if(f>=255){h[M]=w;continue}h[M]=rt(h[M],w,f)}}}this.flushCount++,this.dirty=!0}
  toRgba(e){for(let t=0;t<this.fb565.length;t++){let i=this.fb565[t],n=i>>11&31,s=i>>5&63,r=i&31;e[t*4]=n*255/31|0,e[t*4+1]=s*255/63|0,e[t*4+2]=r*255/31|0,e[t*4+3]=255}}
  clear(e=0){this.fb565.fill(e&65535),this.dirty=!0}
};

function gi(e){let t=e.length,i=1;for(let h=0;h<t;h++)i=Math.imul(i,31)+e[h]|0;let n="",s="",r=t<8?t:8;for(let h=0;h<r;h++)n+=e[h].toString(16);for(let h=t-8>0?t-8:0;h<t;h++)s+=e[h].toString(16);return`${t}:${i}:${n}:${s}`}
var es=class{constructor(e,t,i,n=8){fn_12(this,"blocks",[]),fn_12(this,"allocatedBytes",0),fn_12(this,"peakAllocatedBytes",0),fn_12(this,"allocationCalls",0),fn_12(this,"freeCalls",0),fn_12(this,"reallocCalls",0),fn_12(this,"failedAllocations",0),fn_12(this,"lastFailedRequest",0),fn_12(this,"lastFailureReason",""),this.mem=e,this.base=t,this.capacity=i,this.alignment=n,this.blocks.push({start:t,size:i,free:!0})}search(e){let t=0,i=this.blocks.length;for(;t<i;){let n=t+i>>>1,s=this.blocks[n].start;if(s===e)return n;s<e?t=n+1:i=n}return~t}indexOf(e){let t=this.search(e);return t<0?-1:t}insert(e){let t=this.search(e.start);this.blocks.splice(t<0?~t:t,0,e)}malloc(e){if(this.allocationCalls++,e===0)return 0;let t=this.alignedSize(e);if(t===0)return this.fail(e,"invalid-size");for(let i of this.blocks){if(!i.free||i.size<t)continue;let n=i.size-t;return i.free=!1,n>=8&&(i.size=t,this.insert({start:i.start+t|0,size:n,free:!0})),this.allocatedBytes+=i.size,this.allocatedBytes>this.peakAllocatedBytes&&(this.peakAllocatedBytes=this.allocatedBytes),i.start}return this.fail(e,"no-fit")}calloc(e){let t=this.malloc(e);if(t!==0){let i=this.usableSize(t);i>0&&this.mem.fillBytes(t,0,i,!0)}return t}free(e){if(this.freeCalls++,e===0)return!0;let t=this.indexOf(e);if(t<0)return!1;let i=this.blocks[t];return i.free?!1:(i.free=!0,this.allocatedBytes-=i.size,this.coalesce(t),!0)}realloc(e,t){if(this.reallocCalls++,e===0)return this.malloc(t);if(t<=0)return this.free(e),0;let i=this.alignedSize(t);if(i===0)return this.fail(t,"invalid-size");let n=this.indexOf(e);if(n<0)return 0;let s=this.blocks[n];if(s.free)return 0;let r=s.size;if(i<=r){let f=r-i;if(f>=8){s.size=i;let a=s.start+i|0;this.insert({start:a,size:f,free:!0}),this.allocatedBytes-=f,this.coalesce(this.indexOf(a))}return e}let h=this.blocks[n+1];if(h&&h.free&&s.start+s.size===h.start&&s.size+h.size>=i){let f=i-s.size;this.blocks.splice(n+1,1);let a=h.size-f;return s.size=i,a>=8?this.insert({start:s.start+i|0,size:a,free:!0}):s.size+=a,this.allocatedBytes+=s.size-r,this.allocatedBytes>this.peakAllocatedBytes&&(this.peakAllocatedBytes=this.allocatedBytes),e}let u=this.malloc(t);if(u===0)return 0;let o=Math.min(r,this.usableSize(u));return o>0&&this.mem.copyBytes(e,u,o),this.free(e),u}usableSize(e){let t=this.indexOf(e);if(t<0)return 0;let i=this.blocks[t];return i.free?0:i.size}coalesce(e){let t=e,i=this.blocks[t-1];i&&i.free&&i.start+i.size===this.blocks[t].start&&(i.size+=this.blocks[t].size,this.blocks.splice(t,1),t--);let n=this.blocks[t],s=this.blocks[t+1];s&&s.free&&n.start+n.size===s.start&&(n.size+=s.size,this.blocks.splice(t+1,1))}alignedSize(e){if(e<=0||e>this.capacity)return 0;let t=e+this.alignment-1&-this.alignment;return t<=0||t>this.capacity?0:t}fail(e,t){return this.failedAllocations++,this.lastFailedRequest=e,this.lastFailureReason=t,0}stats(){let e=0,t=0;for(let i of this.blocks)i.free?e+=i.size:t++;return{capacity:this.capacity,allocatedBytes:this.allocatedBytes,freeBytes:e,liveAllocations:t}}largestFreeBlock(){let e=0;for(let t of this.blocks)t.free&&t.size>e&&(e=t.size);return e}};

var ts=1,is=2,vt=4,ft=8,ue=1,ct=2,Dt=4,$t=16,Ue=32,ss=2147483647;
function oe(){return Math.floor(Date.now()/1e3)}
function Tt(e,t){let i=e+t;return Number.isSafeInteger(i)?i:null}
function g(e){return e.toLowerCase()}
function ns(e){let t="";for(let i of e){let n=i.charCodeAt(0);t+=n<32||i==="<"||i===">"||i===":"||i==='"'||i==="|"||i==="?"||i==="*"?"_":i}return t}
function ls(e){let t="^";for(let i of e)i==="*"?t+=".*":i==="?"?t+=".":".()[]{}+^$|\\".includes(i)?t+=`\\${i}`:t+=i;return new RegExp(`${t}$`,"i")}
function rs(e,t){let i=e.toLowerCase(),n=t.toLowerCase();return i<n?-1:i>n?1:e<t?-1:e>t?1:0}

var hs=class{constructor(e=["C","E"]){fn_12(this,"drives",new Map),fn_12(this,"driveBytes",new Map),fn_12(this,"handles",new Map),fn_12(this,"findHandles",new Map),fn_12(this,"attributeOverrides",new Map),fn_12(this,"packageFiles",null),fn_12(this,"packageStamp",oe()),fn_12(this,"nextHandle",3),fn_12(this,"nextFindHandle",65536),fn_12(this,"totalBytes",0);for(let t of e){let i=t.toUpperCase();this.drives.set(i,{kind:"dir",name:`${i}:\\`,children:new Map,modifiedSeconds:oe()}),this.driveBytes.set(i,0)}}get storedBytes(){return this.totalBytes}get openHandleCount(){return this.handles.size}setPackageFiles(e,t=oe()){this.packageFiles=e,this.packageStamp=t}normalizeGuestPath(e){let t=e.replace(/\//g,"\\").trim().replace(/\0+$/,"");if(t.length===0||t.length>1024)return null;let i=t.length>=2&&t[1]===":",n=(i?t[0]:"C").toUpperCase(),s=[];for(let r of(i?t.slice(2):t).split("\\"))if(!(r.length===0||r===".")){if(r==="..")return null;s.push(ns(r))}return s.length===0?`${n}:\\`:`${n}:\\${s.join("\\")}`}defaultFolderPath(e="C"){return e.toUpperCase()==="E"?"E:\\":"C:\\"}filename(e){let t=this.normalizeGuestPath(e);return t===null?null:t.length<=3?"":t.slice(t.lastIndexOf("\\")+1)}parentPath(e){let t=this.normalizeGuestPath(e);if(t===null)return null;if(t.length<=3)return t;let i=t.lastIndexOf("\\");return i<=2?t.slice(0,3):t.slice(0,i+1)}resolve(e){let t=this.normalizeGuestPath(e);if(t===null)return null;let i=this.walk(t);return i!==null?i:this.materializePackageFile(t)}walk(e){let t=this.rootOf(e[0]);if(t===null)return null;let i=t;if(e.length<=3)return i;for(let n of e.slice(3).split("\\")){if(i.kind!=="dir")return null;let s=i.children.get(g(n));if(s===void 0)return null;i=s}return i}materializePackageFile(e){let t=this.packageFiles;if(t===null||e.length<=3)return null;let i=e.slice(e.lastIndexOf("\\")+1);if(i.length===0)return null;let n=t(i);if(n===null||n.length>67108864)return null;let s=this.ensureParents(e);if(s===null)return null;let r={kind:"file",name:i,drive:this.driveKey(e[0]),data:n,length:n.length,modifiedSeconds:this.packageStamp};return this.chargeBytes(r)?(s.children.set(g(i),r),r):null}exists(e){return this.resolve(e)!==null}open(e,t){if(this.handles.size>=256)return-1;let i=this.normalizeGuestPath(e);if(i===null)return-1;let n=(t&(is|vt|ft))!==0,s=(t&ft)!==0;if(!n&&(t&ts)===0)return-1;let r=this.resolve(i);if(n){if(r!==null&&r.kind!=="file"||r!==null&&(this.attributes(i)&ue)!==0||r===null&&(t&(vt|ft))===0)return-1;let o=this.ensureParents(i);if(o===null)return-1;if(r===null){let f={kind:"file",name:i.slice(i.lastIndexOf("\\")+1),drive:this.driveKey(i[0]),data:new Uint8Array(0),length:0,modifiedSeconds:oe()};o.children.set(g(f.name),f),r=f}}else if(r===null||r.kind!=="file")return-1;let h=r;if((t&vt)!==0&&!this.setLength(h,0))return-1;let u=this.allocHandle();return this.handles.set(u,{file:h,path:i,cursor:0,writable:n,append:s}),u}close(e){return this.handles.delete(e)?0:-1}size(e){let t=this.openFile(e);return t===null?null:t.file.length}sizeByPath(e){let t=this.resolve(e);return t!==null&&t.kind==="file"?t.length:null}truncate(e,t){if(t<0||t>67108864)return-1;let i=this.openFile(e);return i===null||!i.writable||(this.attributes(i.path)&ue)!==0||!this.setLength(i.file,t)?-1:(i.cursor>t&&(i.cursor=t),0)}freeSpace(e){var t;let i=this.normalizeGuestPath(e);if(i===null)return 0;let n=(t=this.driveBytes.get(this.driveKey(i[0])))!=null?t:0,s=ss-n;return s>0?Math.min(s,2147483647):0}read(e,t){if(t<0||t>33554432)return null;let i=this.openFile(e);if(i===null)return new Uint8Array(0);let n=Math.max(0,i.file.length-i.cursor),s=Math.min(t,n),r=i.file.data.slice(i.cursor,i.cursor+s);return i.cursor+=s,r}write(e,t){var i;let n=this.openFile(e);if(n===null||!n.writable||t.length>33554432||(this.attributes(n.path)&ue)!==0)return-1;if(t.length===0)return 0;n.append&&(n.cursor=n.file.length);let s=Tt(n.cursor,t.length);return s===null||s>67108864||!this.ensureCapacity(n.file,s)?-1:(n.cursor>n.file.length&&n.file.data.fill(0,n.file.length,n.cursor),n.file.data.set(t,n.cursor),s>n.file.length&&(this.totalBytes+=s-n.file.length,this.driveBytes.set(n.file.drive,((i=this.driveBytes.get(n.file.drive))!=null?i:0)+(s-n.file.length)),n.file.length=s),n.cursor=s,n.file.modifiedSeconds=oe(),t.length)}seek(e,t,i){let n=this.openFile(e);if(n===null)return null;let s=n.file.length,r;if(i===0)r=0;else if(i===1)r=n.cursor;else if(i===2||i===3)r=s;else return null;let h=Tt(r,t);if(h===null)return null;if(n.writable)return h<0?null:(n.cursor=h,h);let u=h>=0&&h<=s?h:t>=0&&t<=s?t:null;return u===null?null:(n.cursor=u,u)}tell(e){let t=this.openFile(e);return t===null?null:t.cursor}isEof(e){let t=this.openFile(e);return t===null?null:t.cursor>=t.file.length}commit(e){return this.openFile(e)===null?-1:0}attributes(e){let t=this.normalizeGuestPath(e);return t===null?-1:this.attributesForNode(t)}setAttributes(e,t){let i=this.normalizeGuestPath(e);if(i===null)return-1;let n=this.resolve(i);if(n===null)return-1;let s=n.kind==="dir"?$t:0,r=t&(ue|ct|Dt|Ue),h=n.kind==="dir"?r&~Ue:r;return this.attributeOverrides.set(this.metaKey(i),s|h),0}modifyTimeSeconds(e){let t=this.resolve(e);return t===null?null:t.modifiedSeconds}setModifyTimeSeconds(e,t){if(t<0)return-1;let i=this.resolve(e);return i===null?-1:(i.modifiedSeconds=Math.floor(t),0)}mkdir(e){let t=this.normalizeGuestPath(e);if(t===null)return-1;let i=this.resolve(t);if(i!==null)return i.kind==="dir"?0:-1;let n=this.ensureParents(t);return n===null?-1:(n.children.set(g(t.slice(t.lastIndexOf("\\")+1)),{kind:"dir",name:t.slice(t.lastIndexOf("\\")+1),children:new Map,modifiedSeconds:oe()}),0)}delete(e){let t=this.normalizeGuestPath(e);if(t===null)return-1;let i=this.resolve(t);if(i===null||i.kind!=="file"||(this.attributesForNode(t)&ue)!==0)return-1;let n=this.parentOf(t);return n===null?-1:(n.children.delete(g(i.name)),this.releaseBytes(i),this.removeMetadataPrefix(this.metaKey(t)),0)}rmdir(e){let t=this.normalizeGuestPath(e);if(t===null)return-1;let i=this.resolve(t);if(i===null||i.kind!=="dir"||i.children.size>0||this.rootOf(t[0])===i||(this.attributesForNode(t)&ue)!==0)return-1;let n=this.parentOf(t);return n===null?-1:(n.children.delete(g(i.name)),this.removeMetadataPrefix(this.metaKey(t)),0)}rename(e,t){let i=this.normalizeGuestPath(e),n=this.normalizeGuestPath(t);if(i===null||n===null)return-1;let s=this.resolve(i);if(s===null||(this.attributesForNode(i)&ue)!==0)return-1;if(i===n)return 0;if(s.kind==="dir"&&this.isInsideDir(s,n))return-1;let r=this.resolve(n);if(r!==null&&r.kind==="file"!=(s.kind==="file")||r!==null&&r.kind==="file"&&(this.attributesForNode(n)&ue)!==0)return-1;let h=this.parentOf(i),u=this.ensureParents(n);return h===null||u===null?-1:(r!==null&&r.kind==="file"&&this.releaseBytes(r),h.children.delete(g(s.name)),s.name=n.slice(n.lastIndexOf("\\")+1),s.kind==="file"?s.drive=this.driveKey(n[0]):this.retargetDrive(s,this.driveKey(n[0])),u.children.set(g(s.name),s),s.modifiedSeconds=oe(),this.moveMetadataPrefix(this.metaKey(i),this.metaKey(n)),0)}copy(e,t){let i=this.normalizeGuestPath(e),n=this.normalizeGuestPath(t);if(i===null||n===null)return-1;let s=this.resolve(i);if(s===null||s.kind!=="file"||s.length>67108864)return-1;if(i===n)return 0;let r=this.resolve(n);if(r!==null&&r.kind!=="file"||r!==null&&(this.attributesForNode(n)&ue)!==0)return-1;let h=this.ensureParents(n);if(h===null)return-1;let u={kind:"file",name:n.slice(n.lastIndexOf("\\")+1),drive:this.driveKey(n[0]),data:s.data.slice(0,s.length),length:s.length,modifiedSeconds:oe()};if(!this.chargeBytes(u))return-1;r!==null&&this.releaseBytes(r),h.children.set(g(u.name),u);let o=this.attributeOverrides.get(this.metaKey(i));return o!==void 0&&this.attributeOverrides.set(this.metaKey(n),o),0}readAll(e,t=33554432){if(t<0||t>33554432)return null;let i=this.resolve(e);return i===null||i.kind!=="file"||i.length>t?null:i.data.slice(0,i.length)}readRange(e,t,i){if(t<0||i<0||i>33554432)return null;let n=this.resolve(e);return n===null||n.kind!=="file"||t>n.length||t+i>n.length?null:n.data.slice(t,t+i)}findFirst(e){if(this.findHandles.size>=128)return null;let t=this.splitFindPattern(e);if(t===null)return null;let i=this.resolve(t.dir);if(i===null||i.kind!=="dir")return null;let n=ls(t.mask),s=[];for(let h of i.children.values())n.test(h.name)&&s.push(h.name);if(s.sort(rs),s.length===0)return null;let r=this.allocFindHandle();return this.findHandles.set(r,{names:s,index:0}),{handle:r,name:s[0]}}findNext(e){let t=this.findHandles.get(e);if(t===void 0)return null;let i=t.index+1;return i>=t.names.length?null:(t.index=i,t.names[i])}findClose(e){return this.findHandles.delete(e)?0:-1}describeHandle(e){var t,i;return(i=(t=this.handles.get(e))==null?void 0:t.path)!=null?i:"?"}seedFile(e,t){let i=this.normalizeGuestPath(e);if(i===null)return!1;let n=this.ensureParents(i);if(n===null)return!1;let s=n.children.get(g(i.slice(i.lastIndexOf("\\")+1)));s!==void 0&&s.kind==="file"&&this.releaseBytes(s);let r={kind:"file",name:i.slice(i.lastIndexOf("\\")+1),drive:this.driveKey(i[0]),data:t.slice(),length:t.length,modifiedSeconds:oe()};return this.chargeBytes(r)?(n.children.set(g(r.name),r),!0):!1}closeAll(){this.handles.clear(),this.findHandles.clear()}openFile(e){var t;return(t=this.handles.get(e))!=null?t:null}allocHandle(){for(;this.nextHandle<0||this.handles.has(this.nextHandle);)this.nextHandle++;return this.nextHandle++}allocFindHandle(){for(;this.nextFindHandle<0||this.findHandles.has(this.nextFindHandle);)this.nextFindHandle++;return this.nextFindHandle++}attributesForNode(e){var t;let i=this.resolve(e);if(i===null)return-1;let n=i.kind==="dir"?$t:Ue,s=(t=this.attributeOverrides.get(this.metaKey(e)))!=null?t:0,r=(n|s&(ue|ct|Dt|Ue))>>>0;return i.name.startsWith(".")&&(r|=ct),r|0}metaKey(e){return e.toLowerCase()}parentOf(e){let t=this.parentPath(e);if(t===null||t===e)return null;let i=this.resolve(t.endsWith("\\")?t.slice(0,-1):t);return i!==null&&i.kind==="dir"?i:null}ensureParents(e){let t=this.rootOf(e[0]);if(t===null)return null;if(e.length<=3)return t;let i=e.slice(3).split("\\");i.pop();let n=t;for(let s of i){let r=g(s),h=n.children.get(r);if(h===void 0){let u={kind:"dir",name:s,children:new Map,modifiedSeconds:oe()};n.children.set(r,u),n=u}else{if(h.kind!=="dir")return null;n=h}}return n}ensureCapacity(e,t){if(t>67108864||t>134217728-this.totalBytes+e.length)return!1;if(t<=e.data.length)return!0;let i=e.data.length+(e.data.length>>1)+64;if(i<t&&(i=t),i>67108864&&(i=67108864),i<t)return!1;let n=new Uint8Array(i);return n.set(e.data.subarray(0,e.length)),e.data=n,!0}setLength(e,t){var i;if(t<0||t>67108864)return!1;let n=t-e.length;return n>0&&this.totalBytes+n>134217728||t>e.data.length&&!this.ensureCapacity(e,t)?!1:(n>0&&e.data.fill(0,e.length,t),e.length=t,this.totalBytes+=n,this.driveBytes.set(e.drive,Math.max(0,((i=this.driveBytes.get(e.drive))!=null?i:0)+n)),!0)}chargeBytes(e){var t;return this.totalBytes+e.length>134217728?!1:(this.totalBytes+=e.length,this.driveBytes.set(e.drive,((t=this.driveBytes.get(e.drive))!=null?t:0)+e.length),!0)}releaseBytes(e){var t;this.totalBytes=Math.max(0,this.totalBytes-e.length),this.driveBytes.set(e.drive,Math.max(0,((t=this.driveBytes.get(e.drive))!=null?t:0)-e.length)),e.length=0,e.data=new Uint8Array(0)}retargetDrive(e,t){var i,n;if(e.kind==="file"){let s=e.length;this.driveBytes.set(e.drive,Math.max(0,((i=this.driveBytes.get(e.drive))!=null?i:0)-s)),e.drive=t,this.driveBytes.set(t,((n=this.driveBytes.get(t))!=null?n:0)+s);return}for(let s of e.children.values())this.retargetDrive(s,t)}isInsideDir(e,t){let i=this.rootOf(t[0]);if(i===null)return!1;let n=i;if(n===e)return!0;if(t.length<=3)return!1;for(let s of t.slice(3).split("\\")){if(n.kind!=="dir")return!1;let r=n.children.get(g(s));if(r===void 0)return!1;if(n=r,n===e)return!0}return!1}driveKey(e){return e.toUpperCase()==="E"?"E":"C"}rootOf(e){var t;return(t=this.drives.get(this.driveKey(e)))!=null?t:null}moveMetadataPrefix(e,t){let i=[];for(let[n,s]of this.attributeOverrides)(n===e||n.startsWith(`${e}\\`))&&i.push([n,s]);for(let[n]of i)this.attributeOverrides.delete(n);for(let[n,s]of i)this.attributeOverrides.set(t+n.slice(e.length),s)}removeMetadataPrefix(e){for(let t of Array.from(this.attributeOverrides.keys()))(t===e||t.startsWith(`${e}\\`))&&this.attributeOverrides.delete(t)}splitFindPattern(e){let t=e.replace(/\//g,"\\").trim().replace(/\0+$/,"");if(t.trim().length===0||t.length>1024)return null;let i=t.lastIndexOf("\\");if(i>=0){let n=t.slice(i+1);return{dir:t.slice(0,i+1),mask:n.length===0?"*":n}}if(t.length>=2&&t[1]===":"){let n=t.slice(2);return{dir:`${t.slice(0,2)}\\`,mask:n.length===0?"*":n}}return{dir:"C:\\",mask:t}}};

var Ht=4096,Wt=8192;
function at(e,t,i){return e<t?t:e>i?i:e}
var Ut="auto",us=[1026,1027,8218,1107,8222,8230,8224,8225,8364,8240,1033,8249,1034,1036,1035,1039,1106,8216,8217,8220,8221,8226,8211,8212,65533,8482,1113,8250,1114,1116,1115,1119,160,1038,1118,1032,164,1168,166,167,1025,169,1028,171,172,173,174,1031,176,177,1030,1110,1169,181,182,183,1105,8470,1108,187,1112,1029,1109,1111];
function os(e){return e<128?e:e<192?us[e-128]:e<224?1040+(e-192):1072+(e-224)}
function vs(e){for(var t="",i=0,n=e.length;i<n;){var s=e[i],r=0,h=0,u=0;if(s<128){t+=String.fromCharCode(s),i++;continue}if(s>=194&&s<=223)r=1,h=s&31,u=128;else if(s>=224&&s<=239)r=2,h=s&15,u=2048;else if(s>=240&&s<=244)r=3,h=s&7,u=65536;else return null;if(i+r>=n)return null;for(var o=1;o<=r;o++){var f=e[i+o];if((f&192)!==128)return null;h=h<<6|f&63}if(h<u||h>1114111||h>=55296&&h<=57343)return null;t+=String.fromCodePoint(h),i+=r+1}return t}
function fs(e){var t=null;try{t=new TextDecoder("gbk")}catch(i){t=null}return t?t.decode(e):null}
function Gt(e,t,i){let n=[],s=t;for(;n.length<i&&e.isMapped(s,1);){let r=0;try{r=e.read8(s)}catch(h){break}if(s++,r===0)break;n.push(r)}return Uint8Array.from(n)}
function qt(e,t){var i=!1,n;for(n=0;n<e.length;n++)if(e[n]>=128){i=!0;break}var s="";if(!i){for(n=0;n<e.length;n++)s+=String.fromCharCode(e[n]);return s}if(Ut==="gbk"&&t){var r=fs(e);if(r!==null)return r}var h=vs(e);if(h!==null)return h;for(n=0;n<e.length;n++)s+=String.fromCharCode(os(e[n]));return s}

var cs=class{
  constructor(e,t=240,i=320,n=16777216,s=67108864,r=1048576){
    fn_12(this,"cpu"),fn_12(this,"gfx"),fn_12(this,"heap"),fn_12(this,"fs",new hs),fn_12(this,"apis",new Map),fn_12(this,"handlers",new Map),fn_12(this,"systemCallback",0),fn_12(this,"smCallback",0),fn_12(this,"keyboardCallback",0),fn_12(this,"penCallback",0),fn_12(this,"timers",new Map),fn_12(this,"nextTimerId",1),fn_12(this,"events",[]),fn_12(this,"inputEvents",[]),fn_12(this,"eventsDispatched",0),fn_12(this,"timerCallbacks",0),fn_12(this,"exitCode",0),fn_12(this,"resolvedNames",[]),fn_12(this,"stubbedNames",[]),fn_12(this,"namedResources",[]),fn_12(this,"resourceBlobSize",0),fn_12(this,"resourceMappedSize",0),fn_12(this,"rawExecutableName","app.vxp"),fn_12(this,"cRandState",1),fn_12(this,"systemStrings",new Map),fn_12(this,"ucs2Scratch",0),fn_12(this,"exitReason",null),fn_12(this,"stubTrace",null),fn_12(this,"errorTrace",null),fn_12(this,"clockOffsetMs",0),fn_12(this,"vxpTags",null),fn_12(this,"onApiLog",null),fn_12(this,"audioPlaying",!1),fn_12(this,"audioStartMs",0),fn_12(this,"midiPlaying",!1),fn_12(this,"midiStartMs",0),fn_12(this,"pendingInputs",new Map),fn_12(this,"nextInputId",1);
    this.mem=e,this.sw=t,this.sh=i,this.heapSize=n,this.stackBase=s,this.stackSize=r,this.cpu=new Ni(e),e.map(16777216,65536,!0,!1,!0),e.map(33554432,n,!0,!0,!1),e.map(s,r,!0,!0,!1),this.heap=new es(e,33554432,n),this.gfx=new Ji(e,t,i),this.cpu.onApiCall=h=>this.dispatch(h),this.cpu.onExit=h=>this.requestExit(h);
  }
  get bootstrapSemihostingExitAsReturn(){return this.cpu.semihostingExitAsReturn}
  set bootstrapSemihostingExitAsReturn(e){this.cpu.semihostingExitAsReturn=e}
  get exitRequested(){return this.cpu.exitRequested}
  get frames(){return this.gfx.flushCount}
  requestExit(e=0,t="app"){this.exitCode=e,this.exitReason=t,this.cpu.exitRequested=!0}
  api(e,t){let i=this.apis.get(e);if(i!==void 0)return i;let n=16777216+this.apis.size*4|0;if(n>=16842748)throw new Error("MRE API table exhausted");return this.apis.set(e,n),this.handlers.set(n,t),n}
  get resolverAddress(){let e=this.apis.get("__vxp_resolver");if(e===void 0)throw new Error("__vxp_resolver not registered");return e}
  get hasApiCapacity(){return this.apis.size*4<65472}
  addressOf(e){let t=this.apis.get(e);return t===void 0?null:t}
  resolveAddressOrStub(e){
    if(!e)return 0;
    let t=this.apis.get(e);
    if(t!==void 0)return this.resolvedNames.push(e),t;
    if(!this.hasApiCapacity)return 0;
    let i=this.api(e,this.compatibilityHandler(e));
    this.resolvedNames.push(e),this.stubbedNames.push(e);
    if(this.onApiLog)this.onApiLog("stub",e);
    return i;
  }
  compatibilityHandler(e){let t=0;return i=>{t++,t===1&&(this.stubTrace&&this.stubTrace(e,i),this.onApiLog&&this.onApiLog("called",e)),i.r[0]=0}}
  dispatch(e){let t=this.handlers.get(e|0);if(!t)return!1;try{t(this.cpu)}catch(i){this.cpu.r[0]=0,this.errorTrace&&this.errorTrace(e,i)}return!0}
  arg(e,t){if(t<0)throw new Error("negative arg index");if(t<4)return e.r[t]|0;try{return this.mem.read32((e.r[13]|0)+(t-4<<2))|0}catch(i){return 0}}
  malloc(e){return this.heap.malloc(e|0)}
  hasEntryCallback(){return this.systemCallback!==0||this.smCallback!==0}
  entryCallback(){return this.systemCallback!==0?this.systemCallback:this.smCallback}
  timerCount(){return this.timers.size}
  nowMs(){return Date.now()+this.clockOffsetMs}
  registerTimer(e,t){if(t===0)return-1;let i=Math.max(1,e|0);for(;this.nextTimerId===0||this.timers.has(this.nextTimerId);)this.nextTimerId++;let n=this.nextTimerId++;return this.timers.set(n,{id:n,intervalMs:i,callback:t,enabled:!0,nextFireMs:this.nowMs()+i}),n}
  deleteTimer(e){return this.timers.delete(e)}
  postSystemEvent(e,t=0){this.events.push({kind:"system",message:e,param:t})}
  postKeyboardEvent(e,t){this.inputEvents.push({kind:"keyboard",eventType:e,keyCode:t})}
  postPenEvent(e,t,i){this.inputEvents.push({kind:"pen",eventType:e,x:t,y:i})}
  postGuestCallback(e,...t){var i,n,s,r;e!==0&&this.events.push({kind:"callback",callback:e,argc:t.length,a0:(i=t[0])!=null?i:0,a1:(n=t[1])!=null?n:0,a2:(s=t[2])!=null?s:0,a3:(r=t[3])!=null?r:0})}
  pollEvent(){var e;return(e=this.inputEvents.shift())!=null?e:this.events.shift()}
  enqueueDueTimers(e=this.nowMs()){if(this.timers.size!==0){for(let t of this.timers.values())if(!(!t.enabled||e<t.nextFireMs)){do t.nextFireMs+=t.intervalMs;while(t.nextFireMs<=e);this.events.push({kind:"timer",timerId:t.id,callback:t.callback})}}}
  msUntilNextTimer(e=this.nowMs()){let t=Number.MAX_SAFE_INTEGER;for(let i of this.timers.values())i.enabled&&i.nextFireMs<t&&(t=i.nextFireMs);return t===Number.MAX_SAFE_INTEGER?null:Math.max(0,t-e)}
  installElfVmResources(e,t){if(e.length===0){this.namedResources=[],this.installPackageFiles();return}let i=[],n=0,s=e.length,r=0;for(;r++<8192&&n<s&&n<e.length;){let h=n;for(;h<e.length&&h-n<512&&e[h]!==0;)h++;if(h>=e.length||h===n||e[h]!==0||!Zt(e,n,h))break;let u=Kt(e,n,h);if(n=h+1,n+8>e.length)break;let o=Ge(e,n);n+=4;let f=Ge(e,n);n+=4;let a=o-t;if(a<0||f<0||a+f>e.length)break;s=Math.min(s,a),i.some(c=>c.name===u)||i.push({name:u,offset:a,size:f})}this.namedResources=i,this.mapResourceBlob(e),this.installPackageFiles()}
  installRawResources(e){if(this.namedResources=dt(e),e.length===0){this.resourceBlobSize>0&&(this.mem.fillBytes(1342177280,0,this.resourceBlobSize,!0),this.resourceBlobSize=0),this.installPackageFiles();return}this.mapResourceBlob(e),this.installPackageFiles()}
  installPackageFiles(){let e=new Map;for(let t of this.namedResources){if(t.offset<0||t.size<0||t.offset+t.size>this.resourceBlobSize)continue;let i=t.name.slice(Math.max(t.name.lastIndexOf("\\"),t.name.lastIndexOf("/"))+1).toLowerCase();i.length>0&&!e.has(i)&&e.set(i,t)}if(e.size===0){this.fs.setPackageFiles(null);return}this.fs.setPackageFiles(t=>{let i=e.get(t.toLowerCase());if(i===void 0)return null;try{return this.mem.readBytes(1342177280+i.offset|0,i.size)}catch(n){return null}})}
  mapResourceBlob(e){if(e.length>as)throw new Error(`VXP resource blob too large: ${e.length}`);if(this.resourceMappedSize===0)this.resourceMappedSize=Math.max(e.length+4095&-4096,4096),this.mem.map(1342177280,this.resourceMappedSize,!0,!0,!1);else if(e.length>this.resourceMappedSize)throw new Error("Replacement resource blob exceeds mapped arena");this.resourceBlobSize>e.length&&this.mem.fillBytes(1342177280+e.length,0,this.resourceBlobSize-e.length,!0),this.mem.writeBytes(1342177280,e,0,e.length,!0),this.resourceBlobSize=e.length}
  resourceByName(e){return this.namedResources.find(t=>t.name===e)}
  readUcs2Compat(e,t=2048){if(e===0||!this.mem.isMapped(e,2))return"";let i="",n=e;for(let s=0;s<t&&this.mem.isMapped(n,2);s++){let r=0;try{r=this.mem.read16(n)}catch(h){break}if(n+=2,r===0)return i;i+=String.fromCharCode(r)}return i}
  readResourceNameCompat(e){return this.readStringAuto(e,256)}
  readStringAuto(e,t=512){if(e===0||!this.mem.isMapped(e,1))return"";let i=!1;if(this.mem.isMapped(e,4))try{i=this.mem.read8(e)>=32&&this.mem.read8(e)<=126&&this.mem.read8(e+1)===0&&this.mem.read8(e+2)>=32&&this.mem.read8(e+2)<=126&&this.mem.read8(e+3)===0}catch(n){i=!1}if(i)return this.readUcs2Compat(e,t);try{return this.mem.readCString(e,t)}catch(n){return""}}
  writeUcs2(e,t){if(e===0||!this.mem.isMapped(e,(t.length+1)*2))return!1;let i=e;for(let n=0;n<t.length;n++)this.mem.write16(i,t.charCodeAt(n)&65535,!0),i+=2;return this.mem.write16(i,0,!0),!0}
  asciiToUcs2Compat(e){let t=e.r[0]|0,i=at(e.r[1]|0,0,1<<20),n=e.r[2]|0;if(!this.mem.isMapped(t,2)||!this.mem.isMapped(n,1))return 0;let s=i>=2?Math.max(i/2-1|0,0):1023,r=n,h=t,u=0;for(;u<s&&this.mem.isMapped(r,1)&&this.mem.isMapped(h,2);){let o=this.mem.read8(r);if(r++,this.mem.write16(h,o),h+=2,o===0)return u;u++}return this.mem.isMapped(h,2)&&this.mem.write16(h,0),u}
  gbToUcs2Compat(e){let t=e.r[0]|0,i=at(e.r[1]|0,0,1<<20),n=e.r[2]|0;if(!this.mem.isMapped(t,2)||!this.mem.isMapped(n,1))return 0;let s=i>=2?i:Ht,r=i>=2?Math.max(i/2-1|0,0):1023,h=Gt(this.mem,n,s),u=qt(h,!0),o=t,f=0;for(let a=0;a<u.length&&!(f>=r||!this.mem.isMapped(o,2));a++)this.mem.write16(o,u.charCodeAt(a)&65535),o+=2,f++;return this.mem.isMapped(o,2)&&this.mem.write16(o,0),f}
  ucs2ToAsciiCompat(e){let t=e.r[0]|0,i=at(e.r[1]|0,0,1<<20),n=e.r[2]|0;if(!this.mem.isMapped(t,1)||!this.mem.isMapped(n,2))return 0;let s=i>0?Math.max(i-1,0):2047,r=n,h=t,u=0;for(;u<s&&this.mem.isMapped(r,2)&&this.mem.isMapped(h,1);){let o=this.mem.read16(r);if(r+=2,o===0)return this.mem.write8(h,0),u;this.mem.write8(h,o>=1&&o<=255?o:63),h++,u++}return this.mem.isMapped(h,1)&&this.mem.write8(h,0),u}
  narrowToUcs2Compat(e){let t=this.arg(e,0);if(t===0||!this.mem.isMapped(t,1)||this.ucs2Scratch===0&&(this.ucs2Scratch=this.heap.malloc(Wt),this.ucs2Scratch===0))return 0;let i=Gt(this.mem,t,Ht),n=qt(i,!0),s=this.ucs2Scratch,r=this.ucs2Scratch+Wt-2;for(let h=0;h<n.length&&!(s>=r);h++)this.mem.write16(s,n.charCodeAt(h)&65535,!0),s+=2;return this.mem.write16(s,0,!0),this.ucs2Scratch}
  charsetConvertCompat(e){let t=e.r[0]|0,i=e.r[1]|0,n=e.r[2]|0,s=e.r[3]|0;if(!this.mem.isMapped(n,1)||!this.mem.isMapped(s,1))return-1;let r=this.mem.isMapped(n,4)&&this.mem.read8(n+1)===0&&this.mem.read8(n+3)===0,h=i===38||!r&&i!==t,u=n,o=s,f=0;if(h){for(;f<2047&&this.mem.isMapped(u,1)&&this.mem.isMapped(o,2);){let c=this.mem.read8(u);if(u++,this.mem.write16(o,c),o+=2,c===0)break;f++}let a=s+f*2;this.mem.isMapped(a,2)&&this.mem.write16(a,0)}else{for(;f<2047&&this.mem.isMapped(u,2)&&this.mem.isMapped(o,1);){let c=this.mem.read16(u);if(u+=2,c===0){this.mem.write8(o,0);break}this.mem.write8(o,c>=1&&c<=255?c:63),o++,f++}let a=s+f;this.mem.isMapped(a,1)&&this.mem.write8(a,0)}return 0}
  systemAscii(e,t){let i=this.systemStrings.get(e);if(i!==void 0)return i;let n=this.heap.malloc(t.length+1);if(n===0)return 0;for(let s=0;s<t.length;s++)this.mem.write8(n+s,t.charCodeAt(s)&127,!0);return this.mem.write8(n+t.length,0,!0),this.systemStrings.set(e,n),n}
  normalizeGuestPath(e){return this.fs.normalizeGuestPath(e)}
  guestFilename(e){return this.fs.filename(e)}
  guestParentPath(e){return this.fs.parentPath(e)}
  guestDefaultFolderPath(e){return this.fs.defaultFolderPath(e)}
  loadNamedResource(e,t){if(t!==0&&!this.mem.isMapped(t,4))return 0;let i=this.readResourceNameCompat(e),n=this.namedResources.find(s=>s.name===i&&s.offset>=0&&s.size>=0&&s.offset+s.size<=this.resourceBlobSize);return n===void 0?(t!==0&&this.mem.write32(t,0,!0),0):(t!==0&&this.mem.write32(t,n.size,!0),1342177280+n.offset|0)}
  loadResourceFromFile(e,t,i){if(i!==0&&!this.mem.isMapped(i,4))return 0;let n=this.fs.readAll(this.readUcs2Compat(e,512));if(n===null)return i!==0&&this.mem.write32(i,0,!0),0;let s=this.readResourceNameCompat(t),r=dt(n).find(o=>o.name===s);if(!r)return i!==0&&this.mem.write32(i,0,!0),0;let h=this.heap.malloc(r.size);if(h===0)return 0;this.mem.writeBytes(h,n,r.offset,r.size,!0);i!==0&&this.mem.write32(i,r.size,!0);return h}
  resourceDelete(e){return e>=1342177280&&e<1342177280+this.resourceBlobSize||this.heap.free(e)?0:-1}
  resourceGetData(e){let t=this.arg(e,0),i=this.arg(e,1),n=this.arg(e,2),s=i>=0&&n>=0&&i+n<=this.resourceBlobSize,r=n===0||t!==0&&this.mem.isMapped(t,n);return!s||!r?-1:(n>0&&this.mem.copyBytes(1342177280+i,t,n),n)}
  resourceFind(e){let t=this.resourceByName(e);return t?t.offset:-1}
  getVmTag(e,t,i,n){let s=this.vxpTags;if(e!==0&&this.mem.isMapped(e,2)){let r=this.readUcs2Compat(e,512);if(r&&r.toLowerCase().indexOf(this.rawExecutableName.toLowerCase())<0){let h=this.fs.readAll(r);if(h)s=Ne(h).map}}if(!s)return 0;let u=s.get(t);if(!u)return 0;let o=n!==0&&this.mem.isMapped(n,4)?this.mem.read32(n)|0:0;if(i===0){if(n!==0&&this.mem.isMapped(n,4))this.mem.write32(n,u.length,!0);return 1}if(!this.mem.isMapped(i,1))return 0;let f=o>0?Math.min(o,u.length):u.length;if(f>0)this.mem.writeBytes(i,u,0,f,!0);if(n!==0&&this.mem.isMapped(n,4))this.mem.write32(n,f,!0);return 1}
};

var as=64*1024*1024;
function Ge(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24|0}
function Zt(e,t,i){for(let n=t;n<i;n++)if(e[n]<32||e[n]>126)return!1;return!0}
function Kt(e,t,i){let n="";for(let s=t;s<i;s++)n+=String.fromCharCode(e[s]);return n}
function dt(e){if(e.length===0)return[];let t=[],i=new Set,n=0,s=e.length;for(;t.length<8192&&!(n>=e.length||n>=s);){let r=n;for(;r<e.length&&r-n<255&&e[r]!==0;)r++;if(r>=e.length||e[r]!==0||r===n||!Zt(e,n,r))break;let h=Kt(e,n,r);if(n=r+1,n+8>e.length)break;let u=Ge(e,n);n+=4;let o=Ge(e,n);if(n+=4,u<0||o<0||u+o>e.length)break;s=Math.min(s,u),i.has(h)||(i.add(h),t.push({name:h,offset:u,size:o}))}return t}

var jt=2060,ds=1<<20;
function $(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24|0}
function Xt(e){let t=e&255,i=(e>>>8&15)*2;return i===0?t:t>>>i|t<<32-i|0}
function ms(e,t,i){let n=Math.min(e.length,t+i),s=t;for(;s<n&&e[s]!==0;){let h=e[s];if(h<32||h>126)return"";s++}if(s===t)return"";let r="";for(let h=t;h<s;h++)r+=String.fromCharCode(e[h]);return r}
function Vt(e,t){let i=t.length;if(i===0)return 0;e:for(let n=0;n+i<=e.length;n++){for(let s=0;s<i;s++)if(e[n+s]!==t.charCodeAt(s))continue e;return n}return-1}
function Yt(e){if(e.length<256)return!1;let t=$(e,0),i=$(e,4),n=(t&268431360)===42958848&&(i&4293918720)===-393216e3&&(i>>>20&1)===1&&(i>>>16&15)===8,s=Vt(e,"mre-")>=0||Vt(e,"vm_reg_sysevt_callback")>=0;return n||s}
function ps(e){if(!ae(e,0))throw new Error("Raw ARM VXP does not start with zlib");let t=[],i=0,n=0;for(let s=0;s<8&&ae(e,i);s++){let r=kt(e,i,33554432);if(r===null)break;if(n+=r.bytes.length,n>67108864)throw new Error("RAW streams exceed 67108864 byte total inflate safety limit");for(t.push(r),i+=r.compressedSize;i<e.length&&e[i]===0;)i++}if(t.length===0)throw new Error("No zlib stream decoded");return{streams:t,nextOffset:i}}
function ys(e,t,i){var n,s;let r=t[0].bytes;if(r.length<256)throw new Error("Raw ARM code stream too small");let h=(s=(n=t[1])==null?void 0:n.bytes)!=null?s:new Uint8Array(0),u=i<e.length?e.slice(i):new Uint8Array(0),o=gt(r),f=Jt(r);return{code:r,initialData:h,resources:u,streams:t,imports:o,vmMainOffset:ei(r,o),dataSizeHint:f.dataSize,bssSizeHint:f.bssSize,resolverSlotOffset:Qt(r,o)}}
function _s(e){let t=St(e,0,33554432);if(t===null||!Yt(t.bytes))return null;let i=[{compressedOffset:0,compressedSize:t.nextInputOffset,bytes:t.bytes}],n=Et(e,t.nextInputOffset),s=new Uint8Array(0),r=Math.min(Math.max(t.bytes.length,ds),33554432),h=n<e.length?St(e,n,r):null;if(h!==null){if(t.bytes.length+h.bytes.length>67108864)throw new Error("LZMA streams exceed 67108864 byte total inflate safety limit");i.push({compressedOffset:n,compressedSize:h.nextInputOffset-n,bytes:h.bytes}),s=h.bytes,n=Et(e,h.nextInputOffset)}let u=i.length>1&&n<e.length?e.subarray(n):null,o=u!==null&&Ms(u)>0?e.slice(n):new Uint8Array(0),f=gt(t.bytes),a=Jt(t.bytes);return{code:t.bytes,initialData:s,resources:o,streams:i,imports:f,vmMainOffset:ei(t.bytes,f),dataSizeHint:a.dataSize,bssSizeHint:a.bssSize,resolverSlotOffset:Qt(t.bytes,f)}}
function Qt(e,t){var i;let n=new Map;for(let h of t){let u=Math.max(h.stubOffset,0),o=Math.min(e.length,u+96);for(let f=u;f+4<=o;f+=4){let a=$(e,f);if((a&268435440)!==19922736)continue;let c=a&15,y=Math.max(u,f-32);for(let d=f-4;d>=y;d-=4){let _=$(e,d),b=_>>>16&15,p=_>>>12&15;if(!((_>>>26&3)===1&&(_>>>25&1)===0&&(_>>>24&1)===1&&(_>>>20&1)===1)||b!==c||p!==c)continue;let w=_&4095,M=(_>>>23&1)!==0;for(let A=d-4;A>=Math.max(u,d-24);A-=4){let E=$(e,A);if((E>>>25&1)===0&&(E>>>21&15)===4&&(E>>>16&15)===c&&(E>>>12&15)===c&&(E&4095)===9){for(let z=A-4;z>=Math.max(u,A-24);z-=4){let C=$(e,z);if(!((C>>>26&3)===1&&(C>>>25&1)===0&&(C>>>24&1)===1&&(C>>>20&1)===1&&(C>>>16&15)===15&&(C>>>12&15)===c))continue;let R=C&4095,B=(C>>>23&1)!==0,P=z+8+(B?R:-R);if(P>=0&&P+4<=e.length){let T=$(e,P)+(M?w:-w)|0;T>=0&&T<16*1024*1024&&n.set(T,((i=n.get(T))!=null?i:0)+1)}break}break}}break}}}let s=jt,r=-1;for(let[h,u]of n)(u>r||u===r&&h<s)&&(s=h,r=u);return r<0?jt:s}
function Jt(e){try{let t=$(e,0),i=8+Xt(t);if(i<0||i+16>e.length)return{dataSize:0,bssSize:0};let n=i+$(e,i)|0,s=i+$(e,i+4)|0,r=i+$(e,i+8)|0,h=i+$(e,i+12)|0,u=0;for(let f=n;f+12<=s&&f+12<=e.length;f+=12){let a=$(e,f),c=$(e,f+4),y=$(e,f+8);a!==c&&y>u&&y<64*1024*1024&&(u=y)}let o=0;for(let f=r;f+8<=h&&f+8<=e.length;f+=8){let a=$(e,f),c=$(e,f+4),y=a&-4;c>=0&&c<64*1024*1024&&(o=Math.max(o,y+c|0))}return{dataSize:u,bssSize:Math.max(0,o-u)}}catch(t){return{dataSize:0,bssSize:0}}}
function gt(e){let t=new Map,i=(n,s)=>{if(n<0||n>=e.length)return;let r=ms(e,n,128);if(r!=="strtoi"&&!r.startsWith("vm_"))return;let h=s&-4;for(let u=h;u>=Math.max(0,h-96);u-=4)if(($(e,u)&4294901760)===-382926848){h=u;break}t.has(r)||t.set(r,{name:r,stubOffset:h,nameOffset:n})};for(let n=0;n+4<=e.length;n+=4){let s=$(e,n);if(n>=4&&s===-527499264){let h=$(e,n-4);if((h&4294963200)===-442564608){let u=h&4095,o=n+4+u;o>=0&&o+4<=e.length&&i(n+8+$(e,o)|0,n-4)}}let r=s&268369920;if(r===42926080||r===38731776){let h=Xt(s),u=r===42926080?n+8+h:n+8-h,o=Math.min(e.length,n+28),f=!1;for(let a=n+4;a+4<=o;a+=4){let c=$(e,a);if((c&234881024)===167772160||(c&268435440)===19922704||(c&268435440)===19922736){f=!0;break}}f&&i(u,n)}}return[...t.values()]}
function ei(e,t){var i,n,s;let r=(i=t.find(c=>c.name==="vm_reg_sysevt_callback"))==null?void 0:i.stubOffset;if(r===void 0)return null;let h=(n=t.find(c=>c.name==="vm_reg_keyboard_callback"))==null?void 0:n.stubOffset,u=(s=t.find(c=>c.name==="vm_reg_pen_callback"))==null?void 0:s.stubOffset,o=ii(e,r);if(o.length===0)return null;let f=new Map;for(let c of o){let y=ws(e,c);if(f.has(y))continue;let d=10;h!==void 0&&ti(e,y,Math.min(e.length,y+384),h)&&(d+=4),u!==void 0&&ti(e,y,Math.min(e.length,y+384),u)&&(d+=2);let _=ii(e,y).filter(b=>b<16384).reduce((b,p)=>Math.min(b,p),Number.MAX_SAFE_INTEGER);_!==Number.MAX_SAFE_INTEGER&&(d+=20),f.set(y,{start:y,score:d,earliestCaller:_})}let a=[...f.values()].sort((c,y)=>y.score-c.score||c.earliestCaller-y.earliestCaller||c.start-y.start)[0];return a?a.start:null}
function bs(e){return(e&4294901760)===-382926848||(e&4294963200)===-449978368}
function ws(e,t){let i=Math.max(0,(t&-4)-1024);for(let n=t&-4;n>=i;n-=4)if(bs($(e,n))){for(let s=Math.max(0,n-16);s<n;s+=4)if(xs(e,s))return s;return n}return t&-4}
function xs(e,t){for(let i=0;i+4<=e.length;i+=4){let n=$(e,i);if((n&251658240)!==184549376)continue;let s=n&16777215;if((s&8388608)!==0&&(s|=4278190080),(i+8+(s<<2)|0)===t)return!0}return!1}
function ti(e,t,i,n){for(let s=t&-4;s+4<=i;s+=4)if(si(e,s)===n)return!0;return!1}
function ii(e,t){let i=[];for(let n=0;n+4<=e.length;n+=4)si(e,n)===t&&i.push(n);return i}
function si(e,t){let i=$(e,t);if((i&234881024)!==167772160)return null;let n=(i&16777216)!==0,s=i>>>28&15;if(!n&&s!==14)return null;let r=i&16777215;return(r&8388608)!==0&&(r|=4278190080),t+8+(r<<2)|0}
function Ms(e){return dt(e).length}
function mt(e,t){return t>=0&&t+4<=e.length&&e[t]===127&&e[t+1]===69&&e[t+2]===76&&e[t+3]===70}
function ks(e){if(e.length<8)return!1;let t=e[0]<<16|e[1]<<8|e[2];return t===4609875||t===4413267||t===5920595}
function Cs(e){let t=Math.min(e.length-4,1048576);for(let i=1;i<=t;i++)if(mt(e,i))return i;return-1}
function As(e){try{return ps(e)}catch(t){return null}}
function Es(e){var t,i;let n=Ne(e),s=(u,o,f="")=>({kind:u,backend:o,sourceSize:e.length,elf:null,raw:null,tags:n,detail:f}),r=!1;if(e.length>67108864)return fn_11(fn_10({},s("UNKNOWN","UNKNOWN")),{detail:"source exceeds 67108864 bytes"});if(ks(e))return fn_11(fn_10({},s("FLASH_LITE_SWF","FLASH_LITE")),{detail:"Flash Lite SWF is not supported"});if(mt(e,0))return fn_11(fn_10({},s("ELF32_ARM","ELF_ARM")),{elf:e});if(ae(e,0)){let u=As(e),o=(i=(t=u==null?void 0:u.streams[0])==null?void 0:t.bytes)!=null?i:null;if(u===null||o===null)return fn_11(fn_10({},s("UNKNOWN","UNKNOWN")),{detail:"zlib stream could not be inflated"});if(mt(o,0))return o.length>33554432?fn_11(fn_10({},s("ZLIB_ELF","UNKNOWN")),{detail:"inflated executable exceeds safety limit"}):fn_11(fn_10({},s("ZLIB_ELF","ELF_ARM")),{elf:o});if(Yt(o)){let f=ys(e,u.streams,u.nextOffset);return fn_11(fn_10({},s("RAW_ARM_ZLIB","RAW_ARM")),{raw:f})}return fn_11(fn_10({},s("UNKNOWN","UNKNOWN")),{detail:"zlib payload is neither ELF nor a RAW ARM MRE image"})}if(At(e,0)){r=!0;try{let u=_s(e);if(u!==null)return fn_11(fn_10({},s("LZMA_RAW_ARM","RAW_ARM")),{raw:u})}catch(u){return fn_11(fn_10({},s("LZMA_RAW_ARM","UNKNOWN")),{detail:u instanceof Error?u.message:String(u)})}}let h=Cs(e);return h>=0?e.length-h>33554432?fn_11(fn_10({},s("EMBEDDED_ELF","UNKNOWN")),{detail:"embedded ELF exceeds safety limit"}):fn_11(fn_10({},s("EMBEDDED_ELF","ELF_ARM")),{elf:e.slice(h)}):r?fn_11(fn_10({},s("LZMA_RAW_ARM","UNKNOWN")),{detail:"LZMA-alone payload is not a RAW ARM MRE image"}):fn_11(fn_10({},s("UNKNOWN","UNKNOWN")),{detail:"no executable ELF32 payload found"})}

var Ee={maxExecutableBytes:33554432,maxProgramHeaders:1024,maxSectionHeaders:4096,maxRegionBytes:33554432,maxMappedBytes:134217728},ni=40,pt=1,yt=1,qe=2,Ss=3,Bs=9,Ze=11,li=8,be=0,zs=2,Rs=3,Ls=10,Ns=21,Ps=22,Os=23,Fs=28,Is=29,Ds=30,Ke=1,we=2,$s=4;
function D(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24|0}
function fe(e,t){return e[t]|e[t+1]<<8}
function ri(e){return e&-4096}
function _t(e){return e+4095&-4096}
function hi(e,t,i,n){return e<0||t<=0||i<0?!1:e+t*i<=n}
function ui(e,t,i){return e<0||t<0?!1:e+t<=i}
var Ts=class ce{constructor(t,i,n,s,r){fn_12(this,"symbolCache",new Map),fn_12(this,"relocErrors",[]),this.bytes=t,this.type=i,this.entry=n,this.programHeaders=s,this.sections=r}static parse(t){if(t.length<52)throw new Error("ELF file too small");if(t.length>Ee.maxExecutableBytes)throw new Error("ELF exceeds safety limit");if(t[0]!==127||t[1]!==69||t[2]!==76||t[3]!==70)throw new Error("Not an ELF file");if(t[4]!==1)throw new Error("Only ELF32 is supported");if(t[5]!==1)throw new Error("Only little-endian ELF is supported");let i=fe(t,16),n=fe(t,18),s=D(t,36)&251658240;if(n!==ni&&!(n===0&&s!==0))throw new Error(`ELF machine=${n}, expected ARM (${ni})`);if(fe(t,40)<52)throw new Error("Invalid ELF header size");let r=D(t,24),h=D(t,28),u=D(t,32),o=fe(t,42),f=fe(t,44),a=fe(t,46),c=fe(t,48),y=fe(t,50);if(f>Ee.maxProgramHeaders)throw new Error(`Too many ELF program headers: ${f}`);if(c>Ee.maxSectionHeaders)throw new Error(`Too many ELF section headers: ${c}`);if(f>0){if(o<32||o>256)throw new Error(`Invalid ELF program-header entry size: ${o}`);if(!hi(h,o,f,t.length))throw new Error("Broken ELF program-header table")}if(c>0){if(u===0)throw new Error("ELF section count is nonzero but section table is absent");if(a<40||a>256)throw new Error(`Invalid ELF section-header entry size: ${a}`);if(!hi(u,a,c,t.length))throw new Error("Broken ELF section-header table")}let d=[],_=0;for(let p=0;p<f;p++){let w=h+p*o,M={type:D(t,w),offset:D(t,w+4),vaddr:D(t,w+8),filesz:D(t,w+16),memsz:D(t,w+20),flags:D(t,w+24),align:D(t,w+28)};if(M.type===pt){if(M.filesz<0||M.memsz<M.filesz)throw new Error(`Invalid PT_LOAD sizes in header #${p}`);if(M.memsz>Ee.maxRegionBytes)throw new Error(`PT_LOAD #${p} exceeds guest-region limit`);if(!ui(M.offset,M.filesz,t.length))throw new Error(`PT_LOAD #${p} outside file`);if((M.vaddr>>>0)+M.memsz>4294967296)throw new Error(`PT_LOAD #${p} wraps guest address space`);if(_+=M.memsz,_>Ee.maxMappedBytes)throw new Error("ELF PT_LOAD total exceeds guest mapping limit")}d.push(M)}let b=[];if(c>0){for(let p=0;p<c;p++){let w=u+p*a,M={nameOffset:D(t,w),type:D(t,w+4),flags:D(t,w+8),addr:D(t,w+12),offset:D(t,w+16),size:D(t,w+20),link:D(t,w+24),info:D(t,w+28),addralign:D(t,w+32),entsize:D(t,w+36),name:""};if(M.size<0)throw new Error(`Negative ELF section size #${p}`);M.type!==li&&M.size>0&&!ui(M.offset,M.size,t.length)&&((M.flags&we)!==0&&M.offset>=0?M.size=Math.min(Math.max(t.length-M.offset,0),M.size):M.size=0),b.push(M)}if(y!==0&&(y<0||y>=b.length))throw new Error(`Invalid ELF shstrndx=${y}`);if(y>0&&y<b.length){let p=b[y];if(p.type!==Ss)throw new Error("ELF shstrndx does not reference a string table");for(let w of b)w.name=w.nameOffset<0||w.nameOffset>=p.size?"":ce.readZ(t,p.offset+w.nameOffset,p.offset+p.size)}}return new ce(t,i,r,d,b)}static readZ(t,i,n){if(i<0||i>=t.length||i>=n)return"";let s=i,r=Math.min(n,t.length);for(;s<r&&t[s]!==0;)s++;let h="";for(let u=i;u<s;u++)h+=String.fromCharCode(t[u]);return h}armccRwpiImageSize(){let t=this.sections.find(h=>h.name==="ER_RO"&&h.type===yt&&(h.flags&we)!==0&&(h.flags&$s)!==0&&h.size>0);if(!t)return 0;let i=this.sections.find(h=>h.name==="ER_RW"&&h.type===yt&&(h.flags&we)!==0&&(h.flags&Ke)!==0&&h.addr===0&&h.size>0);if(!i)return 0;let n=this.programHeaders.find(h=>h.type===pt&&h.vaddr===t.addr&&h.filesz>0);if(!n||i.offset<t.offset+t.size||i.offset+i.size>this.bytes.length||n.filesz<t.size+i.size)return 0;let s=this.sections.filter(h=>(h.flags&we)!==0&&(h.flags&Ke)!==0&&h.size>0&&h.addr>=0&&h.addr<16*1024*1024);if(s.length===0)return 0;let r=Math.max(...s.map(h=>h.addr+h.size));return r<=0||r>16*1024*1024?0:r}correctedLoadOffset(t){if(t.filesz<=0||this.sections.length===0)return t.offset;let i=this.sections.map((u,o)=>({s:u,i:o})).filter(({s:u})=>u.type===yt&&(u.flags&we)!==0&&u.size>0).sort((u,o)=>u.s.offset-o.s.offset),n=i.findIndex(({s:u})=>u.addr===t.vaddr);if(n<0)return t.offset;let s=i[n],r=s.s.offset,h=0;for(let u=0;u<i.length;u++){let o=i[u].s;if(o.offset!==r){if(h>0)break;continue}if(!(h===0&&u!==n)&&(h+=o.size,r+=o.size,h>=t.filesz))break}return h===t.filesz&&s.s.offset!==t.offset?s.s.offset:t.offset}load(t){let i=this.programHeaders.filter(a=>a.type===pt&&a.memsz>0);if(i.length===0)throw new Error("ELF has no PT_LOAD segment");let n=Math.min(...i.map(a=>a.vaddr>>>0)),s=this.type===3&&n<65536?65536:0,r=2147483647,h=0,u=this.armccRwpiImageSize(),o=u>0?8388608:null;if(o!==null){let a=o-4096,c=_t(o+u);t.isMapped(a,c-a)||t.map(a,c-a,!0,!0,!1)}else{let a=this.sections.filter(c=>(c.flags&we)!==0&&(c.flags&Ke)!==0&&c.size>0);for(let c of a){let y=c.addr,d=y+c.size;if(!i.some(_=>{let b=_.vaddr,p=b+_.memsz;return y>=b&&d<=p})&&y>=0&&d>y&&d<=16*1024*1024){let _=ri(c.addr+s),b=_t(c.addr+s+c.size);t.isMapped(_,b-_)||t.map(_,b-_,!0,!0,!1)}}}for(let a of i){if(a.filesz<0||a.memsz<a.filesz)throw new Error("Invalid PT_LOAD sizes");let c=this.correctedLoadOffset(a);if(c<0||c+a.filesz>this.bytes.length)throw new Error("PT_LOAD outside file");let y=ri(a.vaddr+s),d=_t(a.vaddr+s+a.memsz),_=d-y,b=(a.flags&4)!==0,p=(a.flags&2)!==0,w=(a.flags&1)!==0;t.isMapped(y,_)||t.map(y,_,b||w,p,w),a.filesz>0&&t.writeBytes(a.vaddr+s,this.bytes,c,a.filesz,!0),r=Math.min(r,y),h=Math.max(h,d)}let f=i.reduce((a,c)=>c.vaddr>>>0<a.vaddr>>>0?c:a).vaddr+s;return{entry:this.entry!==0?this.entry+s|0:f|0,loadBias:s,imageStart:r|0,imageEnd:h|0,staticBase:o,staticImageSize:u}}readSymbols(t){let i=this.symbolCache.get(t);if(i)return i;let n=this.sections[t];if(!n||n.entsize<=0||n.link<0||n.link>=this.sections.length)return this.symbolCache.set(t,[]),[];let s=this.sections[n.link],r=[],h=n.offset,u=Math.min(n.offset+n.size,this.bytes.length);for(;h+16<=u;){let o=D(this.bytes,h);r.push({name:ce.readZ(this.bytes,s.offset+o,s.offset+s.size),value:D(this.bytes,h+4),size:D(this.bytes,h+8),info:this.bytes[h+12],other:this.bytes[h+13],shndx:fe(this.bytes,h+14)}),h+=n.entsize}return this.symbolCache.set(t,r),r}sectionAddress(t,i){let n=this.sections.find(s=>s.name===t);return n?n.addr+i.loadBias|0:null}sectionSize(t){var i,n;return(n=(i=this.sections.find(s=>s.name===t))==null?void 0:i.size)!=null?n:0}vmResSection(){let t=this.sections.find(i=>i.name===".vm_res"&&i.size>0);if(!t)return null;if(t.offset<0||t.size<0||t.offset+t.size>this.bytes.length)throw new Error(".vm_res section outside file");return{bytes:this.bytes.subarray(t.offset,this.bytes.length),offset:t.offset}}definedSymbolAddress(t,i){for(let n=0;n<this.sections.length;n++){let s=this.sections[n];if(s.type!==qe&&s.type!==Ze)continue;let r=this.readSymbols(n).find(h=>h.shndx!==be&&h.name===t);if(r)return r.value+i.loadBias|0}return null}undefinedSymbols(){let t=new Set;for(let i=0;i<this.sections.length;i++){let n=this.sections[i];if(!(n.type!==qe&&n.type!==Ze))for(let s of this.readSymbols(i))s.shndx===be&&s.name&&t.add(s.name)}return[...t]}functionSymbols(t){let i=[],n=new Set;for(let s=0;s<this.sections.length;s++){let r=this.sections[s];if(!(r.type!==qe&&r.type!==Ze))for(let h of this.readSymbols(s)){if(h.shndx===be||!h.name||(h.info&15)!==2)continue;let u=(h.value&-2)+t.loadBias|0,o=`${h.name}@${u.toString(16)}`;n.has(o)||(n.add(o),i.push(fn_11(fn_10({},h),{value:u})))}}return i.sort((s,r)=>s.value-r.value||s.name.localeCompare(r.name))}applyRelocations(t,i,n){let s=new Set;for(let r of this.sections){if(r.type!==Bs||r.entsize<=0||r.link<0||r.link>=this.sections.length)continue;let h=this.readSymbols(r.link),u=r.offset,o=r.offset+r.size,f=Math.max(r.entsize,8);for(;u+8<=o&&u+8<=this.bytes.length;){let a=D(this.bytes,u),c=D(this.bytes,u+4),y=c&255,d=c>>>8,_=a+i.loadBias|0,b=0;try{b=t.read32(_)}catch(M){u+=f;continue}if(y===Os){t.write32(_,i.loadBias+b|0,!0),u+=f;continue}if(y===0){u+=f;continue}let p=h[d],w=0;if(p===void 0)w=0;else if(p.shndx===be){let M=n.addressOf(p.name);M===null?(p.name&&s.add(p.name),w=p.name&&n.hasApiCapacity?n.resolveAddressOrStub(p.name):0):w=M}else w=p.value+i.loadBias|0;if(p===void 0||p.shndx!==be||w!==0)switch(y){case zs:t.write32(_,w+b|0,!0);break;case Rs:t.write32(_,w+b-_|0,!0);break;case Ns:case Ps:t.write32(_,w|0,!0);break;case Fs:case Is:this.patchArmBranch(t,_,w);break;case Ls:case Ds:this.patchThumbBranch(t,_,w);break;default:this.relocErrors.push(`unsupported type=${y}@0x${(_>>>0).toString(16)}`);break}u+=f}}return[...s]}patchArmBranch(t,i,n){let s=t.read32(i),r=n-(i+8);if(r%4!==0||r<-33554432||r>33554428){this.relocErrors.push(`arm-branch-range 0x${(i>>>0).toString(16)}->0x${(n>>>0).toString(16)}`);return}let h=r>>2&16777215;t.write32(i,s&4278190080|h,!0)}patchThumbBranch(t,i,n){let s=n-(i+4);if(s%2!==0||s<-4194304||s>4194302){this.relocErrors.push(`thumb-bl-range 0x${(i>>>0).toString(16)}->0x${(n>>>0).toString(16)}`);return}let r=s>>12&2047,h=s>>1&2047;t.write16(i,61440|r,!0),t.write16(i+2,63488|h,!0)}installImportResolvers(t,i,n,s){let r=new Map(this.namedResolverSlots(t,i,n,s)),h=this.sections.find(a=>a.name===".text"&&a.size>=16);if(!h){for(let[a,c]of r)t.write32(a,c,!0);return[...r.keys()]}let u=h.addr+i.loadBias|0,o=u+h.size|0,f=0;for(;f+12<=h.size;){let a=t.read32(u+f),c=a>>>12&15;if(ce.armAddPcReg(a)!==c||c===15){f+=4;continue}let y=t.read32(u+f+4);if(!ce.isArmLdrWord(y)||(y>>>16&15)!==c||(y>>>12&15)!==c||(y&4095)!==0){f+=4;continue}let d=t.read32(u+f+8);if((d&268435440)!==19922736||(d&15)!==c){f+=4;continue}if(!this.hasApiNameOperand(t,u,f)){f+=4;continue}let _=0,b=!1;for(let p=Math.max(f-24,0);p<f;p+=4){let w=t.read32(u+p);if(ce.isArmLdrWord(w)&&(w>>>16&15)===15&&(w>>>12&15)===c){let M=w&4095;_=u+p+8+((w&8388608)!==0?M:-M)|0,b=!0;break}}if(b&&t.isMapped(_,4)){let p=u+f+8+t.read32(_)|0,w=!1;try{w=t.read32(p)===0}catch(M){w=!1}p!==0&&(p<u||p>=o)&&t.isMapped(p,4)&&w&&!r.has(p)&&r.set(p,n)}f+=4}for(let[a,c]of r)t.write32(a,c,!0);return[...r.keys()]}namedResolverSlots(t,i,n,s){let r=[];for(let h=0;h<this.sections.length;h++){let u=this.sections[h];if(!(u.type!==qe&&u.type!==Ze))for(let o of this.readSymbols(h)){if(o.shndx===be||o.size!==4||(o.info&15)!==1)continue;let f=this.sections[o.shndx];if(!f||f.type===li||(f.flags&Ke)===0)continue;let a=o.name,c=a==="vm_get_sym_entry"||a==="__vxp_resolver";if(!c&&s.addressOf(a)===null)continue;let y=o.value+i.loadBias|0,d=!1;try{d=t.isMapped(y,4)&&t.read32(y)===0}catch(_){d=!1}d&&r.push([y,c?n:s.addressOf(a)])}}return r}static armAddPcReg(t){if((t>>>20&255)!==8||(t>>>16&15)!==15||(t&4080)!==0)return null;let i=t>>>12&15;return(t&15)===i?i:null}static isArmLdrWord(t){return(t>>>20&255&247)===81}hasApiNameOperand(t,i,n){for(let s=n-24;s<=n+8;s+=4){if(s<0)continue;let r=t.read32(i+s);if((r&268431360)===42926080){let h=ce.armRotatedImmediate(r&255,r>>>8&15),u=i+s+8+((r&8388608)!==0?h:-h)|0;if(ce.isApiNameAt(t,u))return!0}}return!1}static armRotatedImmediate(t,i){let n=i*2;return n===0?t:(t<<n|t>>>32-n)>>>0}static isApiNameAt(t,i){if(i<=0)return!1;let n=0;for(let s=0;s<64;s++){let r=-1;try{r=t.read8(i+s)&255}catch(h){return!1}if(!(r>=97&&r<=122||r>=65&&r<=90||r>=48&&r<=57||r===95))return n>=4&&r===0&&s>0;if(s===0&&!(r>=97&&r<=122||r>=65&&r<=90||r===95))return!1;n++}return!1}};

var oi=1,vi=4,Hs=1024;
function Ws(e){
  let t=e.mem,i=e.gfx,n=e.fs,s=(l,v)=>e.arg(l,v);
  e.api("__vxp_resolver",l=>{let v="";try{v=t.readCString(l.r[0],256)}catch(m){v=""}l.r[0]=e.resolveAddressOrStub(v)}),
  e.api("vm_get_sym_entry",l=>{let v="";try{v=t.readCString(s(l,0),256)}catch(m){v=""}l.r[0]=e.resolveAddressOrStub(v)}),
  e.api("vm_get_symbol",l=>{let v="";try{v=t.readCString(s(l,1)||s(l,0),256)}catch(m){v=""}l.r[0]=e.resolveAddressOrStub(v)}),

  /* Screen & Layer & Canvas */
  e.api("vm_graphic_get_screen_width",l=>{l.r[0]=i.screenWidth}),
  e.api("vm_graphic_get_screen_height",l=>{l.r[0]=i.screenHeight}),
  e.api("vm_graphic_get_screen_w",l=>{l.r[0]=i.screenWidth}),
  e.api("vm_graphic_get_screen_h",l=>{l.r[0]=i.screenHeight}),
  e.api("vm_graphic_get_bits_per_pixel",l=>{l.r[0]=16}),
  e.api("vm_graphic_create_layer",l=>{l.r[0]=i.createLayer(s(l,0),s(l,1),s(l,2),s(l,3),je(s(l,4)))}),
  e.api("vm_graphic_create_layer_ex",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,3),S=s(l,6),L=S!==0&&t.isMapped(S,x*k*2)?S:-1;l.r[0]=i.createLayer(v,m,x,k,je(s(l,4)),L)}),
  e.api("vm_graphic_get_layer_buffer",l=>{l.r[0]=i.getLayerBuffer(s(l,0))}),
  e.api("vm_graphic_get_buffer",l=>{i.ensureScreenLayer(),l.r[0]=i.screenBufferAddress()}),
  e.api("vm_initialize_screen_buffer",l=>{l.r[0]=i.ensureScreenLayer()!==U?0:-1}),
  e.api("vm_dd_initialize_clip_rect",l=>{l.r[0]=i.ensureScreenLayer()!==U?0:-1}),
  e.api("vm_graphic_active_layer",l=>{l.r[0]=i.activeLayer(s(l,0))}),
  e.api("vm_graphic_delete_layer",l=>{l.r[0]=i.deleteLayer(s(l,0))}),
  e.api("vm_graphic_resize_layer",l=>{l.r[0]=i.resizeLayer(s(l,0),s(l,1),s(l,2))}),
  e.api("vm_graphic_create_canvas",l=>{l.r[0]=i.createCanvas(s(l,0),s(l,1),je(s(l,2)))}),
  e.api("vm_graphic_get_canvas_buffer",l=>{l.r[0]=i.canvasBuffer(s(l,0))}),
  e.api("vm_graphic_create_canvas_cf",l=>{l.r[0]=i.createCanvas(s(l,1),s(l,2),-1)}),
  e.api("vm_graphic_create_layer_cf",l=>{let v=s(l,1),m=s(l,2),x=s(l,3),k=s(l,4),S=s(l,7),L=s(l,8),G=S!==0&&L>=x*k*2&&t.isMapped(S,L)?S:-1,Z=s(l,5),he=Z!==0&&t.isMapped(Z,4)?Y(t.read8(Z+1),t.read8(Z+2),t.read8(Z+3)):-1;l.r[0]=i.createLayer(v,m,x,k,he,G)});

  let r=new Map,h=l=>{let v=r.get(l);v!==void 0&&(r.delete(l),e.heap.free(v))};
  let relCanv=l=>{let v=s(l,0);h(v),l.r[0]=i.releaseCanvas(v)};
  e.api("vm_graphic_release_canvas",relCanv),
  e.api("vm_graphic_release_canvas_ex",relCanv),
  e.api("vm_graphic_canvas_set_trans_color",l=>{let v=s(l,1);l.r[0]=i.setCanvasTransparentColor(s(l,0),v<0?-1:ci(t,v))});

  let u=l=>{let v=s(l,0),m=s(l,1);return v===0||m<=0||m>33554432||!t.isMapped(v,m)?0:i.loadImage(t.readBytes(v,m))};
  e.api("vm_graphic_load_image",l=>{l.r[0]=u(l)}),
  e.api("vm_graphic_load_img",l=>{l.r[0]=u(l)}),
  e.api("vm_graphic_load_image_cf",l=>{let v=s(l,1),m=s(l,2);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?0:i.loadImage(t.readBytes(v,m))}),
  e.api("vm_graphic_load_image_resized",l=>{let v=s(l,0),m=s(l,1),w=s(l,2),hh=s(l,3);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?0:i.loadImageResized(t.readBytes(v,m),w,hh)}),
  e.api("vm_graphic_load_image_resized_cf",l=>{let v=s(l,1),m=s(l,2),w=s(l,3),hh=s(l,4);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?0:i.loadImageResized(t.readBytes(v,m),w,hh)}),
  e.api("vm_graphic_get_image_buffer",l=>{l.r[0]=i.getImageBuffer(s(l,0))}),
  e.api("vm_graphic_get_img_buffer",l=>{l.r[0]=i.getImageBuffer(s(l,0))}),
  e.api("vm_graphic_release_image",relCanv);

  let o=l=>{let v=s(l,0),m=i.imageWidth(v),x=i.imageHeight(v);if(m<=0||x<=0){l.r[0]=0;return}let k=r.get(v);if(k===void 0){if(k=e.heap.calloc(24),k===0){l.r[0]=0;return}r.set(v,k)}let fc=i.canvasFrameCount(v)||1;t.write8(k+0,fc,!0),t.write16(k+2,0,!0),t.write16(k+4,0,!0),t.write16(k+6,m,!0),t.write16(k+8,x,!0),t.write16(k+10,0,!0),t.write8(k+12,0,!0),t.write16(k+14,0,!0),t.write32(k+16,m*x*2,!0),l.r[0]=k};
  e.api("vm_graphic_get_img_property",o),
  e.api("vm_graphic_get_image_property",o),
  e.api("vm_graphic_get_img_property_ex",o),
  e.api("vm_dd_get_img_property",o),
  e.api("vm_graph_get_img_property",o),
  e.api("vm_dd_load_image",l=>{let v=s(l,0),m=s(l,1),x=v!==0&&m>0&&m<=33554432&&t.isMapped(v,m)?i.loadImage(t.readBytes(v,m)):0;l.r[0]=i.getImageBuffer(x)}),
  e.api("vm_dd_get_frame_number",l=>{l.r[0]=i.canvasFrameCount(s(l,0))});

  let f=l=>{let v=s(l,3),m=s(l,4);if(v===0||m<=0||m>33554432||!t.isMapped(v,m)){l.r[0]=-1;return}l.r[0]=i.drawImageFromMemory(s(l,0),s(l,1),s(l,2),t.readBytes(v,m),0)};
  e.api("vm_graphic_draw_image_from_memory",f),
  e.api("vm_graphic_draw_image",f),
  e.api("vm_graphic_draw_image_from_file",l=>{let b=n.readAll(ee(s(l,3)));l.r[0]=b?i.drawImageFromMemory(s(l,0),s(l,1),s(l,2),b,0):-1}),
  e.api("vm_graphic_draw_resized_image_from_memory",l=>{let v=s(l,5),m=s(l,6);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?-1:i.drawResizedImageFromMemory(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),t.readBytes(v,m),0)}),
  e.api("vm_graphic_draw_resized_image_from_file",l=>{let b=n.readAll(ee(s(l,5)));l.r[0]=b?i.drawResizedImageFromMemory(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),b,0):-1}),
  e.api("vm_graphic_draw_gif",l=>{let d=s(l,0),x=s(l,1),y2=s(l,2),src=s(l,3),fr=s(l,4);let sf=i.surface(src);l.r[0]=sf?i.blt(d,x,y2,src,0,0,sf.w,sf.h,fr):-1}),
  e.api("vm_graphic_draw_gif_image_from_memory",l=>{let v=s(l,3),m=s(l,4);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?-1:i.drawImageFromMemory(s(l,0),s(l,1),s(l,2),t.readBytes(v,m),s(l,5))}),
  e.api("vm_graphic_draw_resized_gif_image_from_memory",l=>{let v=s(l,5),m=s(l,6);l.r[0]=v===0||m<=0||m>33554432||!t.isMapped(v,m)?-1:i.drawResizedImageFromMemory(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),t.readBytes(v,m),s(l,7))}),

  e.api("vm_graphic_flush_layer",l=>{l.r[0]=i.flushLayers(Xe(e,s(l,0),s(l,1)))}),
  e.api("vm_graphic_flush_layer_ex",l=>{l.r[0]=i.flushLayers(Xe(e,s(l,0),s(l,1)))}),
  e.api("vm_graphic_flush_screen",l=>{l.r[0]=i.flushActiveLayer()}),
  e.api("vm_graphic_flush_buffer",l=>{l.r[0]=i.flushActiveLayer()}),
  e.api("vm_graphic_flush_layer_non_block",l=>{l.r[0]=i.flushLayers(Xe(e,s(l,0),s(l,1)))}),
  e.api("vm_graphic_flush_layer_non_block_ex",l=>{l.r[0]=i.flushLayers(Xe(e,s(l,0),s(l,1)))});

  let bltFn=l=>{let v=[0,1,2,3,4,5,6,7,8].map(m=>s(l,m));l.r[0]=i.blt(v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7],v[8])};
  e.api("vm_graphic_blt",bltFn),
  e.api("vm_graphic_bitblt",bltFn),
  e.api("vm_graphic_blt_ex",l=>{let v=[0,1,2,3,4,5,6,7,8,9].map(m=>s(l,m));let al=v[9]>=0&&v[9]<=255?v[9]:255;l.r[0]=i.blt(v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7],v[8],al)}),
  e.api("vm_graphic_rotate",l=>{l.r[0]=i.rotateSurface(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4))}),
  e.api("vm_graphic_rotate_layer",l=>{l.r[0]=i.rotateLayer(s(l,0),s(l,1))}),
  e.api("vm_graphic_mirror",l=>{l.r[0]=i.mirrorSurface(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4))});

  let a=l=>{let v=s(l,5),m=s(l,6),x=m>=0&&m<=65535,k=v>=0&&v<=65535,S=x&&(k||v===0)?m:v!==0?v:i.currentColor;l.r[0]=i.fillRect(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),S)};
  e.api("vm_graphic_fill_rect",a),
  e.api("vm_graphic_fill_rect_ex",a),
  e.api("vm_graphic_setcolor",l=>{let v=s(l,0);v>=0&&v<=65535&&(i.currentColor=v),l.r[0]=0}),
  e.api("vm_graphic_setcolor_argb",l=>{let v=s(l,0);i.currentColor=Y(v>>>16&255,v>>>8&255,v&255),l.r[0]=0}),
  e.api("vm_graphic_set_clip",l=>{l.r[0]=i.setClip(s(l,0),s(l,1),s(l,2),s(l,3))}),
  e.api("vm_graphic_reset_clip",l=>{l.r[0]=i.resetClip()}),
  e.api("vm_graphic_set_layer_clip",l=>{l.r[0]=i.setLayerClip(s(l,0),s(l,1)<<16>>16,s(l,2)<<16>>16,s(l,3)<<16>>16,s(l,4)<<16>>16)}),
  e.api("vm_graphic_reset_layer_clip",l=>{l.r[0]=i.resetLayerClip(s(l,0))}),
  e.api("vm_graphic_layer_set_trans_color",l=>{l.r[0]=i.setLayerTransColor(s(l,0),je(s(l,1)))}),
  e.api("vm_graphic_get_layer_position",l=>{let v=i.layer(s(l,0));if(!v){l.r[0]=-1;return}let m=[s(l,1),s(l,2),s(l,3),s(l,4)],x=[v.x,v.y,v.w,v.h];for(let k=0;k<4;k++)m[k]!==0&&t.isMapped(m[k],4)&&t.write32(m[k],x[k],!0);l.r[0]=0}),
  e.api("vm_graphic_set_blt_layer",l=>{l.r[0]=i.setBltLayers(Xe(e,s(l,0),s(l,1)))}),
  e.api("vm_graphic_set_alpha_blending_layer",l=>{let ly=i.layer(i.resolveLayerHandle(s(l,0)));if(ly)ly.alphaBlending=!!s(l,1);l.r[0]=0});

  let c=l=>{l.r[0]=i.flushLayers(Xe(e,s(l,0),s(l,1)))};
  e.api("vm_graphic_flatten_layer",c),
  e.api("vm_graphic_flatten_layer_ex",c),
  e.api("vm_graphic_flatten_canvas",c),
  e.api("vm_graphic_flatten_canvas_ex",c),
  e.api("vm_graphic_set_layer_opacity",l=>{l.r[0]=i.setLayerOpacity(s(l,0),s(l,1))}),
  e.api("vm_dd_set_clip",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,3);l.r[0]=i.setClip(v,m,v+x-1,m+k-1)}),
  e.api("vm_dd_reset_clip",l=>{l.r[0]=i.resetClip()}),
  e.api("vm_dd_active_layer",l=>{l.r[0]=i.activeLayer(s(l,0))}),
  e.api("vm_dd_clean",l=>{l.r[0]=i.cleanSurface(s(l,0),ne(t,s(l,1)))}),
  e.api("vm_graph_clean",l=>{l.r[0]=i.cleanSurface(s(l,0),ne(t,s(l,1)))}),
  e.api("vm_graphic_fillrect",l=>{l.r[0]=i.fillRect(Ft,s(l,0),s(l,1),s(l,2),s(l,3),ne(t,s(l,4)))});

  let d=l=>l!==0&&t.isMapped(l,4)?Y(t.read8(l+1),t.read8(l+2),t.read8(l+3)):0;
  let y=(l,v)=>m=>{let x=s(m,0),k=s(m,6),S=!v&&k!==0?ne(t,k):i.currentColor;m.r[0]=l?i.fillRoundRectBuffer(x,s(m,1),s(m,2),s(m,3),s(m,4),s(m,5),S):i.drawRoundRectBuffer(x,s(m,1),s(m,2),s(m,3),s(m,4),s(m,5),S)};
  e.api("vm_graphic_roundrect",y(!1,!1)),
  e.api("vm_graphic_fill_roundrect",y(!0,!1)),
  e.api("vm_graphic_roundrect_cf",l=>{l.r[0]=i.drawRoundRectBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),s(l,5),d(s(l,6)))}),
  e.api("vm_graphic_fill_roundrect_cf",l=>{l.r[0]=i.fillRoundRectBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),s(l,5),d(s(l,6)))});
  let _=l=>v=>{let m=s(v,0);v.r[0]=l?i.fillRoundRectBuffer(m,s(v,1),s(v,2),s(v,3),s(v,4),s(v,5),i.currentColor):i.drawRoundRectBuffer(m,s(v,1),s(v,2),s(v,3),s(v,4),s(v,5),i.currentColor)};
  e.api("vm_graphic_roundrect_ex",_(!1)),
  e.api("vm_graphic_fill_roundrect_ex",_(!0)),

  e.api("vm_graphic_fill_ellipse",l=>{l.r[0]=i.fillEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),ne(t,s(l,5)))}),
  e.api("vm_graphic_fill_ellipse_ex",l=>{l.r[0]=i.fillEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),i.currentColor)}),
  e.api("vm_graphic_fill_ellipse_cf",l=>{l.r[0]=i.fillEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),d(s(l,5)))}),
  e.api("vm_graphic_ellipse",l=>{l.r[0]=i.drawEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),ne(t,s(l,5)))}),
  e.api("vm_graphic_ellipse_ex",l=>{l.r[0]=i.drawEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),i.currentColor)}),
  e.api("vm_graphic_ellipse_cf",l=>{l.r[0]=i.drawEllipseBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),d(s(l,5)))}),
  e.api("vm_graphic_rect_cf",l=>{l.r[0]=i.drawRectBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),d(s(l,5)))}),
  e.api("vm_graphic_fill_rect_cf",l=>{l.r[0]=i.fillRect(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),d(s(l,5)))}),
  e.api("vm_graphic_line_cf",l=>{l.r[0]=i.drawLineBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),d(s(l,5)))}),
  e.api("vm_graphic_set_pixel_cf",l=>{l.r[0]=i.setPixelOnSurface(s(l,0),s(l,1),s(l,2),d(s(l,3)))});

  let p=(l,v)=>l!==0&&l>=0&&l<=65535?l&65535:l>65535?ne(t,l):Y(v>>>16&255,v>>>8&255,v&255);
  e.api("vm_graphic_gradient_paint_rect",l=>{let v=[0,1,2,3,4,5,6,7,8,9].map(m=>s(l,m));l.r[0]=i.gradientPaintRect(v[0],v[1],v[2],v[3],v[4],p(v[5],v[6]),p(v[7],v[8]),v[9])}),
  e.api("vm_graphic_line",l=>{l.r[0]=i.drawLineBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),ne(t,s(l,5)))}),
  e.api("vm_graphic_line_ex",l=>{let v=s(l,5);l.r[0]=i.drawLineBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),v!==0?ne(t,v):i.currentColor)}),
  e.api("vm_graphic_drawline",l=>{let sf=i.surface(s(l,0));l.r[0]=sf?i.drawLineOnSurface(sf,s(l,1),s(l,2),s(l,3),s(l,4),ne(t,s(l,5))):i.drawLine(s(l,0),s(l,1),s(l,2),s(l,3),i.currentColor)});

  let w=l=>{let v=s(l,5),m=v!==0?ne(t,v):i.currentColor;l.r[0]=i.drawRectBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),m)};
  e.api("vm_graphic_rect",w),
  e.api("vm_graphic_rect_ex",w),
  e.api("vm_graphic_drawrect",l=>{let sf=i.surface(s(l,0));l.r[0]=sf?i.drawRectBuffer(s(l,0),s(l,1),s(l,2),s(l,3),s(l,4),ne(t,s(l,5))):i.drawRectBuffer(Ft,s(l,0),s(l,1),s(l,2),s(l,3),i.currentColor)});

  let M=l=>v=>{let m=s(v,1),x=Math.min(Math.max(s(v,2),0),4096);if(m===0||x<3||!t.isMapped(m,x*4)){v.r[0]=-1;return}let k=[],S=[];for(let L=0;L<x;L++)k.push(t.read16(m+L*4)<<16>>16),S.push(t.read16(m+L*4+2)<<16>>16);v.r[0]=l?i.fillPolygonOnSurface(s(v,0),k,S,i.currentColor):i.strokePolygonOnSurface(s(v,0),k,S,i.currentColor)};
  e.api("vm_graphic_fill_polygon",M(!0)),
  e.api("vm_graphic_polygon",M(!1)),
  e.api("vm_graphic_set_pixel",l=>{l.r[0]=i.setPixelOnSurface(s(l,0),s(l,1),s(l,2),ne(t,s(l,3)))}),
  e.api("vm_graphic_set_pixel_ex",l=>{let v=s(l,3);l.r[0]=i.setPixelOnSurface(s(l,0),s(l,1),s(l,2),v!==0?ne(t,v):i.currentColor)}),
  e.api("vm_graphic_setpixel",l=>{let sf=i.surface(s(l,0));l.r[0]=sf?i.setPixelOnSurface(s(l,0),s(l,1),s(l,2),ne(t,s(l,3))):i.setPixelOnSurface(Ft,s(l,0),s(l,1),i.currentColor)}),
  e.api("vm_graphic_get_pixel",l=>{l.r[0]=i.getPixelFromSurface(s(l,0),s(l,1),s(l,2))}),
  e.api("vm_graphic_lock",l=>{l.r[0]=i.screenBufferAddress()}),
  e.api("vm_graphic_unlock",l=>{l.r[0]=0}),
  e.api("vm_graphic_getcolor",l=>{l.r[0]=i.currentColor}),
  e.api("vm_graphic_clear_layer_bg",l=>{l.r[0]=i.clearLayerBg(s(l,0))}),
  e.api("vm_graphic_is_r2l_state",l=>{l.r[0]=0}),
  e.api("vm_graphic_is_use_vector_font",l=>{l.r[0]=0}),
  e.api("vm_graphic_show_left_softkey",l=>{l.r[0]=0}),
  e.api("vm_graphic_show_right_softkey",l=>{l.r[0]=0}),
  e.api("vm_graphic_show_status_icon_bar",l=>{l.r[0]=0}),
  e.api("vm_graphic_reset_status_icon_bar",l=>{l.r[0]=0}),
  e.api("vm_graphic_get_frame_number",l=>{l.r[0]=i.flushCount}),
  e.api("vm_graphic_get_string_baseline",l=>{l.r[0]=Math.max(1,i.characterHeight()*4/5|0)}),
  e.api("vm_font_set_font_style",l=>{l.r[0]=0}),
  e.api("vm_graphic_set_font",l=>{l.r[0]=i.setFont(s(l,0))}),
  e.api("vm_font_set_font_size",l=>{l.r[0]=i.setFontSize(s(l,0))}),
  e.api("vm_graphic_get_character_width",l=>{l.r[0]=i.characterWidth(s(l,0))}),
  e.api("vm_graphic_get_character_height",l=>{l.r[0]=i.characterHeight()}),
  e.api("vm_graphic_get_character_height_ex",l=>{l.r[0]=i.characterHeight()}),
  e.api("vm_graphic_get_highest_char_height_of_all_language",l=>{l.r[0]=i.highestCharHeight()}),
  e.api("vm_graphic_get_char_baseline_alllang",l=>{l.r[0]=i.charBaseline(s(l,0))}),
  e.api("vm_graphic_get_character_info",l=>{let v=s(l,1);if(v===0||!t.isMapped(v,20)){l.r[0]=-1;return}let m=i.characterInfo();t.write32(v+0,m.dwidth,!0),t.write32(v+4,m.width,!0),t.write32(v+8,m.height,!0),t.write32(v+12,m.ascent,!0),t.write32(v+16,m.descent,!0),l.r[0]=0}),
  e.api("vm_graphic_get_font_height",l=>{l.r[0]=i.characterHeight()}),
  e.api("vm_graphic_measure_character",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=i.characterWidth(v);m!==0&&t.isMapped(m,2)&&t.write16(m,k),x!==0&&t.isMapped(x,2)&&t.write16(x,i.characterHeight()),l.r[0]=k}),
  e.api("vm_graphic_get_string_width",l=>{l.r[0]=i.stringWidth(Se(e.readUcs2Compat(s(l,0))))}),
  e.api("vm_graphic_get_text_width",l=>{l.r[0]=i.stringWidth(Se(e.readUcs2Compat(s(l,0))))}),
  e.api("vm_graphic_get_string_height",l=>{l.r[0]=i.stringHeight(Se(e.readUcs2Compat(s(l,0))))}),
  e.api("vm_graphic_textout",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,4),S=ne(t,s(l,5)),L=fi(e.readUcs2Compat(s(l,3)),k,i);l.r[0]=i.drawTextBuffer(v,m,x,L.value,L.maxWidth,S)}),
  e.api("vm_graphic_textout_to_layer",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,4),S=fi(e.readUcs2Compat(s(l,3)),k,i);l.r[0]=i.drawTextLayer(v,m,x,S.value,S.maxWidth)}),
  e.api("vm_graphic_drawtext",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,3),S=s(l,4),L=Se(e.readUcs2Compat(x,k>=1&&k<=256?k:256)),G=S>=0&&S<=65535?S&65535:Y(S>>>16&255,S>>>8&255,S&255);l.r[0]=i.drawTextOnTarget(v,m,L,G)}),
  e.api("vm_graphic_draw_abm_text",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),L=Se(e.readUcs2Compat(s(l,3),256));l.r[0]=i.drawTextBuffer(v,m,x,L,Number.MAX_SAFE_INTEGER,ne(t,s(l,4)))});

  /* Memory APIs */
  let allocFn=l=>{l.r[0]=e.malloc(s(l,0))};
  e.api("vm_malloc",allocFn),
  e.api("vm_malloc_nc",allocFn),
  e.api("vm_malloc_topmost",allocFn),
  e.api("vm_malloc_nc_topmost",allocFn),
  e.api("vm_global_malloc",allocFn),
  e.api("vm_calloc",l=>{l.r[0]=e.heap.calloc(s(l,0))}),
  e.api("vm_realloc",l=>{l.r[0]=e.heap.realloc(s(l,0),s(l,1))}),
  e.api("vm_realloc_topmost",l=>{l.r[0]=e.heap.realloc(s(l,0),s(l,1))}),
  e.api("vm_free",l=>{e.heap.free(s(l,0)),l.r[0]=0}),
  e.api("vm_global_free",l=>{e.heap.free(s(l,0)),l.r[0]=0}),
  e.api("vm_memcpy",l=>{let dst=s(l,0),src=s(l,1),cnt=s(l,2);if(dst!==0&&src!==0&&cnt>0&&cnt<=33554432)try{t.copyBytes(src,dst,cnt)}catch(ex){}l.r[0]=dst}),
  e.api("vm_memset",l=>{let dst=s(l,0),ch=s(l,1),cnt=s(l,2);if(dst!==0&&cnt>0&&cnt<=33554432)try{t.fillBytes(dst,ch,cnt)}catch(ex){}l.r[0]=dst});

  let A=28,E=0;
  e.api("vm_get_malloc_stat",l=>{if(E===0&&(E=e.heap.calloc(A),E===0)){l.r[0]=0;return}let v=e.heap,m=v.stats();t.write32(E+0,v.allocationCalls,!0),t.write32(E+4,v.freeCalls,!0),t.write32(E+8,m.allocatedBytes,!0),t.write32(E+12,v.peakAllocatedBytes,!0),t.write32(E+16,v.failedAllocations,!0),t.write32(E+20,v.lastFailedRequest,!0),t.write32(E+24,m.freeBytes,!0),l.r[0]=E}),
  e.api("vm_global_get_max_alloc_size",l=>{l.r[0]=Math.min(e.heap.largestFreeBlock(),2147483647)}),
  e.api("vm_get_mre_total_mem_size",l=>{l.r[0]=Math.min(e.heap.capacity,2147483647)});

  /* DynArray */
  let z=65536,C=8*1024*1024,R=l=>l!==0&&t.isMapped(l,24);
  e.api("vm_create_dyn_array",l=>{let v=s(l,0)|0,m=s(l,1)|0,x=s(l,2)|0,k=Math.max(v,1);if(x<=0||x>z||k>C/x){l.r[0]=0;return}let S=e.heap.calloc(k*x),L=e.heap.calloc(24);if(S===0||L===0){e.heap.free(S),e.heap.free(L),l.r[0]=0;return}t.write32(L+0,x),t.write32(L+4,v),t.write32(L+8,Math.max(m,1)),t.write32(L+12,0),t.write32(L+16,k),t.write32(L+20,S),l.r[0]=L});
  let B=l=>{let v=t.read32(l)|0,m=t.read32(l+16)|0,x=t.read32(l+20)|0;if((t.read32(l+12)|0)<m)return x;let k=m+Math.max(t.read32(l+8)|0,1);if(k*v>C)return 0;let S=e.heap.realloc(x,k*v);return S===0?0:(t.fillBytes(S+m*v,0,(k-m)*v),m=k,x=S,t.write32(l+16,m),t.write32(l+20,x),x)};
  e.api("vm_dyn_array_add",l=>{let v=s(l,0),m=s(l,1);if(!R(v)||m===0){l.r[0]=-1;return}let x=t.read32(v)|0;if(!t.isMapped(m,x)){l.r[0]=-1;return}let k=B(v);if(k===0){l.r[0]=-1;return}let S=t.read32(v+12)|0;t.copyBytes(m,k+S*x,x),t.write32(v+12,S+1),l.r[0]=0}),
  e.api("vm_dyn_array_del",l=>{let v=s(l,0),m=s(l,1)|0;if(!R(v)){l.r[0]=-1;return}let x=t.read32(v)|0,k=t.read32(v+12)|0,S=t.read32(v+20)|0;if(m<0||m>=k){l.r[0]=-1;return}m+1<k&&t.copyBytes(S+(m+1)*x,S+m*x,(k-m-1)*x),t.write32(v+12,k-1),l.r[0]=0}),
  e.api("vm_dyn_array_del_all",l=>{let v=s(l,0);if(!R(v)){l.r[0]=-1;return}t.write32(v+12,0),l.r[0]=0}),
  e.api("vm_free_dyn_array",l=>{let v=s(l,0);R(v)&&e.heap.free(t.read32(v+20)|0),e.heap.free(v),l.r[0]=0});

  /* PMNG & Events & Timers */
  let P=1,T=15,N=1;
  e.api("vm_pmng_get_current_handle",l=>{l.r[0]=P}),
  e.api("vm_pmng_get_app_handle",l=>{l.r[0]=P}),
  e.api("vm_pmng_state",l=>{let v=s(l,0)|0;l.r[0]=v===P||v===T?N:0}),
  e.api("vm_pmng_set_bg",l=>{l.r[0]=0}),
  e.api("vm_pmng_get_handle",l=>{var v;let m=e.readUcs2Compat(s(l,0),260).toLowerCase(),x=e.rawExecutableName.toLowerCase(),k=(v=m.split(/[\\/]/).pop())!=null?v:m;l.r[0]=k.length>0&&x.endsWith(k)?P:0});

  let le=l=>v=>{e[l]=s(v,0),v.r[0]=0};
  e.api("vm_reg_sysevt_callback",le("systemCallback")),
  e.api("vm_reg_system_event_callback",le("systemCallback")),
  e.api("vm_reg_sm_callback",le("smCallback")),
  e.api("vm_reg_keyboard_callback",l=>{e.keyboardCallback=s(l,0),l.r[0]=0}),
  e.api("vm_reg_key_callback",l=>{e.keyboardCallback=s(l,0),l.r[0]=0}),
  e.api("vm_reg_pen_callback",l=>{e.penCallback=s(l,0),l.r[0]=0}),
  e.api("vm_reg_touch_callback",l=>{e.penCallback=s(l,0),l.r[0]=0}),
  e.api("vm_exit_app",l=>{e.requestExit(s(l,0)),l.r[0]=0});

  let K=l=>{let v=s(l,0),m=s(l,1);if(m===0||e.timers.size>=Hs){l.r[0]=-1;return}l.r[0]=e.registerTimer(v,m)};
  e.api("vm_create_timer",K),e.api("vm_create_timer_ex",K);
  let j=l=>{l.r[0]=e.deleteTimer(s(l,0))?0:-1};
  e.api("vm_delete_timer",j),e.api("vm_delete_timer_ex",j),
  e.api("vm_get_tick_count",l=>{l.r[0]=Date.now()&2147483647|0}),
  e.api("vm_get_tick",l=>{l.r[0]=Date.now()&2147483647|0}),
  e.api("vm_get_utc",l=>{let p=s(l,0),sec=Math.floor(Date.now()/1000)|0;if(p!==0&&t.isMapped(p,4)){t.write32(p,sec,!0);l.r[0]=0}else l.r[0]=-1}),
  e.api("vm_get_time",l=>{let v=new Date,m=s(l,0);if(m!==0&&t.isMapped(m,28))try{t.write32(m,v.getFullYear()-1900),t.write32(m+4,v.getMonth()),t.write32(m+8,v.getDate()),t.write32(m+12,v.getHours()),t.write32(m+16,v.getMinutes()),t.write32(m+20,v.getSeconds()),l.r[0]=0;return}catch(x){}l.r[0]=-1});

  /* Resources & Tags */
  e.api("vm_resource_get_data",l=>{l.r[0]=e.resourceGetData(l)}),
  e.api("vm_resource_get_data_from_file",l=>{l.r[0]=e.resourceGetData(l)}),
  e.api("vm_resource_init",l=>{l.r[0]=e.resourceBlobSize>0?0:-1}),
  e.api("vm_res_init",l=>{l.r[0]=e.resourceBlobSize>0?0:-1}),
  e.api("vm_res_init_with_language",l=>{l.r[0]=e.resourceBlobSize>0?0:-1}),
  e.api("vm_load_resource",l=>{l.r[0]=e.loadNamedResource(s(l,0),s(l,1))}),
  e.api("vm_load_resource_from_file",l=>{l.r[0]=e.loadResourceFromFile(s(l,0),s(l,1),s(l,2))}),
  e.api("vm_res_load",l=>{l.r[0]=e.loadNamedResource(s(l,0),s(l,1))}),
  e.api("vm_res_get_image",l=>{l.r[0]=e.loadNamedResource(s(l,0),0)}),
  e.api("vm_res_get_image_and_size",l=>{l.r[0]=e.loadNamedResource(s(l,0),s(l,1))}),
  e.api("vm_res_get_image_from_file",l=>{l.r[0]=e.loadResourceFromFile(s(l,0),s(l,1),0)}),
  e.api("vm_res_get_image_and_size_from_file",l=>{l.r[0]=e.loadResourceFromFile(s(l,0),s(l,1),s(l,2))}),
  e.api("vm_res_get_audio",l=>{l.r[0]=e.loadNamedResource(s(l,0),0)}),
  e.api("vm_res_get_audio_and_size_from_file",l=>{l.r[0]=e.loadResourceFromFile(s(l,0),s(l,1),s(l,2))}),
  e.api("vm_res_load_image_start",l=>{l.r[0]=0}),
  e.api("vm_res_load_image_end",l=>{l.r[0]=0}),
  e.api("vm_res_delete",l=>{l.r[0]=e.resourceDelete(s(l,0))}),
  e.api("vm_res_deinit",l=>{l.r[0]=0}),
  e.api("vm_get_resource_offset",l=>{l.r[0]=e.resourceFind(e.readResourceNameCompat(s(l,0)))}),
  e.api("vm_get_res_header",l=>{l.r[0]=0});

  let re=l=>{if(l===0||!t.isMapped(l,6))return!1;let v=e.readUcs2Compat(l,260);return v.length>=2&&v[1]===":"&&(v[0]==="C"||v[0]==="E"||v[0]==="c"||v[0]==="e")};
  e.api("vm_get_resource_offset_from_file",l=>{let v=s(l,0),m=s(l,1),x=re(v)?v:re(m)?m:0;if(x===0){l.r[0]=-1;return}let k=x===v?m:v,S=n.readAll(e.readUcs2Compat(x,512));if(S===null){l.r[0]=-1;return}let L=e.readResourceNameCompat(k),G=dt(S).find(Z=>Z.name===L);l.r[0]=G?G.offset:-1}),
  e.api("vm_get_vm_tag",l=>{l.r[0]=e.getVmTag(s(l,0),s(l,1),s(l,2),s(l,3))}),
  e.api("vm_tag_get_tag",l=>{l.r[0]=e.getVmTag(0,s(l,0),s(l,1),s(l,2))});

  /* System & Hardware Info */
  e.api("vm_is_support_wifi",l=>{l.r[0]=0}),
  e.api("vm_wifi_is_connected",l=>{l.r[0]=0}),
  e.api("vm_has_sim_card",l=>{l.r[0]=1}),
  e.api("vm_get_sim_card_status",l=>{l.r[0]=1}),
  e.api("vm_get_language",l=>{l.r[0]=0}),
  e.api("vm_get_language_ssc",l=>{l.r[0]=0}),
  e.api("vm_send_sms",l=>{l.r[0]=-1}),
  e.api("vm_vibrator_once",l=>{l.r[0]=0}),
  e.api("vm_switch_power_saving_mode",l=>{l.r[0]=0}),
  e.api("vm_get_mre_version",l=>{l.r[0]=3000}),
  e.api("vm_get_battery_level",l=>{l.r[0]=100}),
  e.api("vm_is_support_gsensor",l=>{l.r[0]=0}),
  e.api("vm_get_device_info",l=>{l.r[0]=0}),
  e.api("vm_kbd_set_mode",l=>{l.r[0]=0}),
  e.api("vm_set_app_desired_input_mode",l=>{l.r[0]=0}),
  e.api("vm_get_exec_filename",l=>{let v=s(l,0),m=e.rawExecutableName;if(v===0||!t.isMapped(v,m.length+1)){l.r[0]=-1;return}try{for(let x=0;x<m.length;x++)t.write8(v+x,m.charCodeAt(x)&127);t.write8(v+m.length,0),l.r[0]=0}catch(x){l.r[0]=-1}}),
  e.api("vm_get_disk_free_space",l=>{let v=s(l,0),m=v!==0&&t.isMapped(v,2)?e.readUcs2Compat(v,260):"C:\\";l.r[0]=Math.min(n.freeSpace(m),2147483647)|0}),
  e.api("vm_log_init",l=>{l.r[0]=0}),
  e.api("vm_log_close",l=>{l.r[0]=0}),
  e.api("vm_log_info",l=>{l.r[0]=0}),
  e.api("vm_log_error",l=>{l.r[0]=0}),
  e.api("_vm_log_info",l=>{l.r[0]=0}),
  e.api("_vm_log_error",l=>{l.r[0]=0}),
  e.api("vm_app_log",l=>{l.r[0]=0}),
  e.api("vm_get_sys_scene",l=>{l.r[0]=0}),
  e.api("vm_get_system_driver",l=>{l.r[0]=67}),
  e.api("vm_get_removeable_driver",l=>{l.r[0]=69}),
  e.api("vm_get_removable_driver",l=>{l.r[0]=69}),
  e.api("vm_get_imei",l=>{l.r[0]=e.systemAscii("imei","000000000000000")}),
  e.api("vm_get_imsi",l=>{l.r[0]=e.systemAscii("imsi","001010000000000")}),
  e.api("vm_query_operator_code",l=>{let v=s(l,0),m="00101";if(v!==0&&t.isMapped(v,m.length+1)){for(let x=0;x<m.length;x++)t.write8(v+x,m.charCodeAt(x));t.write8(v+m.length,0),l.r[0]=0}else l.r[0]=-1}),
  e.api("vm_sim_get_active_sim_card",l=>{l.r[0]=0}),
  e.api("vm_set_active_sim_card",l=>{l.r[0]=0}),
  e.api("vm_is_support_pen_touch",l=>{l.r[0]=1}),
  e.api("vm_is_finger_touch_version",l=>{l.r[0]=1}),
  e.api("vm_is_figner_touch_version",l=>{l.r[0]=1}),
  e.api("vm_is_support_keyborad",l=>{l.r[0]=1}),
  e.api("vm_get_key_tone_state",l=>{l.r[0]=0}),
  e.api("vm_appmgr_get_installed_list",l=>{let v=s(l,2);v!==0&&t.isMapped(v,4)&&t.write32(v,0),l.r[0]=0}),
  e.api("vm_appmgr_get_install_info",l=>{let v=s(l,1);if(v!==0&&t.isMapped(v,64))for(let m=0;m<64;m++)t.write8(v+m,0);l.r[0]=-1}),
  e.api("vm_load_library",l=>{l.r[0]=0}),
  e.api("vm_load_libraryw",l=>{l.r[0]=0}),
  e.api("vm_selector_run",l=>{l.r[0]=-1});

  /* Text Input Dialog */
  let reqInput=(cb,defPtr,maxLen)=>{
    if(!cb){return-1}
    let id=e.nextInputId++;
    e.pendingInputs.set(id,cb);
    let defStr=defPtr?e.readUcs2Compat(defPtr,256):"";
    self.postMessage({type:"input-request",reqId:id,defaultText:defStr,maxLen:Math.min(Math.max(maxLen||256,1),512)});
    return 0;
  };
  e.api("vm_input_text",l=>{l.r[0]=reqInput(s(l,0),0,256)}),
  e.api("vm_input_text2",l=>{l.r[0]=reqInput(s(l,2),s(l,0),256)}),
  e.api("vm_input_text3",l=>{l.r[0]=reqInput(s(l,3),s(l,0),s(l,1))});

  /* Wide & Narrow String + Printf */
  e.api("vm_wstrcpy",l=>{let v=s(l,0),m=s(l,1);if(v!==0&&m!==0){let x=m,k=v;for(;t.isMapped(x,2)&&t.isMapped(k,2);){let S=t.read16(x);if(t.write16(k,S),x+=2,k+=2,S===0)break}}l.r[0]=v}),
  e.api("vm_wstrncpy",l=>{let v=s(l,0),m=s(l,1),x=Math.min(Math.max(s(l,2),0),4096);if(v!==0&&m!==0){let k=0;for(;k<x&&t.isMapped(m+k*2,2)&&t.isMapped(v+k*2,2);){let S=t.read16(m+k*2);if(t.write16(v+k*2,S),S===0)break;k++}for(;k<x&&t.isMapped(v+k*2,2);)t.write16(v+k*2,0),k++}l.r[0]=v}),
  e.api("vm_safe_wstrcpy",l=>{let v=s(l,0),sz=Math.min(Math.max(s(l,1),0),4096),m=s(l,2);if(v!==0&&m!==0&&sz>0){let k=0;for(;k+1<sz&&t.isMapped(m+k*2,2)&&t.isMapped(v+k*2,2);){let S=t.read16(m+k*2);if(t.write16(v+k*2,S),S===0)break;k++}t.isMapped(v+k*2,2)&&t.write16(v+k*2,0)}l.r[0]=v}),
  e.api("vm_wstrcat",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=m>=4096&&t.isMapped(m,2),S=k?m:x,L=k?0:m;if(v===0||S===0){l.r[0]=v;return}let G=v,Z=0;for(;Z<4096&&t.isMapped(G,2)&&t.read16(G)!==0;)G+=2,Z++;let he=L>0?v+L:Number.MAX_SAFE_INTEGER,ze=S,te=G;for(;te+2<=he&&t.isMapped(ze,2)&&t.isMapped(te,2);){let W=t.read16(ze);if(t.write16(te,W),ze+=2,te+=2,W===0)break}l.r[0]=v}),
  e.api("vm_wstrcmp",l=>{let v=s(l,0),m=s(l,1),x=0;if(v!==0&&m!==0){let k=0;for(;k<8192&&t.isMapped(v+k,2)&&t.isMapped(m+k,2);){let S=t.read16(v+k),L=t.read16(m+k);if(S!==L){x=S-L;break}if(S===0)break;k+=2}}l.r[0]=x}),
  e.api("vm_lower_case",l=>{let p=s(l,0);if(p!==0){for(let k=0;k<4096&&t.isMapped(p+k,1);k++){let b=t.read8(p+k);if(b===0)break;if(b>=65&&b<=90)t.write8(p+k,b+32)}}l.r[0]=p}),
  e.api("vm_upper_case",l=>{let p=s(l,0);if(p!==0){for(let k=0;k<4096&&t.isMapped(p+k,1);k++){let b=t.read8(p+k);if(b===0)break;if(b>=97&&b<=122)t.write8(p+k,b-32)}}l.r[0]=p});

  let J=4096,wt=65536,Be=new Float64Array(1),pi=new Uint32Array(Be.buffer),xt=l=>l.replace(/e([+-])(\d)$/,"e$10$2"),yi=l=>{let v=l.indexOf("e");if(v<0)return l;let m=l.slice(0,v),x=l.slice(v);return m.includes(".")&&(m=m.replace(/0+$/,"").replace(/\.$/,"")),m+x},_i=l=>l.includes(".")?l.replace(/0+$/,"").replace(/\.$/,""):l,js=(l,v)=>{if(!Number.isFinite(l))return Number.isNaN(l)?"NaN":l>0?"Infinity":"-Infinity";if(l===0)return _i(l.toPrecision(v));let m=Math.floor(Math.log10(Math.abs(l)));if(m<-4||m>=v)return yi(xt(l.toExponential(v-1)));let x=l.toPrecision(v);return x.includes("e")?yi(xt(x)):_i(x)};
  let runPrintf=(v,m,L,G)=>{
    if(v===0||m===0||!t.isMapped(v,1)||!t.isMapped(m,1))return-1;
    let k=()=>{try{return t.read8(m)}catch(W){return 0}},S=()=>{let W=k();return m+=1,W},Z=()=>{let W=0;for(;k()>=48&&k()<=57;)W<J?W=W*10+(S()-48):S();return Math.min(W,J)},he="",ze=0;
    for(;ze++<J&&he.length<wt;){
      let W=S();if(W===0)break;if(W!==37){he+=String.fromCharCode(W);continue}
      let ye=!1,Mt=!1,wi=!1,Ve=!1,xi=!1;
      for(;;){let H=k();if(H===45)ye=!0;else if(H===43)Mt=!0;else if(H===32)wi=!0;else if(H===48)Ve=!0;else if(H===35)xi=!0;else break;m+=1}
      let Ye=-1;k()===42?(m+=1,Ye=Math.min(Math.max(L(),0),J)):k()>=48&&k()<=57&&(Ye=Z());
      let X=-1;for(k()===46&&(m+=1,k()===42?(m+=1,X=Math.min(Math.max(L(),0),J)):k()>=48&&k()<=57?X=Z():X=0);"lLhqztj".includes(String.fromCharCode(k()));)m+=1;
      let Mi=S(),ve=String.fromCharCode(Mi),ki="diuoxX".includes(ve),Xs="fFeEgG".includes(ve),O;
      switch(ve){case"d":case"i":O=String(L()|0);break;case"u":O=String(L()>>>0);break;case"x":O=(L()>>>0).toString(16);break;case"X":O=(L()>>>0).toString(16).toUpperCase();break;case"o":O=(L()>>>0).toString(8);break;case"c":O=String.fromCharCode(L()&255);break;case"s":{let H=L();H===0?O="(null)":(O=t.readCString(H,(X>=0?X:J)+1),X>=0&&O.length>X&&(O=O.slice(0,X)));break}case"p":O="0x"+(L()>>>0).toString(16);break;case"f":case"F":{let H=X>=0?X:6;O=G().toFixed(Math.min(H,100)),ve==="F"&&(O=O.toUpperCase());break}case"e":case"E":{let H=X>=0?X:6;O=xt(G().toExponential(Math.min(H,100))),ve==="E"&&(O=O.toUpperCase());break}case"g":case"G":{let H=X>=0?X===0?1:X:6;O=js(G(),H),ve==="G"&&(O=O.toUpperCase());break}case"%":O="%";break;default:O="%"+ve;break}
      !ki&&!Xs&&(Ve=!1);let Re="";(ve==="d"||ve==="i")&&(O.startsWith("-")?(O=O.slice(1),Re="-"):Mt?Re="+":wi&&(Re=" ")),ki&&X>=0&&(O=(function(H,Vs,Ys){for(;H.length<Vs;)H=Ys+H;return H})(O,X,"0"),Ve=!1),xi&&O!==""&&O!=="0"&&(O=Mi===111?"0"+O:"0"+ve+O);
      let de=Re+O;if(Ye>de.length){let H=Ye-de.length;ye?de=de+" ".repeat(H):Ve?de=Re+"0".repeat(H)+O:de=" ".repeat(H)+de}he+=de;
    }
    let te=0;for(;te<he.length&&t.isMapped(v+te,1);)t.write8(v+te,he.charCodeAt(te)&255),te+=1;
    t.isMapped(v+te,1)&&t.write8(v+te,0);return te;
  };
  e.api("vm_vsprintf",l=>{let v=s(l,0),m=s(l,1),x=s(l,2);let L=()=>{let W=0;try{W=t.read32(x)}catch(ex){W=0}return x+=4,W},G=()=>{(x&7)!==0&&(x+=4);let W=0,ye=0;try{W=t.read32(x)>>>0,ye=t.read32(x+4)>>>0}catch(ex){W=0,ye=0}return x+=8,pi[0]=W,pi[1]=ye,Be[0]};l.r[0]=runPrintf(v,m,L,G)}),
  e.api("vm_sprintf",l=>{let v=s(l,0),m=s(l,1),idx=2;let L=()=>s(l,idx++),G=()=>{if((idx&1)!==0)idx++;let W=s(l,idx++)>>>0,ye=s(l,idx++)>>>0;pi[0]=W,pi[1]=ye;return Be[0]};l.r[0]=runPrintf(v,m,L,G)}),

  e.api("vm_asyn_http_req",l=>{l.r[0]=-1}),
  e.api("vm_cancel_asyn_http_req",l=>{l.r[0]=-1}),
  e.api("vm_open_wap_url",l=>{l.r[0]=-1}),
  e.api("vm_get_filename",l=>{let v=e.guestFilename(e.readUcs2Compat(s(l,0),512));l.r[0]=v!==null&&e.writeUcs2(s(l,1),v)?0:-1}),
  e.api("vm_get_path",l=>{let v=e.guestParentPath(e.readUcs2Compat(s(l,0),512));l.r[0]=v!==null&&e.writeUcs2(s(l,1),v)?0:-1}),
  e.api("vm_get_default_folder_path",l=>{let v=s(l,0),m=s(l,1),x=v!==0&&t.isMapped(v,2)?v:m!==0&&t.isMapped(m,2)?m:0;if(x===0){l.r[0]=-1;return}let k=(x===v?m:v)&255;l.r[0]=e.writeUcs2(x,e.guestDefaultFolderPath(k===69||k===101?"E":"C"))?0:-1});

  /* File System APIs */
  let ee=(l,v=512)=>e.readUcs2Compat(l,v),xe=(l,v)=>{if(l===0||!t.isMapped(l,4))return!1;try{return t.write32(l,v|0),!0}catch(m){return!1}},bi=(l,v)=>l===null||l>4294967295||!xe(v,l)?-1:0;
  e.api("vm_file_open",l=>{l.r[0]=n.open(ee(s(l,0)),s(l,1))}),
  e.api("vm_file_close",l=>{l.r[0]=n.close(s(l,0))}),
  e.api("vm_file_commit",l=>{l.r[0]=n.commit(s(l,0))}),
  e.api("vm_file_truncate",l=>{l.r[0]=n.truncate(s(l,0),s(l,1))}),
  e.api("vm_file_getfilesize",l=>{l.r[0]=bi(n.size(s(l,0)),s(l,1))}),
  e.api("vm_file_get_file_size",l=>{let v=s(l,0),m=n.size(v);if(m===null){let x=ee(v);m=x.trim().length===0?null:n.sizeByPath(x)}l.r[0]=bi(m,s(l,1))}),
  e.api("vm_file_read",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,3),S=x>=0&&x<=33554432&&(x===0||m!==0&&t.isMapped(m,x))&&(k===0||t.isMapped(k,4)),L=null;if(S)try{L=n.read(v,x)}catch(G){L=null}if(L===null){xe(k,0),l.r[0]=-1;return}try{L.length>0&&t.writeBytes(m,L),xe(k,L.length),l.r[0]=0}catch(G){xe(k,0),l.r[0]=-1}}),
  e.api("vm_file_write",l=>{let v=s(l,0),m=s(l,1),x=s(l,2),k=s(l,3),S=x>=0&&x<=33554432&&(x===0||m!==0&&t.isMapped(m,x))&&(k===0||t.isMapped(k,4)),L=-1;if(S)try{L=n.write(v,x===0?new Uint8Array(0):t.readBytes(m,x))}catch(G){L=-1}xe(k,Math.max(0,L)),l.r[0]=L>=0?0:-1}),
  e.api("vm_file_seek",l=>{l.r[0]=n.seek(s(l,0),s(l,1),s(l,2))!==null?0:-1}),
  e.api("vm_file_tell",l=>{let v=n.tell(s(l,0));l.r[0]=v!==null&&v<=2147483647?v|0:-1}),
  e.api("vm_file_is_eof",l=>{let v=n.isEof(s(l,0));l.r[0]=v===null?-1:v?1:0}),
  e.api("vm_file_get_attributes",l=>{l.r[0]=n.attributes(ee(s(l,0)))}),
  e.api("vm_file_set_attributes",l=>{l.r[0]=n.setAttributes(ee(s(l,0)),s(l,1))}),
  e.api("vm_file_mkdir",l=>{l.r[0]=n.mkdir(ee(s(l,0)))}),
  e.api("vm_file_delete",l=>{l.r[0]=n.delete(ee(s(l,0)))}),
  e.api("vm_file_rmdir",l=>{l.r[0]=n.rmdir(ee(s(l,0)))}),
  e.api("vm_file_rename",l=>{l.r[0]=n.rename(ee(s(l,0)),ee(s(l,1)))}),
  e.api("vm_file_copy",l=>{l.r[0]=n.copy(ee(s(l,0)),ee(s(l,1)))}),
  e.api("vm_file_copy_abort",l=>{l.r[0]=0}),
  e.api("vm_file_get_modify_time",l=>{let v=n.modifyTimeSeconds(ee(s(l,0))),m=s(l,1);if(v===null||v>4294967295){l.r[0]=-1;return}if(m===0){l.r[0]=v|0;return}l.r[0]=xe(m,v)?0:-1}),
  e.api("vm_find_first",l=>{let v=ee(s(l,0)),m=s(l,1),x=n.findFirst(v);if(x===null||m===0||!e.writeUcs2(m,x.name)){x!==null&&n.findClose(x.handle),l.r[0]=-1;return}l.r[0]=x.handle}),
  e.api("vm_find_next",l=>{let v=n.findNext(s(l,0));l.r[0]=v!==null&&e.writeUcs2(s(l,1),v)?0:-1}),
  e.api("vm_find_close",l=>{l.r[0]=n.findClose(s(l,0))}),

  e.api("vm_sm_set_sb_by_ptr",l=>{l.r[0]=0}),
  e.api("vm_sm_reset_sb",l=>{l.r[0]=0}),
  e.api("vm_sm_set_sb_for_invoker",l=>{l.r[0]=0}),
  e.api("srand",l=>{e.cRandState=s(l,0)>>>0,l.r[0]=0}),
  e.api("rand",l=>{e.cRandState=(Math.imul(1103515245,e.cRandState)>>>0)+12345>>>0,l.r[0]=e.cRandState>>>16&32767}),
  e.api("strtoi",l=>{let v=s(l,0),m="";try{m=v!==0?t.readCString(v,128):""}catch(Z){m=""}let x=m.replace(/^\s+/,""),k=1;x.startsWith("-")?(k=-1,x=x.slice(1)):x.startsWith("+")&&(x=x.slice(1));let S=/^0x/i.test(x)?16:10;S===16&&(x=x.slice(2));let L=0,G=!1;for(let Z=0;Z<x.length;Z++){let he=Us(x[Z],S);if(he<0)break;G=!0,L=(Math.imul(L,S)>>>0)+he>>>0}l.r[0]=G?(k===-1?-L:L)|0:0}),
  e.api("vm_ascii_to_ucs2",l=>{l.r[0]=e.asciiToUcs2Compat(l)}),
  e.api("vm_gb2312_to_ucs2",l=>{l.r[0]=e.gbToUcs2Compat(l)}),
  e.api("vm_ucs2_to_ascii",l=>{l.r[0]=e.ucs2ToAsciiCompat(l)}),
  e.api("vm_ucs2_to_gb2312",l=>{l.r[0]=e.ucs2ToAsciiCompat(l)}),
  e.api("vm_ucs2_string",l=>{l.r[0]=e.narrowToUcs2Compat(l)}),
  e.api("vm_chset_convert",l=>{l.r[0]=e.charsetConvertCompat(l)}),
  e.api("vm_wstrlen",l=>{let v=s(l,0);if(v===0){l.r[0]=0;return}let m=0;try{for(;m<4096&&t.read16(v+m*2)!==0;)m++}catch(x){m=0}l.r[0]=m});
  /* Audio & MIDI APIs */
  let sendMidi=(arr,loop)=>{if(arr&&arr.length>0){e.midiPlaying=!0;e.midiStartMs=Date.now();self.postMessage({type:"midi",bytes:arr,loop:!!loop});return 0}return-1};
  let sendAudio=(arr,loop)=>{if(arr&&arr.length>0){if(arr.length>=4&&arr[0]===77&&arr[1]===84&&arr[2]===104&&arr[3]===100)return sendMidi(arr,loop);e.audioPlaying=!0;e.audioStartMs=Date.now();self.postMessage({type:"audio",bytes:arr,loop:!!loop});return 0}return-1};

  e.api("vm_midi_play_by_bytes",l=>{let v=s(l,0)>>>0,m=s(l,1)>>>0,x=s(l,2)|0,k=null;try{k=Array.prototype.slice.call(t.readBytes(v,Math.min(m,1048576)))}catch(S){k=null}l.r[0]=sendMidi(k,x!==0)>=0?0:0}),
  e.api("vm_midi_play_by_bytes_ex",l=>{let v=s(l,0)>>>0,m=s(l,1)>>>0,x=s(l,2)|0,k=null;try{k=Array.prototype.slice.call(t.readBytes(v,Math.min(m,1048576)))}catch(S){k=null}l.r[0]=sendMidi(k,x!==0)>=0?0:0}),
  e.api("vm_midi_play",l=>{let p=s(l,0)>>>0,rep=s(l,1)|0;if(p>=1048576&&t.isMapped(p,14)){try{let b=t.readBytes(p,14);if(b[0]===77&&b[1]===84&&b[2]===104&&b[3]===100){let full=Array.prototype.slice.call(t.readBytes(p,65536));sendMidi(full,rep!==0)}}catch(ex){}}l.r[0]=0}),
  e.api("vm_midi_play_ex",l=>{l.r[0]=0}),
  e.api("vm_midi_set_type",l=>{l.r[0]=0}),
  e.api("vm_midi_stop",l=>{e.midiPlaying=!1;self.postMessage({type:"midi-stop"}),l.r[0]=0}),
  e.api("vm_midi_stop_all",l=>{e.midiPlaying=!1;self.postMessage({type:"midi-stop"}),l.r[0]=0}),
  e.api("vm_midi_pause",l=>{self.postMessage({type:"midi-pause"}),l.r[0]=0}),
  e.api("vm_midi_resume",l=>{self.postMessage({type:"midi-resume"}),l.r[0]=0}),
  e.api("vm_midi_get_time",l=>{l.r[0]=e.midiPlaying?(Date.now()-e.midiStartMs|0):0}),

  e.api("vm_audio_play_bytes",l=>{let v=s(l,0)>>>0,m=s(l,1)>>>0,x=null;try{x=Array.prototype.slice.call(t.readBytes(v,Math.min(m,4194304)))}catch(k){x=null}sendAudio(x,!1);l.r[0]=0}),
  e.api("vm_audio_play_bytes_no_block",l=>{let v=s(l,0)>>>0,m=s(l,1)>>>0,x=null;try{x=Array.prototype.slice.call(t.readBytes(v,Math.min(m,4194304)))}catch(k){x=null}sendAudio(x,!1);l.r[0]=0}),
  e.api("vm_audio_play_file",l=>{let data=n.readAll(ee(s(l,0)));l.r[0]=data?sendAudio(Array.prototype.slice.call(data),s(l,1)!==0):-1}),
  e.api("vm_audio_play_file_ex",l=>{let data=n.readAll(ee(s(l,0)));l.r[0]=data?sendAudio(Array.prototype.slice.call(data),s(l,2)!==0):-1}),
  e.api("vm_audio_stop",l=>{e.audioPlaying=!1;self.postMessage({type:"audio-stop"}),l.r[0]=0}),
  e.api("vm_audio_stop_all",l=>{e.audioPlaying=!1;self.postMessage({type:"audio-stop"}),l.r[0]=0}),
  e.api("vm_audio_pause",l=>{self.postMessage({type:"audio-pause"}),l.r[0]=0}),
  e.api("vm_audio_resume",l=>{self.postMessage({type:"audio-resume"}),l.r[0]=0}),
  e.api("vm_audio_get_time",l=>{l.r[0]=e.audioPlaying?(Date.now()-e.audioStartMs|0):0}),
  e.api("vm_audio_is_app_playing",l=>{l.r[0]=(e.audioPlaying||e.midiPlaying)?1:0}),
  e.api("vm_get_volume",l=>{l.r[0]=4});

  for(let l of["vm_audio_duration","vm_audio_bytes_duration","vm_audio_set_volume_type","vm_audio_register_interrupt_callback","vm_audio_clear_interrupt_callback","vm_audio_resume_bg_play","vm_audio_suspend_bg_play","vm_audio_terminate_background_play","vm_set_volume"])e.api(l,v=>{v.r[0]=0});
}

function Us(e,t){let i=e.charCodeAt(0),n=i>=48&&i<=57?i-48:i>=97&&i<=122?i-97+10:i>=65&&i<=90?i-65+10:-1;return n<t?n:-1}
function je(e){return e===-1||e===4294967295?-1:e>=0&&e<=65535?e:-1}
function Xe(e,t,i){let n=e.gfx;if(i<=0)return n.activeLayerHandle===-1?[]:[n.activeLayerHandle];let s=Math.min(i,64);if(s===1&&n.layer(t))return[t];if(!e.mem.isMapped(t,s*4))return n.layer(t)?[t]:[];let r=[];for(let h=0;h<s;h++)r.push(e.mem.read32(t+h*4)|0);return r}
function Se(e){let t=e.length;for(;t>0&&e.charCodeAt(t-1)<32;)t--;return t===e.length?e:e.slice(0,t)}
function fi(e,t,i){let n=Se(e);if(t<=0)return{value:n,maxWidth:Number.MAX_SAFE_INTEGER};let s=i.stringWidth(n);return t<=n.length+1&&t<s?{value:n.slice(0,Math.min(t,n.length)),maxWidth:Number.MAX_SAFE_INTEGER}:{value:n,maxWidth:t}}
function ne(e,t){return t>=0&&t<=65535?t&65535:t>=1048576&&e.isMapped(t,2)?ci(e,t):t&65535}
function ci(e,t){if(!e.isMapped(t,2))return t&65535;let i=e.read16(t);if(e.isMapped(t,4)&&e.read16(t+2)!==0){let n=e.read8(t),s=e.read8(t+1),r=e.read8(t+2),h=e.read8(t+3);if((n===255||n===0)&&(s!==0||r!==0||h!==0))return Y(s,r,h)}return i}
function ai(e,t){if(t.staticBase===null)return;let i=e.mem,n=e.cpu,s=t.staticBase;n.r[9]=s,n.r[13]=68157184;let r=n.r[13]-8|0;i.write32(r,0,!0),i.write32(r+4,16842748,!0),i.write32(s-128,r,!0),i.write32(s-124,e.resolverAddress,!0)}
function Gs(e){let t=e.mem,i=e.cpu,n=805306624,s=i.r[13]-8|0;t.write32(s,0,!0),t.write32(s+4,16842748,!0),t.write32(n-128,s,!0),t.write32(n-124,e.resolverAddress,!0),t.write32(n-120,33554432,!0),t.write32(n-116,50331648,!0),t.write32(n-112,1048576,!0)}

var di=class{
  constructor(e,t,i=2e7){fn_12(this,"eventsDispatched",0),fn_12(this,"timerCallbacks",0),fn_12(this,"warnings",[]),fn_12(this,"createDelivered",!1),fn_12(this,"penDropReported",!1),this.cpu=e,this.rt=t,this.maxInsPerCallback=i}
  dispatchOne(e){var t,i,n,s,r,h,u,o,f,a,c,y,d;let _=this.rt;if(!(_.exitRequested||this.cpu.halted))switch(e.kind){case"system":{let b=_.entryCallback();if(b===0)return;this.cpu.callGuest(b,[(t=e.message)!=null?t:0,(i=e.param)!=null?i:0],this.maxInsPerCallback),this.eventsDispatched++;return}case"timer":{if(!e.callback)return;this.cpu.callGuest(e.callback,[(n=e.timerId)!=null?n:0],this.maxInsPerCallback),this.eventsDispatched++,this.timerCallbacks++;return}case"keyboard":{if(_.keyboardCallback===0)return;this.cpu.callGuest(_.keyboardCallback,[(s=e.eventType)!=null?s:0,(r=e.keyCode)!=null?r:0],this.maxInsPerCallback),this.eventsDispatched++;return}case"pen":{if(_.penCallback===0){this.penDropReported||(this.penDropReported=!0,this.warnings.push("pen events dropped: guest registered no pen callback"));return}this.cpu.callGuest(_.penCallback,[(h=e.eventType)!=null?h:0,(u=e.x)!=null?u:0,(o=e.y)!=null?o:0],this.maxInsPerCallback),this.eventsDispatched++;return}default:{if(!e.callback)return;let b=(f=e.argc)!=null?f:0,p=[(a=e.a0)!=null?a:0,(c=e.a1)!=null?c:0,(y=e.a2)!=null?y:0,(d=e.a3)!=null?d:0].slice(0,b);this.cpu.callGuest(e.callback,p,this.maxInsPerCallback),this.eventsDispatched++}}}
  deliverCreatePaint(){this.createDelivered||this.rt.entryCallback()===0||(this.createDelivered=!0,this.dispatchOne({kind:"system",message:vi,param:0}),this.dispatchOne({kind:"system",message:oi,param:0}))}
  start(e,t=!0,i=0){if(e===0)throw new Error("vm_main/entry address is null");if(!t)return;let n=()=>{this.rt.enqueueDueTimers(),this.deliverCreatePaint();let r=0;for(;r<4&&!this.rt.exitRequested&&!this.cpu.halted;){let h=this.rt.pollEvent();if(!h)break;this.dispatchOne(h),r++}return this.rt.exitRequested||this.cpu.halted},s=i!==0?[i]:[];this.cpu.callGuest(e,s,this.maxInsPerCallback,n,2e5)}
  begin(){if(this.rt.exitRequested)return!1;if(this.rt.hasEntryCallback())this.createDelivered||(this.rt.postSystemEvent(vi,0),this.rt.postSystemEvent(oi,0));else if(this.warnings.push("vm_main returned without vm_reg_sysevt_callback(); no CREATE/PAINT callback can be delivered"),this.rt.timerCount()===0)return!1;return!0}
  pumpOnce(e=4){if(this.rt.exitRequested||this.cpu.halted)return 0;this.rt.enqueueDueTimers(),this.deliverCreatePaint();let t=0;for(;t<e&&!this.rt.exitRequested&&!this.cpu.halted;){let i=this.rt.pollEvent();if(!i)break;this.dispatchOne(i),t++}return t}
  pumpFor(e,t=!1){let i=e>0?Date.now()+e:0,n=e>0?this.rt.nowMs()+e:0,s=!1;for(;!this.rt.exitRequested&&!this.cpu.halted;){if(e>0&&Date.now()>=i){s=!0;break}if(this.pumpOnce()===0){let r=this.rt.msUntilNextTimer();if(r===null)break;if(r>0){if(!t)break;let h=r;if(e>0&&(h=Math.min(h,Math.max(0,n-this.rt.nowMs()))),h<=0){s=!0;break}this.rt.clockOffsetMs+=h;continue}}}return this.stats(s)}
  stats(e=!1){return{eventsDispatched:this.eventsDispatched,timerCallbacks:this.timerCallbacks,timedOut:e,warnings:this.warnings.slice()}}
};

var qs=class{
  constructor(e=2e7,t=4){fn_12(this,"mem",new st),fn_12(this,"rt"),fn_12(this,"loop",null),fn_12(this,"backend","UNKNOWN"),fn_12(this,"kind","UNKNOWN"),fn_12(this,"pkg","OTHER"),fn_12(this,"lcdW",240),fn_12(this,"lcdH",320),fn_12(this,"ramKb",800),fn_12(this,"entry",0),fn_12(this,"booted",!1),fn_12(this,"warnings",[]),fn_12(this,"cpuHook",null),fn_12(this,"currentTags",null),fn_12(this,"apiLogHook",null),this.maxInsPerCallback=e,this.frameBudgetMs=t,this.rt=this.newRuntime(this.mem,"app.vxp")}
  newRuntime(e,t){var i;let n=new cs(e,this.lcdW,this.lcdH);Ws(n),n.rawExecutableName=t,n.vxpTags=this.currentTags,n.onApiLog=this.apiLogHook,n.stubTrace=s=>{this.warnings.push(`stub API called: ${s}`)},n.errorTrace=(s,r)=>{this.warnings.push(`api handler threw: ${r instanceof Error?r.message:String(r)}`)},this.mem=e,this.rt=n,(i=this.cpuHook)==null||i.call(this,n.cpu);return n}
  load(e,t="app.vxp"){this.warnings=[],this.loop=null,this.booted=!1,this.entry=0;let i=Es(e);this.kind=i.kind,this.backend=i.backend,this.currentTags=i.tags?i.tags.map:null;let n=Oe(i.tags);if(this.lcdW=n.w,this.lcdH=n.h,this.ramKb=Pe(i.tags),this.pkg=ge(i.tags,e[0]===127&&e[1]===69,e[0]===120),i.backend==="UNKNOWN")return this.fail(0,i.detail||"Unsupported container: no ELF/RAW ARM found.");try{if(i.backend==="RAW_ARM"){if(i.raw===null)throw new Error("RAW image was not prepared");return this.bootRaw(i.raw,t,!0)}if(i.backend==="FLASH_LITE")return this.fail(0,"Flash Lite SWF is not supported.");if(i.elf===null)throw new Error("ELF image was not prepared");return this.bootElf(i.elf,t)}catch(s){return this.fail(this.entry,`Boot error: ${s instanceof Error?s.message:String(s)}`)}}
  fail(e,t){return this.result(!1,e,t)}
  result(e,t,i){var n,s;let r=this.loop;return{ok:e,backend:this.backend,kind:this.kind,pkg:this.pkg,lcdW:this.lcdW,lcdH:this.lcdH,ramKb:this.ramKb,entry:t,instructions:this.rt.cpu.instructions,frames:this.rt.frames,events:(n=r==null?void 0:r.eventsDispatched)!=null?n:0,timerCallbacks:(s=r==null?void 0:r.timerCallbacks)!=null?s:0,resolved:this.rt.resolvedNames.length,stubbed:this.rt.stubbedNames.length,stubbedNames:this.rt.stubbedNames.slice(0,48),message:i,warnings:this.warnings.slice(0,24)}}
  bootElf(e,t){var i,n;let s=Ts.parse(e),r=new st,h=s.load(r),u=this.newRuntime(r,t),o=u.cpu,f=s.vmResSection();f!==null&&u.installElfVmResources(f.bytes,f.offset);let a=s.applyRelocations(r,h,u);a.length>0&&(this.warnings.push(`unresolved imports (${a.length}): ${a.slice(0,12).join(", ")}`),this.apiLogHook&&a.forEach(nm=>this.apiLogHook("unresolved",nm)));let c=s.installImportResolvers(r,h,u.resolverAddress,u);for(let B of a)u.stubbedNames.includes(B)||u.stubbedNames.push(B);let y=(i=s.definedSymbolAddress("vm_main",h))!=null?i:s.definedSymbolAddress("_vm_main",h),d=y!=null?y:h.entry,_=s.definedSymbolAddress("gcc_entry",h),b=(n=s.sectionAddress(".init_array",h))!=null?n:0,p=Math.floor(s.sectionSize(".init_array")/4),w=y===null&&_===null&&p>0;this.entry=d|0;let M=h.staticBase;M!==null&&(r.write32(M-120,33554432,!0),r.write32(M-116,50331648,!0),r.write32(M-112,1048576,!0));let A=_!==null||w;A?(o.reset(h.entry),ai(u,h),o.callGuest(h.entry,[u.resolverAddress,b,p],this.maxInsPerCallback)):(o.reset(h.entry),ai(u,h));let E=!1;if(!A){u.bootstrapSemihostingExitAsReturn=!0;try{let B=c.length>0?[u.resolverAddress]:[];o.callGuest(h.entry,B,this.maxInsPerCallback),E=!u.exitRequested&&(u.hasEntryCallback()||u.timerCount()>0)}catch(B){this.warnings.push(`ELF entry bootstrap fault: ${B instanceof Error?B.message:String(B)}`)}finally{u.bootstrapSemihostingExitAsReturn=!1}}let z=new di(o,u,this.maxInsPerCallback);this.loop=z,z.start(d,!(E||A),c.length>0?u.resolverAddress:0);let C=z.begin();this.booted=C;for(let B of z.warnings)this.warnings.push(B);s.relocErrors.length>0&&this.warnings.push(`reloc errors (${s.relocErrors.length}): ${s.relocErrors.slice(0,8).join(", ")}`);let R=`bootstrap=${E?"entry":A?"gcc_entry":"vm_main"} sysCb=0x${(u.systemCallback>>>0).toString(16)} keyCb=0x${(u.keyboardCallback>>>0).toString(16)} penCb=0x${(u.penCallback>>>0).toString(16)} timers=${u.timerCount()} slots=${c.length} exit=${u.exitRequested?1:0} halted=${o.halted?1:0}${mi(o)}`;return C?this.result(!0,this.entry,`Booted ELF_ARM: kind=${this.kind} pkg=${this.pkg} lcd=${this.lcdW}x${this.lcdH} entry=0x${(this.entry>>>0).toString(16)} ins=${o.instructions} frames=${u.frames} ${R}`):this.result(!1,this.entry,`ELF_ARM stopped after bootstrap: ${R} ins=${o.instructions} frames=${u.frames}`)}
  bootRaw(e,t,i){var n;let s=(n=e.vmMainOffset)!=null?n:0,r=new st,h=Rt(i?e.code.length+e.initialData.length+4096:e.code.length,4096);r.map(268435456,Math.max(h,4096),!0,!0,!0),r.writeBytes(268435456,e.code,0,e.code.length,!0),i&&e.initialData.length>0&&r.writeBytes(268435456+e.code.length|0,e.initialData,0,e.initialData.length,!0);let u=Math.max(e.initialData.length,e.dataSizeHint),o=Math.max(e.bssSizeHint,16384),f=Rt(256+u+o+16384,4096);r.map(805306368,f,!0,!0,!1),e.initialData.length>0&&r.writeBytes(805306624,e.initialData),r.write32(805306624,805306624,!0);let a=this.newRuntime(r,t);a.installRawResources(e.resources),r.write32(805306624+e.resolverSlotOffset|0,a.resolverAddress,!0);let c=268435456+s|0;this.entry=c;let y=a.cpu,d=!1;if(i)try{y.reset(268435456),y.r[9]=805306624,Gs(a),a.bootstrapSemihostingExitAsReturn=!0;try{y.callGuest(268435456,[],this.maxInsPerCallback)}finally{a.bootstrapSemihostingExitAsReturn=!1}d=!a.exitRequested&&(a.hasEntryCallback()||a.timerCount()>0)}catch(w){this.warnings.push(`RAW ARMCC bootstrap fallback: ${w instanceof Error?w.message:String(w)}`)}finally{a.bootstrapSemihostingExitAsReturn=!1}if(i&&!d)return this.warnings.push("RAW ARMCC bootstrap did not complete; retrying pristine legacy launch"),this.bootRaw(e,t,!1);let _=new di(y,a,this.maxInsPerCallback);this.loop=_,d?_.start(c,!1):(e.initialData.length>0&&r.writeBytes(805306624,e.initialData,0,e.initialData.length,!0),r.write32(805306624,805306624,!0),r.write32(805306624+e.resolverSlotOffset|0,a.resolverAddress,!0),y.reset(c),y.r[9]=805306624,_.start(c,!0));let b=_.begin();this.booted=b;for(let w of _.warnings)this.warnings.push(w);let p=`bootstrap=${d} vmMain=0x${(c>>>0).toString(16)} sysCb=0x${(a.systemCallback>>>0).toString(16)} keyCb=0x${(a.keyboardCallback>>>0).toString(16)} penCb=0x${(a.penCallback>>>0).toString(16)} timers=${a.timerCount()} res=${a.namedResources.length} slot=0x${e.resolverSlotOffset.toString(16)} exit=${a.exitRequested?1:0} halted=${y.halted?1:0}${mi(y)}`;return b?this.result(!0,this.entry,`Booted RAW_ARM: kind=${this.kind} pkg=${this.pkg} lcd=${this.lcdW}x${this.lcdH} ${p} ins=${y.instructions} frames=${a.frames}`):this.result(!1,this.entry,`RAW_ARM stopped after bootstrap: ${p} ins=${y.instructions} frames=${a.frames}`)}
  present(e){var t;(t=this.loop)==null||t.pumpFor(this.frameBudgetMs),this.rt.gfx.toRgba(e)}
  present565(e){var t;(t=this.loop)==null||t.pumpFor(this.frameBudgetMs);let i=this.rt.gfx.fb565;e.set(i.length<=e.length?i:i.subarray(0,e.length))}
  pumpFor(e){var t;(t=this.loop)==null||t.pumpFor(e,!0)}
  key(e,t){this.rt.postKeyboardEvent(e,t)}
  pen(e,t,i){this.rt.postPenEvent(e,t,i)}
  stop(e=0){this.rt.requestExit(e,"host")}
};

function mi(e){let t=e.fault;return t===null?"":` fault=${t.kind}@0x${(t.pc>>>0).toString(16)} ${t.detail}`}
function Zs(e,t){
  let i=null,n=!1,s=null,r=null,h=!1,u=[];
  let o=(c,y)=>{let d=c*y;for(let _=0;_<u.length;_++)if(u[_].length>=d)return u.splice(_,1)[0];return new Uint16Array(d)};
  let f=()=>{
    if(s=null,h||!i||!n)return;
    let c=o(i.lcdW,i.lcdH);i.present565(c);
    let y=i.rt.cpu.fault;
    if(y&&y!==r){r=y;t({type:"log",level:"warn",text:`Guest stopped: ${y.kind}@0x${(y.pc>>>0).toString(16)}${y.detail?" - "+y.detail:""}`})}
    t({type:"frame",px:c,w:i.lcdW,h:i.lcdH,frames:i.rt.frames,fault:y,exit:i.rt.exitReason},[c.buffer]);
    s=setTimeout(f,16);
  };
  let a=()=>{s===null&&!h&&(s=setTimeout(f,0))};
  return{
    handle(c){
      var y,d,_,b,p,w,M,A;
      switch(c.type){
        case"load":{
          Ut=c.charset==="gbk"?"gbk":"auto";
          let E=new Uint8Array((y=c.bytes)!=null?y:new ArrayBuffer(0)),z;
          try{
            i=new e;
            i.apiLogHook=(kind,name)=>{t({type:"api-log",kind,name})};
            r=null;
            z=i.load(E,(d=c.name)!=null?d:"app.vxp");
          }catch(C){
            z={ok:!1,message:"engine error: "+(C&&C.message?C.message:String(C))+(C&&C.stack?" | "+String(C.stack).slice(0,300):"")};
          }
          t({type:"boot",result:z});
          z&&z.ok&&(n=!0,a());
          break;
        }
        case"key":i==null||i.key((_=c.ev)!=null?_:0,(b=c.code)!=null?b:0);break;
        case"pen":i==null||i.pen((p=c.ev)!=null?p:0,(w=c.x)!=null?w:0,(M=c.y)!=null?M:0);break;
        case"input-response":{
          if(i&&i.rt&&i.rt.pendingInputs.has(c.reqId)){
            let cb=i.rt.pendingInputs.get(c.reqId);
            i.rt.pendingInputs.delete(c.reqId);
            let txt=c.ok&&typeof c.text==="string"?c.text:"";
            let ptr=0;
            if(c.ok){
              ptr=i.rt.heap.malloc((txt.length+1)*2);
              if(ptr!==0)i.rt.writeUcs2(ptr,txt);
            }
            i.rt.postGuestCallback(cb,c.ok?1:0,ptr);
          }
          break;
        }
        case"running":n=!!c.value,n&&a();break;
        case"recycle":c.px&&u.push(c.px);break;
        case"stop":i==null||i.stop((A=c.code)!=null?A:0);break;
        default:break;
      }
    },
    dispose(){h=!0,n=!1,s!==null&&clearTimeout(s),s=null,i=null,u.length=0}
  };
}
var bt=self,Ks=Zs(qs,(e,t)=>bt.postMessage(e,t));
bt.onmessage=e=>Ks.handle(e.data),bt.postMessage({type:"ready"});
})();