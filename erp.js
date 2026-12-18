/* D’Baby Salva · ERP v2 — se carga desde admin.html y usa su sesión de Supabase (sb). */
(()=>{
const COMPRA='Compra de mercadería';
const E={sec:'resumen',per:'7d',mk:'venta',mes:new Date().toLocaleDateString('sv').slice(0,7),cart:[],q:'',pay:'Efectivo',V:[],S:[],P:[],L:[],W:[],po:null};
const m=n=>'S/ '+(+n||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
const today=()=>new Date().toLocaleDateString('sv');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('sv')};
const PAYS=['Efectivo','Yape','Plin','Tarjeta'];
const lbl=c=>({'Venta manual':'Venta en el puesto','Venta web':'Venta en la página'}[c]||c);
const chan=x=>x.s==='web'?'Venta en la página':((x.k==='ingreso'&&x.s!=='manual')||x.c==='Venta manual'||x.c==='Venta web')?'Venta en el puesto':x.c;
const sp=n=>{const a=String(n||'').split(' · '),l=a[a.length-1];return PAYS.includes(l)?[a.slice(0,-1).join(' · '),l]:[String(n||''),'']};
const vn=v=>v?(v.products?.name||'Producto')+' · '+v.size+' · '+v.color:'(eliminado)';
const css=document.createElement('style');
css.textContent=`.eseg{display:flex;gap:6px;overflow-x:auto;margin:6px 0 14px;scrollbar-width:none}.eseg button{border:1px solid var(--bd);background:#fff;border-radius:999px;padding:7px 14px;font-weight:600;white-space:nowrap}.eseg button[aria-pressed=true]{background:var(--sf);color:var(--pd);border-color:var(--pl)}.ek{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.ek div{background:var(--sf);border-radius:14px;padding:12px}.ek small{color:var(--mu)}.ek b{display:block;font-size:1.2rem;color:var(--pd)}.ek .hi{background:#EAF6ED}.ek .hi b{color:#3d7a4d}.etag{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:700}.eok{background:#EAF6ED;color:#4E8D5E}.ew{background:#FDF5E6;color:#9a6a1c}.ee{background:#FDECEC;color:#C85A5A}.eq{display:flex;align-items:center;gap:8px}.eq button{width:32px;height:32px;border-radius:9px;border:1px solid var(--bd);background:#fff;font-size:1.1rem}.e2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ebar{display:flex;gap:6px;margin:8px 0}.ecol{flex:1;text-align:center;font-size:.72rem;color:var(--mu)}.ebp{display:flex;align-items:flex-end;justify-content:center;gap:2px;height:100px}.ebp i{display:block;width:45%;border-radius:5px 5px 0 0;min-height:2px}dialog#edlg{border:0;border-radius:20px;padding:0;width:92%;max-width:440px;background:var(--bg,#FDFCFF);color:inherit}dialog#edlg::backdrop{background:rgba(38,33,56,.5)}#edlg label{display:block;margin:8px 0;font-size:.85rem}#edlg input,#edlg select,.ei{width:100%}.ev{cursor:pointer}.ecp{width:90px}`;
document.head.append(css);
const css2=document.createElement('style');
css2.textContent=`.enav{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:2px 0 16px}.enav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:1px solid var(--bd);background:#fff;border-radius:14px;padding:8px 2px;font-size:.72rem;font-weight:700;color:var(--mu);min-height:58px}.enav button span{font-size:1.25rem;line-height:1}.enav button[aria-pressed=true]{background:var(--sf);color:var(--pd);border-color:var(--pl);box-shadow:0 4px 12px rgba(74,63,122,.1)}
.eh{margin:0 0 12px}.eh h1{font-size:1.5rem;margin:0}.eh p{margin:2px 0 0;font-size:.9rem}
.eqa{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}.eqa button{display:flex;flex-direction:column;align-items:center;gap:4px;border:0;border-radius:16px;padding:12px 4px;font-weight:700;font-size:.82rem;background:var(--sf);color:var(--pd)}.eqa button span{font-size:1.4rem}.eqa button.pri{background:linear-gradient(135deg,#9B90D7,#8E84C8);color:#fff;box-shadow:0 6px 16px rgba(74,63,122,.2)}
.ehero{border-radius:20px;padding:18px;margin-bottom:12px;background:linear-gradient(135deg,#EAF6ED,#F4FAEA);border:1px solid #cfe6d4}.ehero>small{color:#4E7A5B;font-weight:600}.ehero>b{display:block;font-size:2rem;color:#3d7a4d;font-family:Fredoka,system-ui,sans-serif}.ehero.neg{background:linear-gradient(135deg,#FDECEC,#FFF6F0);border-color:#f0c9c9}.ehero.neg>b{color:#C85A5A}.ehero.neg>small{color:#A43F3F}
.eeq{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}.eeq div{background:rgba(255,255,255,.75);border-radius:12px;padding:8px 4px;text-align:center}.eeq small{display:block;color:var(--mu);font-size:.7rem;font-weight:600}.eeq i{font-style:normal;font-weight:700;color:var(--pd);font-size:.92rem}
.esh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:22px 0 10px}.esh h2{margin:0;font-size:1.25rem}
.est{display:grid;gap:8px;margin-bottom:6px}.est div{display:flex;gap:10px;align-items:center;background:var(--sf);border-radius:14px;padding:10px 12px;font-size:.9rem}.est em{flex:none;width:26px;height:26px;border-radius:50%;background:var(--p);color:#fff;font-style:normal;font-weight:700;display:grid;place-items:center}
.emv{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:center}.emi{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:1.2rem;font-weight:700}.emi.in{background:#EAF6ED;color:#4E8D5E}.emi.out{background:#FDECEC;color:#C85A5A}.ema{grid-column:1/-1;display:flex;gap:8px;justify-content:flex-end}.ema .ib{margin:0;padding:5px 14px;font-size:.85rem}
.mseg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0 6px}.mseg button{border:1px solid var(--bd);background:#fff;border-radius:14px;padding:10px 2px;font-weight:700;font-size:.8rem;display:flex;flex-direction:column;gap:2px;align-items:center}.mseg button span{font-size:1.3rem}.mseg button[aria-pressed=true]{background:var(--sf);border-color:var(--p);color:var(--pd)}
.efab{display:none;position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:19;border:0;border-radius:999px;padding:14px 20px;font-weight:700;font-size:1rem;color:#fff;background:linear-gradient(135deg,#9B90D7,#8E84C8);box-shadow:0 10px 24px rgba(74,63,122,.35);align-items:center;gap:6px}.efab:active{transform:scale(.96)}body[data-tab=erp] .efab{display:flex}body[data-tab=erp] main{padding-bottom:calc(170px + env(safe-area-inset-bottom,0px))}`;
document.head.append(css2);
const css3=document.createElement('style');
css3.textContent=`.efab{width:56px;height:56px;padding:0!important;justify-content:center;font-size:1.7rem!important}body[data-tab=erp]:not([data-sec=resumen]):not([data-sec=cuentas]) .efab{display:none}
.ehero>b,.ek b,.eeq i,.emr>b{font-variant-numeric:tabular-nums}
.enx{background:#FFF8E8;border:1px solid #f0dfb5;border-radius:16px;padding:12px 14px;margin-bottom:12px}.enx p{margin:4px 0 8px}
.hn{display:block;font-size:.72rem;font-weight:400;color:var(--mu);margin-top:2px}.ev2{font-size:.65rem;color:var(--pd);min-height:14px;font-weight:700}
.edh{display:flex;justify-content:space-between;align-items:baseline;margin:16px 2px 6px;color:var(--mu);font-size:.85rem}.edh b{color:var(--pd);text-transform:capitalize;font-size:.95rem}
.emr{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center;padding:10px 12px;margin-bottom:6px;cursor:pointer}.emr .emi{width:36px;height:36px;font-size:1rem}.emt b{display:block;overflow:hidden;text-overflow:ellipsis}.emt b::first-letter{text-transform:uppercase}.emt small{color:var(--mu)}`;
document.head.append(css3);
const css4=document.createElement('style');css4.textContent=`.emw{max-width:760px;margin:0 auto}.etag.el{background:#ECE9F7;color:#4A3F7A}.emr2{padding:0;margin-bottom:8px;overflow:hidden}.emh{display:grid;grid-template-columns:40px minmax(0,1fr) auto 32px;gap:10px;align-items:center;padding:12px;cursor:pointer}.emh .emi{width:40px;height:40px}.emt b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.emt b::first-letter{text-transform:uppercase}.emt .etag{margin-top:4px;display:inline-block}.emt small{color:var(--mu)}.emamt{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.emamt b{display:block}.ech{display:block;font-style:normal;color:var(--mu);line-height:.8;transition:transform .2s var(--ease-out,ease)}.emr2.open .ech{transform:rotate(180deg)}.emk{border:0;background:none;width:32px;height:32px;border-radius:50%;font-size:1.3rem;line-height:1;color:var(--mu);padding:0}.emk:active{background:var(--sf)}.emd{display:none;padding:2px 14px 12px 14px;border-top:1px dashed var(--bd)}.emr2.open .emd{display:block}.emd .rw{padding:5px 0;gap:12px}.emd .rw b{text-align:right}@media(min-width:760px){#eml{display:grid;grid-template-columns:1fr 1fr;gap:0 12px;align-items:start}#eml>.edh,#eml>.card.mu{grid-column:1/-1}}`;document.head.append(css4);
const xl=()=>window.XLSX?Promise.resolve(window.XLSX):new Promise((res,rej)=>{const t=document.createElement('script');t.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';t.onload=()=>res(window.XLSX);t.onerror=()=>rej(new Error('No cargó la librería de Excel'));document.head.append(t)});
const pg=async mk=>{let o=[],i=0;for(;;){const{data,error}=await mk().range(i,i+999);if(error)throw error;o=o.concat(data);if(data.length<1000)return o;i+=1000}};
const fab=document.createElement('button');fab.className='efab';fab.type='button';fab.dataset.e='newm';fab.setAttribute('aria-label','Registrar movimiento');fab.innerHTML='<span aria-hidden="true">＋</span>';fab.title='Registrar movimiento';document.body.append(fab);
const dg=document.createElement('dialog');dg.id='edlg';document.body.append(dg);
const open=x=>{dg.innerHTML='<div class="sh">'+x+'</div>';if(!dg.open)dg.showModal()};
const opts=(a,f,sel)=>a.map(x=>`<option value="${x.id}"${x.id===sel?' selected':''}>${h(f(x))}</option>`).join('');

async function load(){
 const r=await Promise.all([
  sb.from('product_variants').select('id,size,color,price,stock,cost,min_stock,products(name)'),
  sb.from('suppliers').select('*').order('name'),
  sb.from('purchases').select('*,suppliers(name),purchase_items(*)').order('created_at',{ascending:false}).limit(100),
  sb.from('ledger').select('*').order('entry_date',{ascending:false}).order('created_at',{ascending:false}).limit(1000),
  sb.from('orders').select('id,code,subtotal,total,status,created_at,order_items(variant_id,quantity)').in('status',['pagado','preparando','enviado','entregado']).order('created_at',{ascending:false}).limit(1000),
  sb.from('store_settings').select('erp_closed_at').eq('id',1).maybeSingle()]);
 const bad=r.slice(0,5).find(x=>x.error);if(bad)return bad.error;
 E.cut=r[5].data?.erp_closed_at||null;
 [E.V,E.S,E.P,E.L,E.W]=r.slice(0,5).map(x=>x.data);
 if(E.cut)E.W=E.W.filter(o=>o.created_at>E.cut);E.V.sort((a,b)=>vn(a).localeCompare(vn(b)));return null;
}
const vcost=id=>E.V.find(v=>v.id===id)?.cost||0;
const all=()=>[...E.L.map(l=>({d:l.entry_date,k:l.kind,c:l.category,a:+l.amount,x:+l.cost||0,n:l.note||'',s:l.source,id:l.id,sid:l.source_id})),
 ...E.W.map(o=>({d:o.created_at.slice(0,10),k:'ingreso',c:'Venta web',a:+o.subtotal,x:sum(o.order_items||[],i=>i.quantity*vcost(i.variant_id)),n:o.code||'',s:'web',id:o.id}))];
const ent=f=>all().filter(x=>f(x.d)).sort((a,b)=>b.d.localeCompare(a.d));
const calc=e=>{const i=e.filter(x=>x.k==='ingreso'),v=sum(i,x=>x.a),c=sum(i,x=>x.x),g=sum(e.filter(x=>x.k==='gasto'&&x.c!==COMPRA),x=>x.a);
 return{v,c,b:v-c,g,n:v-c-g,comp:sum(e.filter(x=>x.c===COMPRA),x=>x.a)}};
const stag=v=>v.stock<=0?'<span class="etag ee">Agotado</span>':v.stock<=v.min_stock?`<span class="etag ew">Pocas: ${v.stock}</span>`:`<span class="etag eok">${v.stock}</span>`;
const bars=o=>{const mx=Math.max(1,...Object.values(o));return Object.entries(o).map(([n,a])=>`<div style="margin:8px 0"><div class="rw"><span>${h(n)}</span><b>${m(a)}</b></div><div style="height:8px;border-radius:9px;background:#B8B0E2;width:${Math.max(2,a/mx*100)}%"></div></div>`).join('')||'<p class="mu">Sin datos en este periodo.</p>'};

const SEC=[['resumen','📊','Resumen','Cómo va tu negocio'],['cuentas','🧾','Movimientos','Todo lo que entra y sale'],['compras','🚚','Compras','Pedidos a tus proveedores'],['inventario','📦','Prendas','Stock, costos y precios'],['ventas','🛒','Vender','Toca una prenda para venderla']];
function draw(){
 const s=SEC.find(x=>x[0]===E.sec)||SEC[0];
 $('#v').innerHTML='<div class="enav">'+SEC.map(([k,i,n])=>`<button data-e="sec" data-k="${k}" aria-pressed="${E.sec===k}"><span>${i}</span>${n}</button>`).join('')+`</div><div class="eh"><h1>${s[2]}</h1><p class="mu">${s[3]}</p></div><div id="es"></div>`;
 document.body.dataset.sec=E.sec;X[E.sec]();
}
async function reload(sec){const e=await load();if(e)return toast(e.message,1);if(sec)E.sec=sec;draw()}
const X={};

X.resumen=()=>{
 const t=today(),F={hoy:d=>d===t,'7d':d=>d>=ago(6),mes:d=>d.startsWith(t.slice(0,7))}[E.per],
  e=ent(F),k=calc(e),a=ent(()=>true),
  bd=[...Array(7)].map((_,i)=>ago(6-i)).map(d=>({d,...calc(a.filter(x=>x.d===d))})),mx=Math.max(1,...bd.map(x=>x.v)),
  low=E.V.filter(v=>v.stock<=v.min_stock),pend=E.P.filter(p=>p.status==='pendiente'),nocost=E.V.filter(v=>v.stock>0&&!(v.cost>0)).length,
  src={},gc={};
 e.filter(x=>x.k==='ingreso').forEach(x=>src[chan(x)]=(src[chan(x)]||0)+x.a);
 e.filter(x=>x.k==='gasto'&&x.c!==COMPRA).forEach(x=>gc[x.c]=(gc[x.c]||0)+x.a);
 const iv=sum(E.V,v=>v.stock*v.cost),hoyIng=a.some(x=>x.d===t&&x.k==='ingreso'),sem=a.some(x=>x.k==='gasto'&&x.c!==COMPRA&&x.d>=ago(6)),
  nx=!hoyIng?['Registra tu primera venta de hoy','Elige la prenda, cobra y el stock baja solo.','sec','ventas','Vender']:!sem?['Anota tus gastos de la semana','Pasajes, almuerzo, bolsas… así sabes lo que realmente te queda.','newm','gasto','Anotar gasto']:['¡Vas al día! 🎉','Revisa «Por reponer» abajo para no quedarte sin stock.'],
  cur=sum(bd,x=>x.v),pw=calc(a.filter(x=>x.d>=ago(13)&&x.d<=ago(7))).v,best=bd.reduce((p,c)=>c.v>p.v?c:p),
  wd=d=>new Date(d+'T12:00').toLocaleDateString('es-PE',{weekday:'long'}),
  ins=cur?(best.v?`Tu mejor día fue el <b>${wd(best.d)}</b> con ${m(best.v)}. `:'')+(pw?(cur>=pw?'↑ ':'↓ ')+Math.abs(Math.round((cur-pw)/pw*100))+'% frente a la semana anterior.':'Aún no hay semana anterior para comparar.'):'Todavía no hay ventas esta semana. Registra una y aquí verás tu avance.';
 const neg=k.n<0,pl={hoy:'hoy','7d':'últimos 7 días',mes:'este mes'}[E.per];
 $('#es').innerHTML=`<div class="eqa"><button class="pri" data-e="sec" data-k="ventas"><span>🛒</span>Vender</button><button data-e="newm" data-k="gasto"><span>💸</span>Anotar gasto</button><button data-e="sec" data-k="compras"><span>🚚</span>Reponer</button></div><div class="eseg">${[['hoy','Hoy'],['7d','7 días'],['mes','Este mes']].map(([p,n])=>`<button data-e="per" data-k="${p}" aria-pressed="${E.per===p}">${n}</button>`).join('')}</div>`+
 (nocost?`<div class="alert">⚠️ ${nocost} prenda(s) con stock no tienen <b>costo</b>: la ganancia sale inflada. <br><button class="btn s" style="margin-top:8px" data-e="nocost">Cargar costos ahora</button></div>`:'')+
 `<div class="enx"><b>👉 Siguiente paso: ${nx[0]}</b><p class="mu">${nx[1]}</p>${nx[2]?`<button class="btn s" data-e="${nx[2]}" data-k="${nx[3]}">${nx[4]}</button>`:''}</div>`+`<div class="ehero${neg?' neg':''}"><small>Ganancia neta · ${pl}</small><b>${m(k.n)}</b><div class="eeq"><div><small>Vendiste</small><i>${m(k.v)}</i></div><div><small>− Costo prendas</small><i>${m(k.c)}</i></div><div><small>− Gastos</small><i>${m(k.g)}</i></div></div></div>`+
 `<details class="alert"><summary><b>¿Cómo se calcula? Míralo con tus números</b></summary><div class="mu" style="margin:8px 0 0;line-height:1.7">🛍️ Vendiste <b>${m(k.v)}</b><br>➖ Las prendas te costaron <b>${m(k.c)}</b><br>＝ <b>Ganancia bruta ${m(k.b)}</b> · lo que ganas con la ropa<br>➖ Gastos del puesto <b>${m(k.g)}</b><br>＝ <b>Ganancia neta ${m(k.n)}</b> · lo que realmente te queda<br><span style="font-size:.8rem">Las compras de mercadería no se restan aquí: ya van dentro del costo de cada prenda vendida.</span></div></details>`+
 `<div class="ek"><div><small>Ganancia bruta</small><b>${m(k.b)}</b><span class="hn">Vendiste − costo de prendas</span></div><div><small>Invertido en mercadería</small><b>${m(k.comp)}</b><span class="hn">${k.comp?'Lo que pagaste a proveedores':'Aún no registras compras: usa Reponer'}</span></div><div style="grid-column:1/-1"><small>Valor de tu inventario (a costo)</small><b>${m(iv)}</b><span class="hn">${iv?'Lo que te costó la ropa que tienes guardada':'Sale en 0 porque tus prendas no tienen costo cargado'}</span></div></div>`+
 `<h2>Últimos 7 días</h2><div class="card"><div class="ebar">${bd.map(x=>`<div class="ecol"><div class="ev2">${x.v?Math.round(x.v):''}</div><div class="ebp"><i style="height:${x.v/mx*100}px;background:#8E84C8"></i><i style="height:${Math.max(0,x.b)/mx*100}px;background:#9ec04a"></i></div>${new Date(x.d+'T12:00').toLocaleDateString('es-PE',{weekday:'short'})}</div>`).join('')}</div><div class="mu"><span style="color:#8E84C8">■</span> Ventas · <span style="color:#9ec04a">■</span> Ganancia bruta · S/ por día</div><p style="margin:8px 0 0">${ins}</p></div>`+
 `<h2>De dónde vienen las ventas</h2><div class="card">${bars(src)}</div><h2>En qué gastas</h2><div class="card">${bars(gc)}</div>`+
 (pend.length?`<div class="alert"><b>${pend.length}</b> pedido(s) a proveedores por recibir.</div>`:'')+
 `<h2>Por reponer (${low.length})</h2>`+(low.length?low.slice(0,8).map(v=>`<div class="card rw ev" data-e="inv" data-id="${v.id}"><span>${h(vn(v))}</span>${stag(v)}</div>`).join(''):'<div class="card mu">Todo en orden 🎉</div>')+'<p class="mu" style="text-align:center;font-size:.7rem;margin-top:18px">Versión 17-dic · d</p>';
};

X.ventas=()=>{
 $('#es').innerHTML='<input id="eq" class="ei" placeholder="Buscar prenda, talla o color…" value="'+h(E.q)+'"><div id="el" style="margin-top:10px"></div><h2>Carrito</h2><div id="ec"></div>';
 $('#eq').oninput=e=>{E.q=e.target.value;vlist()};vlist();vcart();
};
function vlist(){
 const a=E.V.filter(v=>v.stock>0&&vn(v).toLowerCase().includes(E.q.toLowerCase())).slice(0,30);
 $('#el').innerHTML=a.map(v=>`<div class="card rw ev" data-e="add" data-id="${v.id}"><div><b>${h(vn(v))}</b><div class="mu">${m(v.price)}</div></div>${stag(v)}</div>`).join('')||'<p class="mu">Sin resultados.</p>';
}
function vcart(){
 const tot=sum(E.cart,c=>c.q*c.p),gan=sum(E.cart,c=>c.q*(c.p-vcost(c.id)));
 $('#ec').innerHTML=E.cart.length?E.cart.map(c=>{const v=E.V.find(x=>x.id===c.id);return `<div class="card rw"><div><b>${h(vn(v))}</b><div class="mu">Precio <input class="ecp" type="number" step="0.01" min="0" data-id="${c.id}" value="${c.p}"></div></div><div class="eq"><button data-e="qty" data-id="${c.id}" data-d="-1">−</button><b>${c.q}</b><button data-e="qty" data-id="${c.id}" data-d="1">+</button></div></div>`}).join('')+
  `<label>Forma de pago<select id="epay">${['Efectivo','Yape','Plin','Tarjeta'].map(p=>`<option${p===E.pay?' selected':''}>${p}</option>`).join('')}</select></label><div class="mu" style="margin-bottom:8px">Ganancia estimada: <b>${m(gan)}</b></div><button class="btn" style="width:100%" data-e="sell">Cobrar ${m(tot)}</button>`:'<div class="card mu">Toca una prenda para agregarla. Puedes cambiar el precio si negocias.</div>';
}

X.inventario=()=>{
 const ag=E.V.filter(v=>v.stock<=0).length,po=E.V.filter(v=>v.stock>0&&v.stock<=v.min_stock).length;
 $('#es').innerHTML=`<div class="eseg">${[['todos','📦 '+E.V.length+' prendas'],['pocas','⚠️ '+po+' con pocas'],['agotadas','⛔ '+ag+' agotadas'],['nocost','💲 '+E.V.filter(v=>v.stock>0&&!(v.cost>0)).length+' sin costo']].map(([k,n])=>`<button data-e="inf" data-k="${k}" aria-pressed="${(E.f||'todos')===k}">${n}</button>`).join('')}</div><p class="mu" style="margin:-6px 0 10px">Toca una prenda para cambiar su stock, costo o mínimo.</p>`+'<input id="eq" class="ei" placeholder="Buscar…" value="'+h(E.q)+'"><div id="el" style="margin-top:10px"></div>';
 const f=()=>{$('#el').innerHTML=E.V.filter(v=>vn(v).toLowerCase().includes(E.q.toLowerCase())&&({pocas:v.stock>0&&v.stock<=v.min_stock,agotadas:v.stock<=0,nocost:v.stock>0&&!(v.cost>0)}[E.f]??true)).map(v=>`<div class="card rw ev" data-e="inv" data-id="${v.id}"><div><b>${h(vn(v))}</b><div class="mu">Venta ${m(v.price)} · ${v.cost>0?'Costo '+m(v.cost):'<b style="color:#9a6a1c">Falta costo</b>'} · Mín. ${v.min_stock}</div></div>${stag(v)}</div>`).join('')||'<p class="mu">Aún no hay productos. Créalos en la pestaña Productos.</p>'};
 $('#eq').oninput=e=>{E.q=e.target.value;f()};f();
};

X.compras=()=>{
 $('#es').innerHTML=`<div class="est"><div><em>1</em><span>Agrega a tu <b>proveedor</b></span></div><div><em>2</em><span>Anota tu <b>pedido</b>: qué prendas y a qué costo</span></div><div><em>3</em><span>Cuando llegue, toca <b>Recibir</b>: el stock sube solo</span></div></div>`+
 `<div class="esh"><h2>Pedidos a proveedores</h2><button class="btn s" data-e="newp">+ Nuevo</button></div>`+
 (E.P.map(p=>`<div class="card"><div class="rw"><b>${h(p.suppliers?.name||'Sin proveedor')}</b><span class="etag ${p.status==='recibida'?'eok':p.status==='cancelada'?'ee':'ew'}">${p.status}</span></div><div class="mu">${p.created_at.slice(0,10)} · ${m(p.total)}</div>`+
  p.purchase_items.map(i=>`<div class="mu">• ${i.qty} × ${h(vn(E.V.find(v=>v.id===i.variant_id)))} @ ${m(i.unit_cost)}</div>`).join('')+
  (p.status==='pendiente'?`<div class="rw" style="margin-top:10px"><button class="btn s" data-e="recv" data-id="${p.id}">Recibir</button><button class="ib" data-e="cancp" data-id="${p.id}">Cancelar</button></div>`:'')+'</div>').join('')||'<div class="card mu">Aún no hay pedidos.</div>')+
 `<div class="esh"><h2>Proveedores</h2><button class="btn s" data-e="newsup">+ Proveedor</button></div>`+
 (E.S.map(s=>`<div class="card rw"><b>${h(s.name)}</b><span class="mu">${h(s.phone||'')}</span></div>`).join('')||'<div class="card mu">Agrega tu primer proveedor.</div>');
};

const closeCard=()=>`<div class="card" style="margin-top:26px;border-color:#f0c9c9"><h2 style="margin:0 0 6px">🧹 Cerrar la semana</h2><p class="mu" style="margin:0 0 12px">Descarga todo en Excel y después borra tus ventas, gastos y compras para empezar de nuevo. Tus prendas y su stock se quedan igual.</p>${E.cut?`<p class="mu" style="font-size:.8rem;margin:0 0 12px">Último cierre: ${new Date(E.cut).toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'short'})}</p>`:''}<button class="btn" style="width:100%;background:#C85A5A" data-e="closew">Exportar y empezar de nuevo</button></div>`;
const ORIG={manual:'Anotado a mano',venta:'Registrado en Vender',web:'Tienda web',compra:'Compra recibida'};
const mdesc=x=>{const out=x.k==='gasto',man=x.c==='Venta manual',[pr,py]=sp(x.n),
 ti=man?(pr||'Venta en el puesto'):(x.s==='web'?'Pedido '+(x.n||'web'):lbl(x.c)),
 gan=x.k==='ingreso'&&(x.x>0||x.c.startsWith('Venta')),
 tag=out?['Gasto','ee']:x.s==='web'?['Venta web','el']:(gan||x.s==='venta')?['Venta puesto','eok']:['Ingreso','el'],
 sub=man?(py||''):(chan(x)!==x.c?chan(x)+(x.n&&x.s!=='web'?' · '+x.n:''):(x.n||'')),
 det=[['Fecha',new Date(x.d+'T12:00').toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'long',year:'numeric'})],['Tipo',out?'Gasto':'Ingreso'],['Categoría',lbl(x.c)]];
 if(py)det.push(['Forma de pago',py]);
 const dt=man?pr:x.n;if(dt)det.push(['Detalle',dt]);
 if(x.k==='ingreso'&&x.x>0)det.push(['Costo de prendas',m(x.x)]);
 if(gan)det.push(['Ganancia',m(x.a-x.x)]);
 det.push(['Origen',ORIG[x.s]||'Automático']);
 return{out,ti,tag,sub,det,gan}};
