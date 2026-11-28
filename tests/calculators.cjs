const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('docs/index.html','utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(code); // Parse the entire application, including initialization.
const fields={};const field=id=>fields[id]??=( {value:'',style:{},innerHTML:'',textContent:'',getContext(){return {}}} );
const context={console,Math,Number,Array,Chart:class {destroy(){}},document:{getElementById:field,querySelectorAll(){return Object.entries(fields).filter(([k])=>/^sw_e\d+$/.test(k)).map(([,v])=>v)}},window:{}};
context.window=context;vm.createContext(context);
vm.runInContext(code.slice(0,code.indexOf('// INIT')),context);
function set(values){for(const [id,v] of Object.entries(values))field(id).value=String(v)}
function output(fn,id){vm.runInContext(fn+'()',context);return field(id).innerHTML}
set({bpa_rn:120,bpa_div:30,bpa_n:20000,bpa_cours:48});
let result=output('calcBPA','res-bpa');for(const expected of ['6.00 €','1.50 €','3.13%','8.0x'])assert.ok(result.includes(expected),expected);
set({vc_W:1000000,vc_mu:0.1,vc_sigma:1,vc_conf:1.6449,vc_N:10});
result=output('calcVaR','res-vc');assert.ok(result.includes('42016 €'),result);
set({hs_N:500,hs_W:2000000,hs_pertes:'85000,74500,70000,68500,66000'});
result=output('calcHistSim','res-hs');assert.ok(result.includes('66000 €'));assert.ok(result.includes('Non disponible'));
set({hs_pertes:'85000,74500'});result=output('calcHistSim','res-hs');assert.ok(!result.includes('74500 €'));assert.ok(result.includes('Non disponible'));
set({hs_N:20,hs_pertes:'0'});assert.ok(output('calcHistSim','res-hs').includes('0 €'));
set({sw_nb:2,sw_P:1,sw_tf:3,sw_e1:4,sw_e2:2});result=output('calcSwap','res-swap');assert.ok(result.includes('0.0050 M€'));assert.ok(result.includes('-0.0050 M€'));
set({pf_Rp:8,pf_sig:10,pf_beta:1,pf_Rf:2,pf_Rm:6});result=output('calcPerf','res-pf');for(const v of ['0.6000','6.0000','2.0000%'])assert.ok(result.includes(v));
vm.runInContext(code.slice(code.indexOf('function guardCalculator'),code.indexOf('function openLocation')),context);
set({bpa_n:0});vm.runInContext('calcBPA()',context);assert.ok(field('res-bpa').textContent.includes('Vérifiez'));
console.log('OK: BPA/DPA/PER, VaR with drift, historical ranks and missing losses, swap signs, performance ratios, invalid denominator; full JavaScript parsed.');
