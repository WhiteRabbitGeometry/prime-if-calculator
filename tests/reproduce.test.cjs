'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const engine=html.match(/<script id="engine" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const ui=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context=vm.createContext({Date,document:{createElement:()=>({})}});
const call=code=>vm.runInContext(code,context);
vm.runInContext(engine,context);
const init=ui.indexOf('wireLab();fourWire();');
assert.ok(init>0,'UI startup marker exists');
vm.runInContext(ui.slice(0,init),context);
const compute=(p,m)=>call('compute('+JSON.stringify(String(p))+','+m+')');

// Independent implementation for the finite test range.
function sieve(limit){
  const spf=new Uint32Array(limit+1);
  for(let p=2;p<=limit;p++)if(!spf[p]){
    spf[p]=p;
    if(p*p<=limit)for(let j=p*p;j<=limit;j+=p)if(!spf[j])spf[j]=p;
  }
  return spf;
}
const SPF=sieve(100001);
function factorSmall(n,map){
  while(n>1){let p=SPF[n];if(!p)throw Error('Out of reference range');map.set(p,(map.get(p)||0)+1);n/=p}
}
function refKernel(p,m){
  const map=new Map();
  factorSmall(p-1,map);factorSmall(p+1,map);
  let F=1n;
  for(const [l,e] of map)F*=BigInt(l)**BigInt(e%m);
  return String(F);
}
function trialPrime(n){
  if(!Number.isSafeInteger(n)||n<2)return false;
  for(let d=2;d*d<=n;d++)if(n%d===0)return false;
  return true;
}