const mrowH=x=>{const d=mdesc(x);
 return `<div class="card emr2" data-key="${h(x.id)}"><div class="emh" data-e="mtog"><div class="emi ${d.out?'out':'in'}" aria-hidden="true">${d.out?'↓':'↑'}</div><div class="emt"><b>${h(d.ti)}</b><span class="etag ${d.tag[1]}">${d.tag[0]}</span>${d.sub?` <small>${h(d.sub)}</small>`:''}</div><div class="emamt"><b style="color:${d.out?'#C85A5A':'#4E8D5E'}">${d.out?'−':'+'}${m(x.a)}</b><i class="ech" aria-hidden="true">⌄</i></div><button type="button" class="emk" aria-label="Más opciones" data-e="mmenu" data-id="${h(x.id)}" data-s="${h(x.s)}" data-sid="${h(x.sid||'')}" data-t="${h(d.ti)}">⋮</button></div><div class="emd">${d.det.map(([a,b])=>`<div class="rw"><span class="mu">${a}</span><b>${h(b)}</b></div>`).join('')}</div></div>`};
function mlist(){
 const mf=E.mf||'todos',q=(E.mq||'').trim().toLowerCase(),
  e=ent(d=>d.startsWith(E.mes)).filter(x=>(mf==='todos'||x.k===mf)&&(!q||[mdesc(x).ti,mdesc(x).sub,x.c,x.n,x.a].join(' ').toLowerCase().includes(q)));
 if(!e.length){$('#eml').innerHTML=`<div class="card mu">${q?'No encontré movimientos con esa búsqueda.':'Sin movimientos para mostrar. Toca <b>＋</b> para anotar uno.'}</div>`;return}
 const g={};e.forEach(x=>(g[x.d]=g[x.d]||[]).push(x));
 $('#eml').innerHTML=Object.keys(g).sort().reverse().map(d=>{const L=g[d],net=sum(L,x=>x.k==='gasto'?-x.a:x.a),
  lab=d===today()?'Hoy':d===ago(1)?'Ayer':new Date(d+'T12:00').toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'short'});
  return `<div class="edh"><b>${lab}</b><span>${L.length} mov. · ${net<0?'−':''}${m(Math.abs(net))}</span></div>`+L.map(mrowH).join('')}).join('');
}
X.cuentas=()=>{
 const mf=E.mf||'todos',e0=ent(d=>d.startsWith(E.mes)),k=calc(e0),neg=k.n<0,
  ms=[...new Set([E.mes,...all().map(x=>x.d.slice(0,7))])].sort().reverse();
 $('#es').innerHTML=`<div class="emw"><select id="emes" class="ei" aria-label="Mes">${ms.map(x=>`<option${x===E.mes?' selected':''}>${x}</option>`).join('')}</select>
 <div class="ehero${neg?' neg':''}" style="margin-top:12px"><small>Ganancia neta del mes</small><b>${m(k.n)}</b><div class="eeq"><div><small>Vendiste</small><i>${m(k.v)}</i></div><div><small>− Costo prendas</small><i>${m(k.c)}</i></div><div><small>− Gastos</small><i>${m(k.g)}</i></div></div></div>
 <div class="ek"><div><small>Ganancia bruta</small><b>${m(k.b)}</b></div><div><small>Compras de mercadería</small><b>${m(k.comp)}</b></div></div>
 <div class="esh"><h2>Movimientos</h2></div>
 <input id="emq" class="ei" type="search" placeholder="Buscar por prenda, nota o categoría" value="${h(E.mq||'')}" style="margin-bottom:10px">
 <div class="eseg">${[['todos','Todos'],['ingreso','↑ Ingresos'],['gasto','↓ Gastos']].map(([f,n])=>`<button data-e="mf" data-k="${f}" aria-pressed="${mf===f}">${n}</button>`).join('')}</div>
 <div id="eml"></div>${closeCard()}</div>`;
 $('#emes').onchange=ev=>{E.mes=ev.target.value;X.cuentas()};
 $('#emq').oninput=ev=>{E.mq=ev.target.value;mlist()};
 mlist();
};

