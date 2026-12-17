/* D’Baby Salva · ERP v2 — se carga desde admin.html y usa su sesión de Supabase (sb). */
(()=>{
const COMPRA='Compra de mercadería';
const E={sec:'resumen',per:'7d',mk:'venta',mes:new Date().toLocaleDateString('sv').slice(0,7),cart:[],q:'',pay:'Efectivo',V:[],S:[],P:[],L:[],W:[],po:null};
const m=n=>'S/ '+(+n||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
const today=()=>new Date().toLocaleDateString('sv');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('sv')};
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
const fab=document.createElement('button');fab.className='efab';fab.type='button';fab.dataset.e='newm';fab.setAttribute('aria-label','Registrar movimiento');fab.innerHTML='<span aria-hidden="true">＋</span> Movimiento';document.body.append(fab);
const dg=document.createElement('dialog');dg.id='edlg';document.body.append(dg);
const open=x=>{dg.innerHTML='<div class="sh">'+x+'</div>';if(!dg.open)dg.showModal()};
const opts=(a,f,sel)=>a.map(x=>`<option value="${x.id}"${x.id===sel?' selected':''}>${h(f(x))}</option>`).join('');

async function load(){
 const r=await Promise.all([
  sb.from('product_variants').select('id,size,color,price,stock,cost,min_stock,products(name)'),
  sb.from('suppliers').select('*').order('name'),
  sb.from('purchases').select('*,suppliers(name),purchase_items(*)').order('created_at',{ascending:false}).limit(100),
  sb.from('ledger').select('*').order('entry_date',{ascending:false}).order('created_at',{ascending:false}).limit(1000),
  sb.from('orders').select('id,code,subtotal,total,status,created_at,order_items(variant_id,quantity)').in('status',['pagado','preparando','enviado','entregado']).order('created_at',{ascending:false}).limit(1000)]);
 const bad=r.find(x=>x.error);if(bad)return bad.error;
 [E.V,E.S,E.P,E.L,E.W]=r.map(x=>x.data);E.V.sort((a,b)=>vn(a).localeCompare(vn(b)));return null;
}
const vcost=id=>E.V.find(v=>v.id===id)?.cost||0;
const all=()=>[...E.L.map(l=>({d:l.entry_date,k:l.kind,c:l.category,a:+l.amount,x:+l.cost||0,n:l.note||'',s:l.source,id:l.id,sid:l.source_id})),
 ...E.W.map(o=>({d:o.created_at.slice(0,10),k:'ingreso',c:'Venta web',a:+o.subtotal,x:sum(o.order_items||[],i=>i.quantity*vcost(i.variant_id)),n:o.code||'',s:'web'}))];
const ent=f=>all().filter(x=>f(x.d)).sort((a,b)=>b.d.localeCompare(a.d));
const calc=e=>{const i=e.filter(x=>x.k==='ingreso'),v=sum(i,x=>x.a),c=sum(i,x=>x.x),g=sum(e.filter(x=>x.k==='gasto'&&x.c!==COMPRA),x=>x.a);
 return{v,c,b:v-c,g,n:v-c-g,comp:sum(e.filter(x=>x.c===COMPRA),x=>x.a)}};
const stag=v=>v.stock<=0?'<span class="etag ee">Agotado</span>':v.stock<=v.min_stock?`<span class="etag ew">Pocas: ${v.stock}</span>`:`<span class="etag eok">${v.stock}</span>`;
const bars=o=>{const mx=Math.max(1,...Object.values(o));return Object.entries(o).map(([n,a])=>`<div style="margin:8px 0"><div class="rw"><span>${h(n)}</span><b>${m(a)}</b></div><div style="height:8px;border-radius:9px;background:#B8B0E2;width:${Math.max(2,a/mx*100)}%"></div></div>`).join('')||'<p class="mu">Sin datos en este periodo.</p>'};

const SEC=[['resumen','📊','Resumen','Cómo va tu negocio'],['ventas','🛒','Vender','Toca una prenda para venderla'],['inventario','📦','Prendas','Stock, costos y precios'],['compras','🚚','Compras','Pedidos a tus proveedores'],['cuentas','💰','Dinero','Todo lo que entra y sale']];
function draw(){
 const s=SEC.find(x=>x[0]===E.sec)||SEC[0];
 $('#v').innerHTML='<div class="enav">'+SEC.map(([k,i,n])=>`<button data-e="sec" data-k="${k}" aria-pressed="${E.sec===k}"><span>${i}</span>${n}</button>`).join('')+`</div><div class="eh"><h1>${s[2]}</h1><p class="mu">${s[3]}</p></div><div id="es"></div>`;
 X[E.sec]();
}
async function reload(sec){const e=await load();if(e)return toast(e.message,1);if(sec)E.sec=sec;draw()}
const X={};

X.resumen=()=>{
 const t=today(),F={hoy:d=>d===t,'7d':d=>d>=ago(6),mes:d=>d.startsWith(t.slice(0,7))}[E.per],
  e=ent(F),k=calc(e),a=ent(()=>true),
  bd=[...Array(7)].map((_,i)=>ago(6-i)).map(d=>({d,...calc(a.filter(x=>x.d===d))})),mx=Math.max(1,...bd.map(x=>x.v)),
  low=E.V.filter(v=>v.stock<=v.min_stock),pend=E.P.filter(p=>p.status==='pendiente'),nocost=E.V.filter(v=>v.stock>0&&!(v.cost>0)).length,
  src={},gc={};
 e.filter(x=>x.k==='ingreso').forEach(x=>src[x.c]=(src[x.c]||0)+x.a);
 e.filter(x=>x.k==='gasto'&&x.c!==COMPRA).forEach(x=>gc[x.c]=(gc[x.c]||0)+x.a);
 const neg=k.n<0,pl={hoy:'hoy','7d':'últimos 7 días',mes:'este mes'}[E.per];
 $('#es').innerHTML=`<div class="eqa"><button class="pri" data-e="sec" data-k="ventas"><span>🛒</span>Vender</button><button data-e="newm" data-k="gasto"><span>💸</span>Anotar gasto</button><button data-e="sec" data-k="compras"><span>🚚</span>Reponer</button></div><div class="eseg">${[['hoy','Hoy'],['7d','7 días'],['mes','Este mes']].map(([p,n])=>`<button data-e="per" data-k="${p}" aria-pressed="${E.per===p}">${n}</button>`).join('')}</div>`+
 (nocost?`<div class="alert">⚠️ ${nocost} prenda(s) con stock no tienen <b>costo</b>: la ganancia sale inflada. Cárgalo en Inventario.</div>`:'')+
 `<div class="ehero${neg?' neg':''}"><small>Ganancia neta · ${pl}</small><b>${m(k.n)}</b><div class="eeq"><div><small>Vendiste</small><i>${m(k.v)}</i></div><div><small>− Costo prendas</small><i>${m(k.c)}</i></div><div><small>− Gastos</small><i>${m(k.g)}</i></div></div></div>`+
 `<details class="alert"><summary><b>¿Cómo se calcula?</b></summary><p class="mu" style="margin:8px 0 0"><b>Ganancia bruta</b> = lo que vendiste − lo que te costaron esas prendas.<br><b>Ganancia neta</b> = ganancia bruta − gastos del puesto (pasajes, almuerzo, bolsas…).<br>Las compras de mercadería no se restan aquí: ya se cuentan en el costo de cada prenda vendida.</p></details>`+
 `<div class="ek"><div><small>Ganancia bruta</small><b>${m(k.b)}</b></div><div><small>Invertido en mercadería</small><b>${m(k.comp)}</b></div><div style="grid-column:1/-1"><small>Valor de tu inventario (a costo)</small><b>${m(sum(E.V,v=>v.stock*v.cost))}</b></div></div>`+
 `<h2>Últimos 7 días</h2><div class="card"><div class="ebar">${bd.map(x=>`<div class="ecol"><div class="ebp"><i style="height:${x.v/mx*100}px;background:#B8B0E2"></i><i style="height:${Math.max(0,x.b)/mx*100}px;background:#C4E477"></i></div>${new Date(x.d+'T12:00').toLocaleDateString('es-PE',{weekday:'short'})}</div>`).join('')}</div><div class="mu"><span style="color:#8E84C8">■</span> Ventas · <span style="color:#9ec04a">■</span> Ganancia bruta</div></div>`+
 `<h2>De dónde vienen las ventas</h2><div class="card">${bars(src)}</div><h2>En qué gastas</h2><div class="card">${bars(gc)}</div>`+
 (pend.length?`<div class="alert"><b>${pend.length}</b> pedido(s) a proveedores por recibir.</div>`:'')+
 `<h2>Por reponer (${low.length})</h2>`+(low.length?low.slice(0,8).map(v=>`<div class="card rw ev" data-e="inv" data-id="${v.id}"><span>${h(vn(v))}</span>${stag(v)}</div>`).join(''):'<div class="card mu">Todo en orden 🎉</div>');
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
 $('#es').innerHTML=`<div class="eseg"><button style="pointer-events:none">📦 ${E.V.length} prendas</button><button style="pointer-events:none">⚠️ ${po} con pocas</button><button style="pointer-events:none">⛔ ${ag} agotadas</button></div><p class="mu" style="margin:-6px 0 10px">Toca una prenda para cambiar su stock, costo o mínimo.</p>`+'<input id="eq" class="ei" placeholder="Buscar…" value="'+h(E.q)+'"><div id="el" style="margin-top:10px"></div>';
 const f=()=>{$('#el').innerHTML=E.V.filter(v=>vn(v).toLowerCase().includes(E.q.toLowerCase())).map(v=>`<div class="card rw ev" data-e="inv" data-id="${v.id}"><div><b>${h(vn(v))}</b><div class="mu">Venta ${m(v.price)} · Costo ${m(v.cost)} · Mín. ${v.min_stock}</div></div>${stag(v)}</div>`).join('')||'<p class="mu">Aún no hay productos. Créalos en la pestaña Productos.</p>'};
 $('#eq').oninput=e=>{E.q=e.target.value;f()};f();
};

X.compras=()=>{
 $('#es').innerHTML=`<div class="est"><div><em>1</em><span>Agrega a tu <b>proveedor</b></span></div><div><em>2</em><span>Anota tu <b>pedido</b>: qué prendas y a qué costo</span></div><div><em>3</em><span>Cuando llegue, toca <b>Recibir</b>: el stock sube solo</span></div></div>`+
 `<div class="esh"><h2>Pedidos</h2><button class="btn s" data-e="newp">+ Pedido</button></div>`+
 (E.P.map(p=>`<div class="card"><div class="rw"><b>${h(p.suppliers?.name||'Sin proveedor')}</b><span class="etag ${p.status==='recibida'?'eok':p.status==='cancelada'?'ee':'ew'}">${p.status}</span></div><div class="mu">${p.created_at.slice(0,10)} · ${m(p.total)}</div>`+
  p.purchase_items.map(i=>`<div class="mu">• ${i.qty} × ${h(vn(E.V.find(v=>v.id===i.variant_id)))} @ ${m(i.unit_cost)}</div>`).join('')+
  (p.status==='pendiente'?`<div class="rw" style="margin-top:10px"><button class="btn s" data-e="recv" data-id="${p.id}">Recibir</button><button class="ib" data-e="cancp" data-id="${p.id}">Cancelar</button></div>`:'')+'</div>').join('')||'<div class="card mu">Aún no hay pedidos.</div>')+
 `<div class="esh"><h2>Proveedores</h2><button class="btn s" data-e="newsup">+ Proveedor</button></div>`+
 (E.S.map(s=>`<div class="card rw"><b>${h(s.name)}</b><span class="mu">${h(s.phone||'')}</span></div>`).join('')||'<div class="card mu">Agrega tu primer proveedor.</div>');
};

X.cuentas=()=>{
 const mf=E.mf||'todos',e0=ent(d=>d.startsWith(E.mes)),k=calc(e0),e=e0.filter(x=>mf==='todos'||x.k===mf),neg=k.n<0,
  ms=[...new Set([E.mes,...all().map(x=>x.d.slice(0,7))])].sort().reverse();
 $('#es').innerHTML=`<select id="emes" class="ei" aria-label="Mes">${ms.map(x=>`<option${x===E.mes?' selected':''}>${x}</option>`).join('')}</select>
 <div class="ehero${neg?' neg':''}" style="margin-top:12px"><small>Ganancia neta del mes</small><b>${m(k.n)}</b><div class="eeq"><div><small>Vendiste</small><i>${m(k.v)}</i></div><div><small>− Costo prendas</small><i>${m(k.c)}</i></div><div><small>− Gastos</small><i>${m(k.g)}</i></div></div></div>
 <div class="ek"><div><small>Ganancia bruta</small><b>${m(k.b)}</b></div><div><small>Compras de mercadería</small><b>${m(k.comp)}</b></div></div>
 <div class="esh"><h2>Movimientos</h2></div>
 <div class="eseg">${[['todos','Todos'],['ingreso','↑ Ingresos'],['gasto','↓ Gastos']].map(([f,n])=>`<button data-e="mf" data-k="${f}" aria-pressed="${mf===f}">${n}</button>`).join('')}</div>`+
 (e.map(x=>{const out=x.k==='gasto',v=x.k==='ingreso'&&(x.x>0||x.c.startsWith('Venta')),fd=new Date(x.d+'T12:00').toLocaleDateString('es-PE',{day:'numeric',month:'short'});
  const ac=x.s==='manual'?`<div class="ema"><button class="ib" data-e="editm" data-id="${x.id}">Editar</button><button class="ib" data-e="delm" data-id="${x.id}">Borrar</button></div>`:x.s==='venta'?`<div class="ema"><button class="ib" data-e="void" data-id="${x.sid}">Anular</button></div>`:'';
  return `<div class="card"><div class="emv"><div class="emi ${out?'out':'in'}" aria-hidden="true">${out?'↓':'↑'}</div><div><b>${h(x.c)}</b><div class="mu">${fd}${x.n?' · '+h(x.n):''}</div></div><div style="text-align:right"><b style="color:${out?'#C85A5A':'#4E8D5E'}">${out?'−':'+'}${m(x.a)}</b>${v?`<div class="mu">Ganancia ${m(x.a-x.x)}</div>`:''}</div>${ac}</div></div>`}).join('')||'<div class="card mu">Sin movimientos para mostrar. Toca <b>＋ Movimiento</b> para anotar uno.</div>');
 $('#emes').onchange=ev=>{E.mes=ev.target.value;X.cuentas()};
};

function mform(){
 const k=E.mk,sel=(v,n)=>`<option value="${v}"${k===v?' selected':''}>${n}</option>`;
 const hint={venta:'Para ventas que hiciste fuera de «Vender». Si vendes desde «Vender», el stock baja solo.',gasto:'Lo que gastas para atender el puesto: pasajes, almuerzo, bolsas…',ingreso:'Dinero que entra y no es una venta: aporte, préstamo, etc.'}[k];
 open(`<h2>Nuevo movimiento</h2><div class="mseg">${[['venta','🛍️','Venta'],['gasto','💸','Gasto'],['ingreso','➕','Otro ingreso']].map(([v,i,n])=>`<button type="button" data-e="mk" data-k="${v}" aria-pressed="${k===v}"><span>${i}</span>${n}</button>`).join('')}</div><p class="mu" style="margin:0 0 6px;font-size:.85rem">${hint}</p>`+
 (k==='venta'?`<label>Producto vendido<input id="mn" placeholder="Ej. Body 6-9 m lila"></label><div class="e2"><label>Vendí a (S/)<input id="mp" type="number" step="0.01" min="0" inputmode="decimal"></label><label>Me costó (S/)<input id="mx" type="number" step="0.01" min="0" inputmode="decimal"></label></div><label>Cantidad<input id="mq" type="number" min="1" value="1"></label><div class="card" id="mprev">Ganancia: S/ 0.00</div>`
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
 sec:b=>{E.sec=b.dataset.k;E.q='';draw()},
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
   row={kind:'ingreso',category:'Venta manual',amount:p*q,cost:x*q,note:$('#mn').value.trim()||null}}
  else{const a=+$('#ma').value,c=$('#mc').value.trim();if(!(a>0)||!c)return toast('Completa categoría y monto.',1);row={kind:k,category:c,amount:a,note:$('#mn').value.trim()||null}}
  row.entry_date=$('#md').value||today();
  if(await ok(sb.from('ledger').insert(row),'Guardado ✓')){dg.close();reload()}},
 editm:b=>{const l=E.L.find(x=>x.id===b.dataset.id);open(`<h2>Editar movimiento</h2><label>Tipo<select id="ek"><option value="ingreso"${l.kind==='ingreso'?' selected':''}>Ingreso / venta</option><option value="gasto"${l.kind==='gasto'?' selected':''}>Gasto</option></select></label><label>Categoría o producto<input id="ec2" value="${h(l.category)}"></label><div class="e2"><label>Monto (S/)<input id="ea" type="number" step="0.01" min="0" inputmode="decimal" value="${l.amount}"></label><label>Me costó (S/)<input id="ex" type="number" step="0.01" min="0" inputmode="decimal" value="${l.cost||0}"></label></div><div class="mu">El costo solo cuenta en ventas, para calcular la ganancia.</div><label>Nota<input id="en" value="${h(l.note||'')}"></label><label>Fecha<input id="ed" type="date" value="${l.entry_date}"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="savee" data-id="${l.id}">Guardar</button></div>`)},
 savee:async b=>{const k=$('#ek').value,a=+$('#ea').value,c=$('#ec2').value.trim();if(!(a>0)||!c)return toast('Completa categoría y monto.',1);
  if(await ok(sb.from('ledger').update({kind:k,category:c,amount:a,cost:k==='ingreso'?(+$('#ex').value||0):0,note:$('#en').value.trim()||null,entry_date:$('#ed').value||today()}).eq('id',b.dataset.id).eq('source','manual'),'Cambios guardados ✓')){dg.close();reload()}},
 void:async b=>{if(await ask('¿Anular la venta?','Devuelve las prendas al stock y la quita de Cuentas.','Sí, anular')&&await ok(sb.rpc('erp_void_sale',{p_sale:b.dataset.id}),'Venta anulada'))reload()},
 delm:async b=>{if(await ask('¿Borrar el movimiento?','Solo se borran los que registraste a mano.','Sí, borrar')&&await ok(sb.from('ledger').delete().eq('id',b.dataset.id).eq('source','manual'),'Borrado'))reload()}
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(b&&(dg.contains(b)||b.classList.contains('efab')||$('#v')?.contains(b)))A[b.dataset.e]?.(b)});
document.addEventListener('change',ev=>{const t=ev.target;
 if(t.id==='mk'){E.mk=t.value;mform()}
 if(t.classList?.contains('ecp')){const c=E.cart.find(x=>x.id===t.dataset.id);if(c){c.p=+t.value||0;vcart()}}});
document.addEventListener('input',ev=>{if(['mp','mx','mq'].includes(ev.target.id)){const p=+$('#mp').value||0,c=+$('#mx').value||0,q=parseInt($('#mq').value)||1;$('#mprev').innerHTML=`Vendes ${m(p*q)} · Ganancia <b>${m((p-c)*q)}</b>`}});

window.ERP_TABS=[['erp','ERP','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 15l3-4 3 3 4-6"/>']];
window.ERP={erp:async()=>{
 const v=$('#v');v.innerHTML='<p class="mu">Cargando ERP…</p>';
 const e=await load();
 if(e){v.innerHTML=`<div class="card"><h2>No se pudo cargar el ERP</h2><p class="mu">Revisa que ejecutaste supabase-erp.sql y supabase-erp-2.sql en Supabase → SQL Editor.</p><p class="mu">${h(e.message)}</p></div>`;return}
 draw();
}};
})();