test('all embedded JavaScript parses',()=>{assert.doesNotThrow(()=>new vm.Script(engine));assert.doesNotThrow(()=>new vm.Script(ui))});
test('exact reference examples and composite-domain collision',()=>{
  for(const [p,F] of [[2,3],[3,8],[7,48],[17,288],[31,15],[97,147],[577,5202]]){
    let r=compute(p,6);assert.equal(r.F,String(F));assert.equal(r.isPrime,true);
    assert.equal(BigInt(r.F)*BigInt(r.A)**6n,BigInt(r.n));
  }
  assert.equal(compute(4,6).F,compute(31,6).F);
  assert.equal(compute(4,6).isPrime,false);
});
test('sharpness witnesses: all m below six',()=>{
  for(const [m,p,q,F] of [[2,2,7,3],[3,2,5,3],[4,2,7,3],[5,74731,1164941,5584722360]]){
    assert.ok(trialPrime(p)&&trialPrime(q));
    assert.equal(compute(p,m).F,String(F));assert.equal(compute(q,m).F,String(F));
  }
});
test('independent bounded comparison of browser engine for 1,999 inputs',()=>{
  for(let p=2;p<=2000;p++){
    const m=2+p%19,r=compute(p,m);
    assert.equal(r.F,refKernel(p,m),'p='+p+', m='+m);
    assert.equal(r.isPrime,SPF[p]===p);
    assert.equal(BigInt(r.F)*BigInt(r.A)**BigInt(m),BigInt(p)**2n-1n);
  }
});
test('independent sieve scan: primes through 100,000, m=4 and even m from 6 to 20',()=>{
  let count=0,seen=new Map(Array.from({length:9},(_,i)=>[4+2*i,new Map()])),collisions=[];
  for(let p=2;p<=100000;p++)if(SPF[p]===p){
    count++;
    for(const [m,table] of seen){
      let F=refKernel(p,m);
      if(table.has(F))collisions.push([m,table.get(F),p]);
      else table.set(F,p);
    }
  }
  assert.equal(count,9592);
  assert.deepEqual(collisions,[[4,2,7]]);
});
test('unsigned 64-bit range boundary and invalid inputs',()=>{
  assert.equal(compute('18446744073709551557',6).isPrime,true);
  let r=compute('18446744073709551615',6);assert.equal(r.isPrime,false);
  assert.equal(BigInt(r.F)*BigInt(r.A)**6n,BigInt(r.n));
  assert.throws(()=>compute('18446744073709551616',6));
  assert.throws(()=>compute('1',6));assert.throws(()=>compute('17',1));
  assert.throws(()=>compute('17',1001));assert.throws(()=>compute('17.5',6));
});
test('CRT optical residue channels reconstruct every supported modulus',()=>{
  assert.equal(call('(()=>{for(let m=2;m<=1000;m++){let qs=primePowerLenses(m);for(let e=0;e<128;e++)if(residueJoin(e,qs,m)!==e%m)return false}return true})()'),true);
});
test('17-light geometry: calibrated count changes with resolution',()=>{
  const r=call('(()=>{let s=labSamples(17,.55,13),r=labInterval(s,288);return [labMeasure(s,1).full, labMeasure(s,r.mid).full,labMeasure(s,r.mid).max,labMeasure(labSamples(33,.55,13),r.mid).full]})()');
  assert.deepEqual(Array.from(r),[45,288,17,1085]);
});
test('finite-field complex has 288 unique nonzero points and phases',()=>{
  const r=call('(()=>{let phases=new Set(fieldPoints.map((p,k)=>(k%32)+","+(k%9)));let end=fieldMul(fieldPoints[287],[1,2]);return [fieldLookup.size,fieldLookup.has("0,0"),phases.size,end.join(","),fieldPoints.filter((_,k)=>k%32===0).length,fieldPoints.filter((_,k)=>k%9===0).length]})()');
  assert.deepEqual(Array.from(r),[288,false,288,'1,0',9,32]);
});
test('4D atlas: exhaustive coordinate round trips at all selectable prime sizes',()=>{
  const result=call('(()=>{let sizes=[2,3,5,7,11,13,17,19,23,29,31],count=0;for(let p of sizes){let seen=new Set();for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++)for(let w=0;w<p;w++){let q=[x,y,z,w],uv=fourPixel(...q,p);if(fourDecode(...uv,p).join()!==q.join())throw Error("4D coordinate mismatch");seen.add(uv.join());count++}if(seen.size!==p**4)throw Error("4D cardinality mismatch")}return count})()');
  assert.equal(result,[2,3,5,7,11,13,17,19,23,29,31].reduce((n,p)=>n+p**4,0));
});
test('4D projection ambiguity and PIF are distinct quantities',()=>{
  let r=call('[fourCounts(17,false,false).candidates,fourCounts(17,true,false).candidates,fourCounts(17,false,true).candidates,fourCounts(17,true,true).candidates,fourCounts(17,true,true).nonzero,fourKernel(17),fourKernel(31)]');
  assert.deepEqual(Array.from(r),[83521,289,289,1,288,288,15]);
});

test('bounded inverse reconstructs the recorded 278 valid fingerprints',()=>{
  const csv=fs.readFileSync(path.join(__dirname,'..','research','inverse','results.csv'),'utf8').trim().split(/\r?\n/);
  const columns=csv.shift().split(',');assert.equal(csv.length,278);
  for(const line of csv){let row=Object.fromEntries(line.split(',').map((v,i)=>[columns[i],v]));let r=call('inverseCompute('+JSON.stringify(row.F)+',"18446744073709551615",6)');assert.equal(r.p,row.p);assert.equal(r.A,row.A);assert.equal(r.checks,Number(row.checks))}
});
test('inverse negative control, finite bounds, and composite roots',()=>{
  const r=call('inverseCompute("2","18446744073709551615",6)');
  assert.equal(r.p,null);assert.equal(r.reason,'exhausted');assert.equal(r.checks,123924);
  assert.equal(call('inverseCompute("147","96",6)').p,null);
  assert.equal(call('inverseCompute("147","97",6)').p,'97');
  assert.equal(call('inverseCompute("15","18446744073709551615",6)').composites,1);
  assert.equal(call('inverseCompute("4","18446744073709551615",6)').reason,'square_F_impossible');
  assert.throws(()=>call('inverseCompute("147","18446744073709551615",5)'));
});
test('forward verification independently checks canonical status',()=>{
  assert.equal(call('engineDispatch({action:"verifyInverse",p:"97",F:"147",m:6})').match,true);
  // A noncanonical F=960 admits p=31 when A=1, but it is not PIF(31).
  assert.equal(call('inverseCompute("960","18446744073709551615",6)').p,'31');
  const r=call('engineDispatch({action:"verifyInverse",p:"31",F:"960",m:6})');
  assert.equal(r.match,false);assert.equal(r.actualF,'15');
});