async function exportXlsx(until){
 const X0=await xl();
 const[V,L,P,W]=await Promise.all([
  pg(()=>sb.from('product_variants').select('id,size,color,price,stock,cost,min_stock,products(name)').order('id')),
  pg(()=>sb.from('ledger').select('*').lte('created_at',until).order('created_at')),
  pg(()=>sb.from('purchases').select('*,suppliers(name),purchase_items(*)').lte('created_at',until).order('created_at')),
  pg(()=>{let q=sb.from('orders').select('id,code,subtotal,total,status,created_at,order_items(variant_id,quantity)').in('status',['pagado','preparando','enviado','entregado']).lte('created_at',until).order('created_at');return E.cut?q.gt('created_at',E.cut):q})]);
 V.sort((a,b)=>vn(a).localeCompare(vn(b)));E.V=V;E.L=L;E.P=P;E.W=W;
 const a=all().sort((x,y)=>x.d.localeCompare(y.d)),k=calc(a),desde=E.cut?E.cut.slice(0,10):(a[0]?.d||today());
 const sh=(rows,w)=>{const ws=X0.utils.aoa_to_sheet(rows);ws['!cols']=w.map(c=>({wch:c}));return ws};
 const wb=X0.utils.book_new();
 X0.utils.book_append_sheet(wb,sh([['D’Baby Salva · Cierre de semana'],['Desde',desde],['Hasta',today()],[],['Vendiste',k.v],['Costo de prendas',k.c],['Ganancia bruta',k.b],['Gastos',k.g],['Ganancia neta',k.n],['Compras de mercadería (referencia)',k.comp]],[34,16]),'Resumen');
 X0.utils.book_append_sheet(wb,sh([['Fecha','Tipo','Categoría','Canal','Detalle','Forma de pago','Monto','Costo','Ganancia']].concat(a.map(x=>{const[d,py]=sp(x.n);return[x.d,x.k==='gasto'?'Gasto':'Ingreso',x.c,chan(x),d,py,x.a,x.k==='ingreso'?x.x:'',x.k==='ingreso'?x.a-x.x:'']})),[12,10,24,22,32,14,12,12,12]),'Movimientos');
 const cl=[['Fecha','Proveedor','Estado','Total','Detalle']];
 P.forEach(p=>cl.push([p.created_at.slice(0,10),p.suppliers?.name||'',p.status,+p.total,(p.purchase_items||[]).map(i=>i.qty+' × '+vn(V.find(v=>v.id===i.variant_id))+' @ '+m(i.unit_cost)).join(' | ')]));
 X0.utils.book_append_sheet(wb,sh(cl,[12,22,12,12,60]),'Compras');
 X0.utils.book_append_sheet(wb,sh([['Prenda','Stock','Costo','Precio de venta','Stock mínimo']].concat(V.map(v=>[vn(v),v.stock,+v.cost||0,+v.price||0,v.min_stock])),[40,10,10,14,14]),'Stock actual');
 X0.writeFile(wb,'DBabySalva-'+today()+'.xlsx');
}

