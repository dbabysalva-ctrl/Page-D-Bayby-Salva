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

function draw(){
 const t=[['resumen','Dashboard'],['ventas','Vender'],['inventario','Inventario'],['compras','Compras'],['cuentas','Cuentas']];
 $('#v').innerHTML='<h1>ERP</h1><div class="eseg">'+t.map(([k,n])=>`<button data-e="sec" data-k="${k}" aria-pressed="${E.sec===k}">${n}</button>`).join('')+'</div><div id="es"></div>';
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
 $('#es').innerHTML=`<div class="eseg">${[['hoy','Hoy'],['7d','7 días'],['mes','Este mes']].map(([p,n])=>`<button data-e="per" data-k="${p}" aria-pressed="${E.per===p}">${n}</button>`).join('')}</div>`+
 (nocost?`<div class="alert">⚠️ ${nocost} prenda(s) con stock no tienen <b>costo</b>: la ganancia sale inflada. Cárgalo en Inventario.</div>`:'')+
 `<div class="ek"><div><small>Ventas</small><b>${m(k.v)}</b></div><div class="hi"><small>Ganancia neta</small><b>${m(k.n)}</b></div><div><small>Costo de lo vendido</small><b>${m(k.c)}</b></div><div><small>Ganancia bruta</small><b>${m(k.b)}</b></div><div><small>Gastos del puesto</small><b>${m(k.g)}</b></div><div><small>Invertido en mercadería</small><b>${m(k.comp)}</b></div><div style="grid-column:1/-1"><small>Inventario actual (a costo)</small><b>${m(sum(E.V,v=>v.stock*v.cost))}</b></div></div>`+
 `<h2>Últimos 7 días</h2><div class="card"><div class="ebar">${bd.map(x=>`<div class="ecol"><div class="ebp"><i style="height:${x.v/mx*100}px;background:#B8B0E2"></i><i style="height:${Math.max(0,x.b)/mx*100}px;background:#C4E477"></i></div>${new Date(x.d+'T12:00').toLocaleDateString('es-PE',{weekday:'short'})}</div>`).join('')}</div><div class="mu"><span style="color:#8E84C8">■</span> Ventas · <span style="color:#9ec04a">■</span> Ganancia bruta</div></div>`+
 `<h2>De dónde vienen las ventas</h2><div class="card">${bars(src)}</div><h2>En qué gastas</h2><div class="card">${bars(gc)}</div>`+
 (pend.length?`<div class="alert"><b>${pend.length}</b> pedido(s) a proveedores por recibir.</div>`:'')+
 `<h2>Por reponer (${low.length})</h2>`+(low.length?low.slice(0,8).map(v=>`<div class="card rw"><span>${h(vn(v))}</span>${stag(v)}</div>`).join(''):'<div class="card mu">Todo en orden 🎉</div>');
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
 $('#es').innerHTML='<input id="eq" class="ei" placeholder="Buscar…" value="'+h(E.q)+'"><div id="el" style="margin-top:10px"></div>';
 const f=()=>{$('#el').innerHTML=E.V.filter(v=>vn(v).toLowerCase().includes(E.q.toLowerCase())).map(v=>`<div class="card rw ev" data-e="inv" data-id="${v.id}"><div><b>${h(vn(v))}</b><div class="mu">Venta ${m(v.price)} · Costo ${m(v.cost)} · Mín. ${v.min_stock}</div></div>${stag(v)}</div>`).join('')||'<p class="mu">Aún no hay productos. Créalos en la pestaña Productos.</p>'};
 $('#eq').oninput=e=>{E.q=e.target.value;f()};f();
};

X.compras=()=>{
 $('#es').innerHTML=`<div class="rw"><h2>Pedidos</h2><button class="btn s" data-e="newp">+ Pedido</button></div>`+
 (E.P.map(p=>`<div class="card"><div class="rw"><b>${h(p.suppliers?.name||'Sin proveedor')}</b><span class="etag ${p.status==='recibida'?'eok':p.status==='cancelada'?'ee':'ew'}">${p.status}</span></div><div class="mu">${p.created_at.slice(0,10)} · ${m(p.total)}</div>`+
  p.purchase_items.map(i=>`<div class="mu">• ${i.qty} × ${h(vn(E.V.find(v=>v.id===i.variant_id)))} @ ${m(i.unit_cost)}</div>`).join('')+
  (p.status==='pendiente'?`<div class="rw" style="margin-top:10px"><button class="btn s" data-e="recv" data-id="${p.id}">Recibir</button><button class="ib" data-e="cancp" data-id="${p.id}">Cancelar</button></div>`:'')+'</div>').join('')||'<div class="card mu">Aún no hay pedidos.</div>')+
 `<div class="rw"><h2>Proveedores</h2><button class="btn s" data-e="newsup">+ Proveedor</button></div>`+
 (E.S.map(s=>`<div class="card rw"><b>${h(s.name)}</b><span class="mu">${h(s.phone||'')}</span></div>`).join('')||'<div class="card mu">Agrega tu primer proveedor.</div>');
};

X.cuentas=()=>{
 const e=ent(d=>d.startsWith(E.mes)),k=calc(e),
  ms=[...new Set([E.mes,...all().map(x=>x.d.slice(0,7))])].sort().reverse();
 $('#es').innerHTML=`<div class="rw"><select id="emes" style="max-width:150px">${ms.map(x=>`<option${x===E.mes?' selected':''}>${x}</option>`).join('')}</select><button class="btn s" data-e="newm">+ Movimiento</button></div>
 <div class="ek" style="margin-top:12px"><div><small>Ventas</small><b>${m(k.v)}</b></div><div><small>Ganancia bruta</small><b>${m(k.b)}</b></div><div><small>Gastos del puesto</small><b>${m(k.g)}</b></div><div class="hi"><small>Ganancia neta</small><b>${m(k.n)}</b></div><div style="grid-column:1/-1"><small>Compras de mercadería del mes</small><b>${m(k.comp)}</b></div></div>
 <h2>Movimientos</h2>`+(e.map(x=>{const v=x.k==='ingreso'&&(x.x>0||x.c.startsWith('Venta'));return `<div class="card rw"><div><b>${h(x.c)}</b><div class="mu">${x.d}${x.n?' · '+h(x.n):''}</div></div><div style="text-align:right"><b style="color:${x.k==='gasto'?'#C85A5A':'#4E8D5E'}">${x.k==='gasto'?'−':'+'}${m(x.a)}</b>${v?`<div class="mu">Ganancia ${m(x.a-x.x)}</div>`:''}${x.s==='manual'?`<div><button class="ib" data-e="editm" data-id="${x.id}">Editar</button> <button class="ib" data-e="delm" data-id="${x.id}">Borrar</button></div>`:x.s==='venta'?`<div><button class="ib" data-e="void" data-id="${x.sid}">Anular</button></div>`:''}</div></div>`}).join('')||'<div class="card mu">Sin movimientos este mes.</div>');
 $('#emes').onchange=ev=>{E.mes=ev.target.value;X.cuentas()};
};

function mform(){
 const k=E.mk,sel=(v,n)=>`<option value="${v}"${k===v?' selected':''}>${n}</option>`;
 open(`<h2>Nuevo movimiento</h2><label>¿Qué registras?<select id="mk">${sel('venta','Venta (precio y costo)')}${sel('gasto','Gasto del puesto')}${sel('ingreso','Otro ingreso')}</select></label>`+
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
 newm:()=>{E.mk='venta';mform()},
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
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(b&&(dg.contains(b)||$('#v')?.contains(b)))A[b.dataset.e]?.(b)});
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