test('variable light geometry, single and two sources, and maximum overlap',()=>{
  for(const N of [1,2,7,17,97,256]){
    const r=call(`(()=>{let s=labSamples(17,.55,13,${N}),m=labMeasure(s,1);return [s.lights.length,m.hist.length,m.hist.reduce((a,b)=>a+b,0),m.max,m.full]})()`);
    assert.equal(r[0],N);assert.equal(r[1],N+1);assert.equal(r[2],289);assert.ok(r[3]<=N);
  }
  assert.equal(call('labCountFor(18446744073709551615n)'),256);
});
test('homeostatic animation stays within bounds and rotates slowly',()=>{
  const r=call('(()=>{let b={spread:.55,radius:.5,rotation:13},vs=Array.from({length:500},(_,i)=>labMotion(b,i/5));return [Math.min(...vs.map(v=>v.spread)),Math.max(...vs.map(v=>v.spread)),Math.min(...vs.map(v=>v.radius)),Math.max(...vs.map(v=>v.radius)),labMotion(b,1).rotation]})()');
  assert.ok(r[0]>=.47-1e-10&&r[1]<=.63+1e-10&&r[2]>=.44-1e-10&&r[3]<=.56+1e-10);assert.equal(r[4],15);
});
test('generalized field verifies all nonzero elements and CRT phases',()=>{
  for(let p=2;p<=127;p++)if(trialPrime(p)){
    const r=call(`(()=>{let f=fieldModel(${p});return [f.lookup.size,f.lookup.has('0,0'),f.left*f.right,new Set(f.points.map((_,k)=>(k%f.left)+','+(k%f.right))).size]})()`);
    assert.deepEqual(Array.from(r),[p*p-1,false,p*p-1,p*p-1]);
  }
});

test('linked interface handlers prefill without inverse execution and support independent controls',()=>{
  const defaults={fourP:'17',fourX:'4',fourY:'7',fourZ:'11',fourW:'13',labGrid:'17',labSpread:'.55',labRadius:'.5',labRotate:'13',shadowLayer:'outlines',individualLight:'0',labLights:'17',fieldIndex:'97',invBound:'18446744073709551615'};
  const noop=()=>{};
  const ctx=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(t,k)=>k in t?t[k]:noop});
  const nodes=new Map();
  const elem=id=>{if(!nodes.has(id))nodes.set(id,{value:defaults[id]||'',hidden:false,disabled:false,width:340,textContent:'',innerHTML:'',dataset:{},classList:{toggle:noop},setAttribute:noop,addEventListener:noop,querySelectorAll:()=>[],getContext:()=>ctx});return nodes.get(id)};
  context.document={getElementById:elem,querySelector:elem,querySelectorAll:()=>[],createElement:()=>elem('buffer')};
  call('fourBuffer=document.createElement("canvas");wireLab();fourWire();wireInverse();');
  call('report({a:compute("2",6),b:null,m:6})');
  assert.equal(elem('invF').value,'3');assert.equal(elem('invM').value,6);assert.equal(elem('invResult').hidden,true);assert.equal(call('inverseLast'),null);
  assert.equal(elem('fourP').value,'2');assert.equal(elem('fourTotal').textContent,'16');
  assert.equal(elem('labLights').value,'2');assert.equal(elem('shadowLayer').value,'outlines');assert.match(elem('labMax').textContent,/\/ 2$/);
  assert.equal(call('activeField.order'),3);
  call('setLabCount("7")');assert.equal(elem('fourP').value,'2');assert.equal(elem('invF').value,'3');assert.match(elem('labMax').textContent,/\/ 7$/);
  call('report({a:compute("31",6),b:compute("7",6),m:6})');
  assert.equal(elem('invF').value,'15');assert.equal(elem('fourP').value,'31');assert.equal(elem('labLights').value,'31');assert.equal(elem('fourPIF').textContent,'15');assert.equal(elem('invResult').hidden,true);
  call('report({a:compute("97",6),b:null,m:6})');assert.equal(elem('fourTotal').textContent,'88,529,281');assert.equal(elem('fourPIF').textContent,'147');assert.equal(call('activeField.order'),9408);
  call('report({a:compute("521",6),b:null,m:6})');assert.equal(elem('fourP').value,'521');assert.equal(elem('fourStage').hidden,true);assert.match(elem('labScope').textContent,/256-light preview/);assert.equal(elem('fieldUnavailable').hidden,false);
  call('report({a:compute("4",6),b:null,m:6})');assert.equal(elem('fourTotal').textContent,'256');assert.equal(call('activeField'),null);
  call('report({a:compute("17",4),b:null,m:4})');assert.equal(elem('invM').value,4);assert.equal(elem('invSubmit').disabled,true);assert.equal(elem('fourPIF').textContent,'18');
  call('report({a:compute("2",6),b:null,m:6})');assert.equal(elem('invSubmit').disabled,false);assert.equal(elem('invF').value,'3');assert.equal(elem('invResult').hidden,true);
});