function mform(){
 const k=E.mk,sel=(v,n)=>`<option value="${v}"${k===v?' selected':''}>${n}</option>`;
 const hint={venta:'Venta hecha en el puesto de una prenda que no está en tu inventario (no baja stock). Si la prenda sí está cargada, usa «Vender».',gasto:'Lo que gastas para atender el puesto: pasajes, almuerzo, bolsas…',ingreso:'Dinero que entra y no es una venta: aporte, préstamo, etc.'}[k];
 open(`<h2>Nuevo movimiento</h2><div class="mseg">${[['venta','🛍️','Venta'],['gasto','💸','Gasto'],['ingreso','➕','Otro ingreso']].map(([v,i,n])=>`<button type="button" data-e="mk" data-k="${v}" aria-pressed="${k===v}"><span>${i}</span>${n}</button>`).join('')}</div><p class="mu" style="margin:0 0 6px;font-size:.85rem">${hint}</p>`+
 (k==='venta'?`<label>Producto vendido<input id="mn" placeholder="Ej. Body 6-9 m lila"></label><div class="e2"><label>Vendí a (S/)<input id="mp" type="number" step="0.01" min="0" inputmode="decimal"></label><label>Me costó (S/)<input id="mx" type="number" step="0.01" min="0" inputmode="decimal"></label></div><label>Cantidad<input id="mq" type="number" min="1" value="1"></label><label>Forma de pago<select id="mpay">${PAYS.map(p=>`<option>${p}</option>`).join('')}</select></label><div class="card" id="mprev">Ganancia: S/ 0.00</div>`
 :`<label>Categoría<input id="mc" list="mcl" placeholder="${k==='gasto'?'Pasaje, almuerzo, bolsas…':'Ej. Préstamo, aporte'}"></label><datalist id="mcl">${['Alquiler del puesto','Pasajes','Almuerzo','Bolsas y empaques','Limpieza','Luz','Publicidad','Sueldos','Otros'].map(x=>`<option>${x}</option>`).join('')}</datalist><label>Monto (S/)<input id="ma" type="number" step="0.01" min="0" inputmode="decimal"></label><label>Nota<input id="mn"></label>`)+
 `<label>Fecha<input id="md" type="date" value="${today()}"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="savem">Guardar</button></div>`);
}
function pod(){
 const p=E.po;
 open(`<h2>Nuevo pedido</h2><label>Proveedor<select id="ps">${opts(E.S,s=>s.name,p.s)||'<option value="">(crea un proveedor primero)</option>'}</select></label>`+
 p.l.map((l,i)=>`<div class="rw"><span>${l.q} × ${h(vn(E.V.find(v=>v.id===l.v)))} · ${m(l.c)}</span><button class="ib" data-e="pdel" data-i="${i}">×</button></div>`).join('')+
 `<label>Producto<select id="pv">${opts(E.V,vn)}</select></label><div class="e2"><label>Cantidad<input id="pq" type="number" min="1" value="1"></label><label>Costo unit.<input id="pc" type="number" step="0.01" min="0"></label></div><button class="btn s" data-e="pline">Agregar línea</button><div class="rw" style="margin-top:14px"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="psave">Guardar · ${m(sum(p.l,l=>l.q*l.c))}</button></div>`);
}
const keepS=()=>{if(E.po&&$('#ps'))E.po.s=$('#ps').value};

