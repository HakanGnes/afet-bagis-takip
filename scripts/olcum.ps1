# BBG664 · Windows PowerShell 7 / Node.js 24
# İki kaynak ağacını ayrı kopyalarda aynı yerel araçlarla karşılaştırır.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$AKaynak,
    [Parameter(Mandatory)][string]$AracDizini,
    [ValidatePattern('^olcum-AB-\d{8}-\d{6}$')]
    [string]$CiktiAdi = ('olcum-AB-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
)
$ErrorActionPreference = 'Stop'
$proje = Split-Path -Parent $PSScriptRoot
$sonuc = Join-Path $proje $CiktiAdi
$kaynak = (Resolve-Path -LiteralPath $AKaynak).Path
$arac = (Resolve-Path -LiteralPath $AracDizini).Path
if (!(Test-Path -LiteralPath "$proje\web\node_modules\viem\package.json")) {
    throw 'Önce web bağımlılıklarını npm.cmd --prefix web ci ile kurun.'
}
if (!(Test-Path -LiteralPath $sonuc)) {
    New-Item -Path $sonuc -ItemType Directory | Out-Null
}
$program = Join-Path $sonuc 'olcum.mjs'
if (Test-Path -LiteralPath $program) { throw 'Yeni bir ölçüm klasörü seçin.' }
$yerelMakbuzlar = @'
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, cpSync } from "node:fs";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { createServer } from "node:net";
import { resolve, join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
const [root, sourceA, tools, psVersion] = process.argv.slice(2);
const out = import.meta.dirname;
const require = createRequire(join(root, "web/package.json"));
const { keccak256, toHex, parseEther, formatEther, encodeDeployData, encodeFunctionData, decodeFunctionResult } = require("viem");
const read = file => readFileSync(file, "utf8");
const load = file => JSON.parse(read(file));
const save = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
const sha = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const exe = name => join(tools, name + ".exe");
const env = { ...process.env, PATH: tools + ";" + process.env.SystemRoot + "\\System32",
  FOUNDRY_OFFLINE:"true", FOUNDRY_AUTO_DETECT_REMAPPINGS:"false", FOUNDRY_FFI:"false",
  FOUNDRY_TEST:"contracts", FOUNDRY_LIBS:"[]", FOUNDRY_DISABLE_NIGHTLY_WARNING:"1", NO_COLOR:"1" };
const versions = { node:process.version, powershell:psVersion, viem:require("viem/package.json").version,
  platform:process.platform + "-" + process.arch, forgeStdSource:"forge-std-1.17.0/src" };
for (const name of ["forge","solc","anvil","cast"]) {
  const v = spawnSync(exe(name), ["--version"], { env, cwd:out, windowsHide:true, encoding:"utf8" });
  assert.equal(v.status, 0, v.error?.message || v.stderr);
  versions[name] = { version:v.stdout.trim(), sha256:sha(exe(name)) };
}
assert.match(versions.solc.version,/0\.8\.34\+/);
save(join(out,"araclar.json"),versions);

function compile(version, profile) {
  const cwd = join(out,version), dir = join(cwd,profile);
  mkdirSync(dir,{recursive:true});
  const file = "YardimKampanyasi";
  const testSource = read(join(cwd,"contracts",file+".t.sol"));
  const sourceTests = [...testSource.matchAll(/function\s+(test\w+)\s*\(/g)].map(m=>m[1]).sort();
  const optimized = profile==="production";
  const args = ["test","--root",cwd,"--offline","--no-auto-detect","--contracts","contracts",
    "--use",exe("solc"),"--evm-version","osaka","--optimize",String(optimized),"--optimizer-runs","200",
    "--remappings","forge-std/=lib/forge-std/src/","--out",profile+"/artifacts",
    "--cache-path",profile+"/derleme-cache","--gas-report"];
  const cmd = { cwd, executable:exe("forge"), args, versions, sourceTests };
  save(join(dir,"komut.json"),cmd);
  const run = spawnSync(cmd.executable,args,{env,cwd,encoding:"utf8",windowsHide:true,maxBuffer:16*1024*1024});
  const log = (run.stdout || "") + (run.stderr || "") + (run.error?.message || "");
  writeFileSync(join(dir,"test.log"),log);
  const passed = [...log.matchAll(/\[PASS\]\s+(test\w+)\(/g)].map(m=>m[1]).sort();
  const counts = /([0-9]+) tests? passed, ([0-9]+) failed, ([0-9]+) skipped/.exec(log);
  save(join(dir,"testler.json"),{sourceTests, passed, failed:counts?Number(counts[2]):null, skipped:counts?Number(counts[3]):null});
  assert.equal(run.status,0,log.slice(-1800));
  assert(counts && Number(counts[1])===passed.length && Number(counts[2])+Number(counts[3])===0 && passed.length>0);
  assert.deepEqual(passed,sourceTests);
  const artifact = load(join(dir,"artifacts",file+".sol",file+".json"));
  const { compiler, settings } = artifact.metadata;
  assert.match(compiler.version,/^0\.8\.34\+/);
  assert.equal(settings.evmVersion,"osaka");
  assert.equal(settings.optimizer.enabled,optimized);
  assert.equal(settings.optimizer.runs,200);
  const code = { abi:artifact.abi, bytecode:artifact.bytecode.object, deployedBytecode:artifact.deployedBytecode.object };
  assert.equal(code.abi.some(x=>x.name==="planiKesinlestir"),version==="B");
  const size = { creationBytes:(code.bytecode.length-2)/2, runtimeBytes:(code.deployedBytecode.length-2)/2 };
  save(join(dir,"derleme.json"), { compiler, settings, ...size, eip170Limit:24576, eip170Fits:size.runtimeBytes<=24576 });
  save(join(dir,file+".json"),code);
  console.log(version,profile,passed.length,"test başarılı",size);
  return {dir,code,size,tests:passed.length};
}

// Her profil ve sürüm ayrı bir Anvil süreci kullanır. Yalnızca geri döngü adresine bağlanılır.
async function localChain(work) {
  const probe=createServer();
  await new Promise((ok,fail)=>probe.once("error",fail).listen(0,"127.0.0.1",ok));
  const port=probe.address().port;
  await new Promise(ok=>probe.close(ok));
  const args=["--host","127.0.0.1","--port",String(port),"--chain-id","31337","--hardfork","osaka",
    "--timestamp","1800000000","--no-cors","--quiet"];
  save(join(work.dir,"ag.json"),{executable:exe("anvil"),args});
  const child=spawn(exe("anvil"),args,{env,cwd:work.dir,windowsHide:true,stdio:["ignore","ignore","pipe"]});
  let error="",id=0;
  child.stderr.on("data",s=>error+=s);
  async function rpc(method,params=[]) {
    const r=await fetch("http://127.0.0.1:"+port,{method:"POST",redirect:"error",signal:AbortSignal.timeout(10000),
      headers:{"Content-Type":"application/json"},body:JSON.stringify({id:++id,jsonrpc:"2.0",method,params})});
    const payload=await r.json();
    if (payload.error) throw Error(method+" "+JSON.stringify(payload.error));
    return payload.result;
  }
  try {
    let ready=false;
    for (let i=0;i<100 && child.exitCode===null;i++) {
      try { ready=Number(await rpc("eth_chainId"))===31337; if(ready) break; } catch {}
      await wait(60);
    }
    assert(ready && child.exitCode===null,error || "Anvil başlatılamadı");
    assert.match(await rpc("web3_clientVersion"),/anvil/i);
    assert.equal(Number(await rpc("eth_blockNumber")),0);
    return await measure(work,rpc);
  } finally { if (child.exitCode===null) child.kill(); }
}
async function measure({dir,code},rpc) {
  const {abi,bytecode,deployedBytecode}=code;
  const [m,a,b,c,t,d,e]=await rpc("eth_accounts");
  const wallets=[a,b,c];
  const updated=abi.some(x=>x.name==="planiKesinlestir");
  const codes=updated ? [..."ABCDEFGH"].map(x=>"K7X2-92QM-4TB3-X8M"+x) : Array(8).fill("K7X-92QM-4TB3");
  const family=keccak256(toHex(updated ? "aile-1" : codes[0]));
  const registration=updated ? [family,codes.map(x=>keccak256(toHex(x)))] : [family];
  const proof=keccak256(toHex("Ornek icerik A"));
  const eth=parseEther("1"), samples=new Map(), receipts=[];
  let trial, scenario;
  async function receipt(label,tx) {
    const hash=await rpc("eth_sendTransaction",[{...tx,gas:"0xe4e1c0"}]);
    let r;
    for(let i=0;!r && i<100;i++) {
      r=await rpc("eth_getTransactionReceipt",[hash]);
      if(!r) await wait(40);
    }
    assert(r?.status==="0x1" && r.transactionHash===hash,"Başarısız işlem "+label+" "+hash);
    receipts.push({trial,scenario,label,tx,receipt:r});
    if (label) {
      if(!samples.has(label)) samples.set(label,[]);
      samples.get(label).push(Number(r.gasUsed));
    }
    return r;
  }
  async function fresh(label) {
    const r=await receipt(label,{from:m,data:encodeDeployData({abi,bytecode,args:[wallets,t,60n]})});
    const to=r.contractAddress;
    assert(to);
    assert.equal(await rpc("eth_getCode",[to,"latest"]),deployedBytecode);
    const tx=(from,functionName,args=[],label=functionName,value=0n)=>receipt(label,{
      from,to,data:encodeFunctionData({abi,functionName,args}),value:toHex(value)});
    tx.read=async(functionName,args=[])=>decodeFunctionResult({abi,functionName,data:await rpc("eth_call",[
      {to,data:encodeFunctionData({abi,functionName,args})},"latest"])});
    return tx;
  }
  async function openPlan(tx,record) {
    if(!updated) return;
    await tx(m,"planiKesinlestir",[],record ? "planiKesinlestir" : null);
    for(const [i,w] of wallets.entries()) await tx(w,"katilimiKabulEt",[],record ? "katilimiKabulEt "+(i+1) : null);
  }
  for(trial=1;trial<=3;trial++) {
    scenario="kampanya";
    const tx=await fresh("deploy");
    await tx(m,"asamaEkle",["Battaniye satin alma",eth],"asamaEkle ilk");
    await tx(m,"asamaEkle",["Bolgeye sevkiyat",eth/2n],"asamaEkle ikinci");
    await openPlan(tx,true);
    await tx(d,"bagisYap",[],"bagisYap ilk",eth);
    await tx(e,"bagisYap",[],"bagisYap ikinci",eth);
    await tx(a,"onayla",[0n,proof],"onayla ilk");
    assert.equal(await tx.read("bakiye"),2n*eth);
    await tx(b,"onayla",[0n,proof],"onayla ikinci + odeme");
    assert.equal(await tx.read("siradakiAsama"),1n);
    assert.equal(await tx.read("bakiye"),eth);
    await tx(a,"aileKaydet",registration);
    await tx(a,"talepOlustur",[family,0,2n,2]);
    await tx(b,"talepDogrula",[0n]);
    await tx(c,"teslimOnayla",[codes[0],0n]);
    await rpc("evm_increaseTime",[3660]);
    await rpc("evm_mine");
    await tx(d,"iadeAl",[],"iadeAl ilk");
    assert.equal(await tx.read("bakiye"),eth/2n);
    await tx(e,"iadeAl",[],"iadeAl ikinci");
    assert.equal(await tx.read("bakiye"),0n);
    // Toplu ve tekil karşılaştırmalar ayrı, eşdeğer yeni kampanyalar kullanır.
    for (const batch of [true,false]) {
      scenario=batch?"toplu":"tekil";
      const run=await fresh(null);
      await openPlan(run,false);
      await run(a,"aileKaydet",registration,null);
      const cat=[0,1,2,3,4,5], ids=cat.map(BigInt);
      const qty=[1n,2n,3n,4n,5n,6n], urg=[1,2,3,1,2,3];
      if(batch) {
        await run(a,"talepleriOlustur",[family,cat,qty,urg],"talepleriOlustur x6");
        await run(b,"talepleriDogrula",[ids],"talepleriDogrula x6");
        await run(c,"teslimleriOnayla",[codes[0],ids.slice(0,3)],"teslimleriOnayla x3");
      } else {
        for(const i of cat) await run(a,"talepOlustur",[family,i,qty[i],urg[i]],"tekil talep "+i);
        for(const i of ids) await run(b,"talepDogrula",[i],"tekil dogrulama "+i);
        for(const i of ids.slice(0,3)) await run(c,"teslimOnayla",[codes[Number(i)],i],"tekil teslim "+i);
      }
      assert.deepEqual(await run.read("ihtiyacTablosu"),[0n,0n,0n,1n,1n,1n]);
      if(updated) assert.equal(await run.read("toplamTeslim"),batch?1n:3n);
    }
  }
  save(join(dir,"makbuzlar.json"),receipts);
  const gas={};
  for(const [label,values] of samples) {
    assert.equal(values.length,3);
    const median=[...values].sort((a,b)=>a-b)[1];
    gas[label]={values,median,ethAtAssumed1Gwei:formatEther(BigInt(median)*1000000000n)};
  }
  const cost=key=>gas[key].median;
  const cycle=["aileKaydet","talepOlustur","talepDogrula","teslimOnayla"].reduce((sum,k)=>sum+cost(k),0);
  const savings={};
  for(const [label,prefix,n] of [["talepleriOlustur x6","tekil talep ",6],["talepleriDogrula x6","tekil dogrulama ",6],["teslimleriOnayla x3","tekil teslim ",3]]) {
    const separate=Array.from({length:n},(_,i)=>cost(prefix+i)).reduce((a,b)=>a+b,0);
    savings[label]={separate,batch:cost(label),percent:100*(1-cost(label)/separate)};
  }
  const result={receiptCount:receipts.length,gas,cycle,linearEstimate500:500*cycle,savings};
  save(join(dir,"gas.json"),result);
  return result;
}
const results={};
for (const version of ["A","B"]) {
  const dest=join(out,version);
  mkdirSync(join(dest,"contracts"),{recursive:true});
  for(const name of ["YardimKampanyasi.sol","YardimKampanyasi.t.sol"]) {
    const src=join(version==="A"?sourceA:root,"contracts",name);
    const copy=join(dest,"contracts",name);
    if(!existsSync(copy)) copyFileSync(src,copy);
    assert.equal(sha(src),sha(copy));
  }
  cpSync(join(tools,versions.forgeStdSource),join(dest,"lib/forge-std/src"),{recursive:true,force:false,errorOnExist:true});
  results[version]={};
  for(const profile of ["default","production"]) {
    const work=compile(version,profile);
    const gas=await localChain(work);
    results[version][profile]={...work.size,tests:work.tests,...gas};
    console.log(version,profile,gas.receiptCount,"başarılı makbuz, tek aile",gas.cycle);
  }
}
const comparison={};
for(const profile of ["default","production"]) {
  const a=results.A[profile],b=results.B[profile],rows={};
  const compare=(A,B)=>({A:A??"uygulanamaz",B,changePercent:A===undefined?null:100*(B-A)/A});
  for(const [key,{median}] of Object.entries(b.gas)) rows[key]=compare(a.gas[key]?.median,median);
  for(const key of ["cycle","linearEstimate500","creationBytes","runtimeBytes"]) rows[key]=compare(a[key],b[key]);
  comparison[profile]=rows;
}
save(join(out,"karsilastirma.json"),comparison);
save(join(out,"ozet.json"),results);
'@
Set-Content -LiteralPath $program -Value $yerelMakbuzlar -Encoding utf8
Copy-Item -LiteralPath $PSCommandPath -Destination (Join-Path $sonuc 'olcum.ps1')
& node.exe $program $proje $kaynak $arac $PSVersionTable.PSVersion.ToString() 2>&1 |
    Tee-Object -FilePath (Join-Path $sonuc 'olcum.log')
if ($LASTEXITCODE -ne 0) { throw 'Ölçüm tamamlanamadı. olcum.log dosyasını inceleyin.' }
Write-Host "Çıktı klasörü $sonuc"