test('prime shadows of 7 are 6 and 8; composite 6 has midpoint shadows 5 and 7',()=>{
  for(const [p,L,R,N,F,count] of [[7,6,8,48,48,10],[6,5,7,35,35,4],[19,18,20,360,360,24],[31,30,32,960,15,28]]){
    let r=call(`primeShadowModel(compute("${p}",6))`);
    assert.equal(r.left,BigInt(L));assert.equal(r.right,BigInt(R));assert.equal(r.n,BigInt(N));assert.equal(r.F,BigInt(F));assert.equal(r.count,BigInt(count));
    assert.equal(r.divisors[Number(r.half)-1],r.left);assert.equal(r.divisors[Number(r.half)],r.right);
  }
});
test('central divisor ranks and midpoint for integers through 10,000',()=>{
  assert.equal(call('(()=>{for(let p=2;p<=10000;p++){let v=primeShadowModel(compute(String(p),6));if(v.left*v.right!==v.n||(v.left+v.right)/2n!==BigInt(p)||v.divisors.length!==Number(v.count))return false}return true})()'),true);
});
test('exact 64-bit shadow reconstruction and large-list rendering guard',()=>{
  let r=call('primeShadowModel(compute("18446744073709551557",6))');
  assert.equal(r.left,18446744073709551556n);assert.equal(r.right,18446744073709551558n);assert.equal(r.left*r.right,r.n);
  let big=call('primeShadowModel(compute("963761198401",6))');
  assert.equal(big.left,963761198400n);assert.equal(big.right,963761198402n);
  // The closed-form rank and central pair remain available regardless of enumeration.
  assert.equal(big.half*2n,big.count);if(big.count>50000n){assert.equal(big.divisors,null)}else{assert.equal(big.divisors.length,Number(big.count))}
});
test('prime shadows panel uses first and second inputs and explains reduced fingerprint',()=>{
  call('report({a:compute("7",6),b:compute("6",6),m:6})');
  const dom=context.document.getElementById('primeShadows');
  assert.equal(dom.hidden,false);assert.match(dom.innerHTML,/Central factors #5 and #6 of 10/);assert.match(dom.innerHTML,/\(6 \+ 8\) ÷ 2 = 7/);assert.match(dom.innerHTML,/\(5 \+ 7\) ÷ 2 = 6/);
  assert.equal(context.document.getElementById('invF').value,'48');
  call('report({a:compute("31",6),b:null,m:6})');assert.match(dom.innerHTML,/fingerprint is smaller than the full shadow product/);
  assert.match(dom.innerHTML,/30 × 32 = 960/);assert.match(dom.innerHTML,/2<sup>6<\/sup> × 15 = 960/);
  call('inverseReport(inverseCompute("48","18446744073709551615",6))');assert.match(context.document.getElementById('invResult').innerHTML,/Recovered prime shadows: 6 and 8/);
});