const A={
 mtog:b=>{const c=b.closest('.emr2');c.classList.toggle('open')},
 mmenu:b=>{const s=b.dataset.s,id=b.dataset.id,sid=b.dataset.sid,
  body=s==='manual'?`<button class="btn" data-e="editm" data-id="${id}">✏️ Editar</button><button class="btn ghost" style="color:#C85A5A" data-e="delm" data-id="${id}">🗑 Borrar</button>`:s==='venta'?`<p class="mu" style="margin:0">Anular devuelve las prendas al stock y quita la venta de Movimientos.</p><button class="btn" style="background:#C85A5A" data-e="void" data-id="${sid}">Anular venta</button>`:s==='web'?'<p class="mu" style="margin:0">Las ventas de la tienda web se gestionan en Pedidos.</p>':'<p class="mu" style="margin:0">Este movimiento se creó solo al recibir una compra y no se edita aquí.</p>';
  open(`<h2>${h(b.dataset.t)}</h2><div style="display:grid;gap:10px">${body}<button class="btn ghost" onclick="edlg.close()">Cerrar</button></div>`)},
 closew:()=>open(`<h2>Cerrar la semana</h2><p style="margin:0 0 8px">1. Se descarga un Excel con todo.<br>2. Se borran tus movimientos, ventas del puesto y compras ya recibidas.<br>3. El stock y los costos de tus prendas no cambian.</p><p class="mu" style="font-size:.85rem">Los pedidos a proveedores que aún no recibes se conservan.</p><label>Escribe <b>BORRAR</b> para confirmar<input id="cw" autocomplete="off" autocapitalize="characters"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" style="background:#C85A5A" data-e="closew2">Descargar y borrar</button></div>`),
 closew2:async b=>{
  if($('#cw').value.trim().toUpperCase()!=='BORRAR')return toast('Escribe BORRAR para confirmar.',1);
  b.disabled=true;b.textContent='Preparando…';
  const until=new Date().toISOString();
  try{await exportXlsx(until)}catch(e){b.disabled=false;b.textContent='Descargar y borrar';return toast('No se pudo crear el Excel, no se borró nada.',1)}
  b.textContent='Borrando…';
  const r=await ok(sb.rpc('erp_close_week',{p_until:until}),'Semana cerrada ✓ Todo en cero');
  if(r){dg.close();E.mes=today().slice(0,7);reload()}else{b.disabled=false;b.textContent='Descargar y borrar'}},
 sec:b=>{E.sec=b.dataset.k;E.q='';E.f='todos';draw()},
 inf:b=>{E.f=b.dataset.k;X.inventario()},
 nocost:()=>{E.sec='inventario';E.f='nocost';E.q='';draw()},
 mrow:b=>{const s=b.dataset.s;if(s==='manual')return A.editm({dataset:{id:b.dataset.id}});if(s==='venta')return A.void({dataset:{id:b.dataset.sid}});toast('Las ventas de la tienda web se gestionan en Pedidos.')},
 per:b=>{E.per=b.dataset.k;draw()},
 add:b=>{const v=E.V.find(x=>x.id===b.dataset.id),c=E.cart.find(x=>x.id===v.id);if(c){if(c.q<v.stock)c.q++;else toast('No hay más stock',1)}else E.cart.push({id:v.id,q:1,p:+v.price});vcart()},
 qty:b=>{const c=E.cart.find(x=>x.id===b.dataset.id),v=E.V.find(x=>x.id===c.id);c.q=Math.min(v.stock,c.q+(+b.dataset.d));if(c.q<=0)E.cart=E.cart.filter(x=>x!==c);vcart()},
 sell:async()=>{E.pay=$('#epay').value;const r=await ok(sb.rpc('erp_register_sale',{p_items:E.cart.map(c=>({variant_id:c.id,qty:c.q,price:c.p})),p_payment:E.pay}),'Venta registrada ✓');if(r){E.cart=[];reload()}},
 inv:b=>{const v=E.V.find(x=>x.id===b.dataset.id);open(`<h2>${h(vn(v))}</h2><label>Stock<input id="is" type="number" min="0" value="${v.stock}"></label><label>Costo (S/)<input id="ic" type="number" step="0.01" min="0" value="${v.cost}"></label><label>Stock mínimo<input id="im" type="number" min="0" value="${v.min_stock}"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="invs" data-id="${v.id}">Guardar</button></div>`)},
 invs:async b=>{if(await ok(sb.from('product_variants').update({stock:parseInt($('#is').value)||0,cost:+$('#ic').value||0,min_stock:parseInt($('#im').value)||0}).eq('id',b.dataset.id),'Guardado')){dg.close();reload()}},
 newp:()=>{E.po={s:E.S[0]?.id||'',l:[]};pod()},
 pline:()=>{keepS();const q=parseInt($('#pq').value),c=+$('#pc').value||0;if(!$('#pv').value||!(q>0))return toast('Elige producto y cantidad.',1);E.po.l.push({v:$('#pv').value,q,c});pod()},
 pdel:b=>{keepS();E.po.l.splice(+b.dataset.i,1);pod()},
 psave:async()=>{keepS();const p=E.po;if(!p.s||!p.l.length)return toast('Elige proveedor y agrega productos.',1);
  const r=await ok(sb.from('purchases').insert({supplier_id:p.s,total:sum(p.l,l=>l.q*l.c)}).select('id').single());if(!r)return;
  if(await ok(sb.from('purchase_items').insert(p.l.map(l=>({purchase_id:r.data.id,variant_id:l.v,qty:l.q,unit_cost:l.c}))),'Pedido guardado')){dg.close();reload()}},
 recv:async b=>{if(await ask('¿Marcar como recibido?','Sube el stock de cada prenda, actualiza el costo y registra el gasto en Cuentas.','Sí, recibir')&&await ok(sb.rpc('erp_receive_purchase',{p_id:b.dataset.id}),'Stock actualizado ✓'))reload()},
 cancp:async b=>{if(await ask('¿Cancelar el pedido?','No cambia el stock ni las cuentas.','Sí, cancelar')&&await ok(sb.from('purchases').update({status:'cancelada'}).eq('id',b.dataset.id).eq('status','pendiente'),'Pedido cancelado'))reload()},
 newsup:()=>open('<h2>Nuevo proveedor</h2><label>Nombre<input id="sn"></label><label>Teléfono<input id="sp" type="tel"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="sups">Guardar</button></div>'),
 sups:async()=>{const n=$('#sn').value.trim();if(!n)return toast('Escribe un nombre.',1);if(await ok(sb.from('suppliers').insert({name:n,phone:$('#sp').value.trim()||null}),'Proveedor agregado')){dg.close();reload()}},
 newm:b=>{E.mk=b?.dataset?.k||'venta';mform()},
 mk:b=>{E.mk=b.dataset.k;mform()},
 mf:b=>{E.mf=b.dataset.k;X.cuentas()},
 savem:async()=>{
  const k=E.mk;let row;
  if(k==='venta'){const p=+$('#mp').value,q=parseInt($('#mq').value)||1,x=+$('#mx').value||0;if(!(p>0))return toast('Escribe a cuánto vendiste.',1);
   row={kind:'ingreso',category:'Venta manual',amount:p*q,cost:x*q,note:[$('#mn').value.trim(),$('#mpay').value].filter(Boolean).join(' · ')||null}}
  else{const a=+$('#ma').value,c=$('#mc').value.trim();if(!(a>0)||!c)return toast('Completa categoría y monto.',1);row={kind:k,category:c,amount:a,note:$('#mn').value.trim()||null}}
  row.entry_date=$('#md').value||today();
  if(await ok(sb.from('ledger').insert(row),'Guardado ✓')){dg.close();reload()}},
 editm:b=>{const l=E.L.find(x=>x.id===b.dataset.id),sale=l.category==='Venta manual',[pr,py]=sp(l.note);
  const foot=`<label>Fecha<input id="ed" type="date" value="${l.entry_date}"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="savee" data-id="${l.id}">Guardar</button></div><button class="ib" style="width:100%;margin-top:12px;color:#C85A5A" data-e="delm" data-id="${l.id}">🗑 Borrar este movimiento</button>`;
  open((sale?`<h2>Editar venta en el puesto</h2><input type="hidden" id="ek" value="ingreso"><input type="hidden" id="ec2" value="Venta manual"><label>Producto<input id="en" value="${h(pr)}"></label><div class="e2"><label>Cobré (S/)<input id="ea" type="number" step="0.01" min="0" inputmode="decimal" value="${l.amount}"></label><label>Me costó (S/)<input id="ex" type="number" step="0.01" min="0" inputmode="decimal" value="${l.cost||0}"></label></div><label>Forma de pago<select id="ep"><option value=""${py?'':' selected'}>—</option>${PAYS.map(p=>`<option${p===py?' selected':''}>${p}</option>`).join('')}</select></label>`
  :`<h2>Editar movimiento</h2><label>Tipo<select id="ek"><option value="ingreso"${l.kind==='ingreso'?' selected':''}>Ingreso</option><option value="gasto"${l.kind==='gasto'?' selected':''}>Gasto</option></select></label><label>Categoría<input id="ec2" value="${h(l.category)}"></label><div class="e2"><label>Monto (S/)<input id="ea" type="number" step="0.01" min="0" inputmode="decimal" value="${l.amount}"></label><label>Me costó (S/)<input id="ex" type="number" step="0.01" min="0" inputmode="decimal" value="${l.cost||0}"></label></div><div class="mu">El costo solo cuenta en ventas, para calcular la ganancia.</div><label>Nota<input id="en" value="${h(l.note||'')}"></label>`)+foot)},
 savee:async b=>{const k=$('#ek').value,a=+$('#ea').value,c=$('#ec2').value.trim();if(!(a>0)||!c)return toast('Completa categoría y monto.',1);
  if(await ok(sb.from('ledger').update({kind:k,category:c,amount:a,cost:k==='ingreso'?(+$('#ex').value||0):0,note:[$('#en').value.trim(),$('#ep')?.value].filter(Boolean).join(' · ')||null,entry_date:$('#ed').value||today()}).eq('id',b.dataset.id).eq('source','manual'),'Cambios guardados ✓')){dg.close();reload()}},
 void:async b=>{dg.close();if(await ask('¿Anular la venta?','Devuelve las prendas al stock y la quita de Cuentas.','Sí, anular')&&await ok(sb.rpc('erp_void_sale',{p_sale:b.dataset.id}),'Venta anulada'))reload()},
 delm:async b=>{dg.close();if(await ask('¿Borrar el movimiento?','Solo se borran los que registraste a mano.','Sí, borrar')&&await ok(sb.from('ledger').delete().eq('id',b.dataset.id).eq('source','manual'),'Borrado'))reload()}
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(b&&(dg.contains(b)||b.classList.contains('efab')||$('#v')?.contains(b)))A[b.dataset.e]?.(b)});
document.addEventListener('change',ev=>{const t=ev.target;
 if(t.id==='mk'){E.mk=t.value;mform()}
 if(t.classList?.contains('ecp')){const c=E.cart.find(x=>x.id===t.dataset.id);if(c){c.p=+t.value||0;vcart()}}});
document.addEventListener('input',ev=>{if(['mp','mx','mq'].includes(ev.target.id)){const p=+$('#mp').value||0,c=+$('#mx').value||0,q=parseInt($('#mq').value)||1;$('#mprev').innerHTML=`Vendes ${m(p*q)} · Ganancia <b>${m((p-c)*q)}</b>`}});

window.ERP_TABS=[['erp','Negocio','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 15l3-4 3 3 4-6"/>']];
window.ERP={erp:async()=>{
 const v=$('#v');v.innerHTML='<p class="mu">Cargando ERP…</p>';
 const e=await load();
 if(e){v.innerHTML=`<div class="card"><h2>No se pudo cargar el ERP</h2><p class="mu">Revisa que ejecutaste supabase-erp.sql y supabase-erp-2.sql en Supabase → SQL Editor.</p><p class="mu">${h(e.message)}</p></div>`;return}
 draw();
}};
})();
