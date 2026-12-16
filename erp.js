/* D’Baby Salva · ERP — se carga desde admin.html y usa su sesión de Supabase (sb). */
(()=>{
const E={sec:'resumen',mes:new Date().toLocaleDateString('sv').slice(0,7),cart:[],q:'',pay:'Efectivo',V:[],S:[],P:[],L:[],W:[],po:null};
const m=n=>'S/ '+(+n||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
const vn=v=>v?(v.products?.name||'Producto')+' · '+v.size+' · '+v.color:'(eliminado)';
const css=document.createElement('style');
css.textContent=`.eseg{display:flex;gap:6px;overflow-x:auto;margin:6px 0 14px;scrollbar-width:none}.eseg button{border:1px solid var(--bd);background:#fff;border-radius:999px;padding:7px 14px;font-weight:600;white-space:nowrap}.eseg button[aria-pressed=true]{background:var(--sf);color:var(--pd);border-color:var(--pl)}.ek{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.ek div{background:var(--sf);border-radius:14px;padding:12px}.ek small{color:var(--mu)}.ek b{display:block;font-size:1.25rem;color:var(--pd)}.etag{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:700}.eok{background:#EAF6ED;color:#4E8D5E}.ew{background:#FDF5E6;color:#9a6a1c}.ee{background:#FDECEC;color:#C85A5A}.eq{display:flex;align-items:center;gap:8px}.eq button{width:32px;height:32px;border-radius:9px;border:1px solid var(--bd);background:#fff;font-size:1.1rem}dialog#edlg{border:0;border-radius:20px;padding:0;width:92%;max-width:440px;background:var(--bg,#FDFCFF);color:inherit}dialog#edlg::backdrop{background:rgba(38,33,56,.5)}#edlg label{display:block;margin:8px 0;font-size:.85rem}#edlg input,#edlg select,.ei{width:100%}.ev{cursor:pointer}`;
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
  sb.from('orders').select('id,code,total,status,created_at').in('status',['pagado','preparando','enviado','entregado']).order('created_at',{ascending:false}).limit(1000)]);
 const bad=r.find(x=>x.error);if(bad)return bad.error;
 [E.V,E.S,E.P,E.L,E.W]=r.map(x=>x.data);E.V.sort((a,b)=>vn(a).localeCompare(vn(b)));return null;
}
const ent=()=>[...E.L.map(l=>({d:l.entry_date,k:l.kind,c:l.category,a:+l.amount,n:l.note||'',s:l.source,id:l.id})),
 ...E.W.map(o=>({d:o.created_at.slice(0,10),k:'ingreso',c:'Venta web',a:+o.total,n:o.code||'',s:'web'}))]
 .filter(x=>x.d.startsWith(E.mes)).sort((a,b)=>b.d.localeCompare(a.d));
const stag=v=>v.stock<=0?'<span class="etag ee">Agotado</span>':v.stock<=v.min_stock?`<span class="etag ew">Pocas: ${v.stock}</span>`:`<span class="etag eok">${v.stock}</span>`;

function draw(){
 const t=[['resumen','Resumen'],['ventas','Ventas'],['inventario','Inventario'],['compras','Compras'],['cuentas','Cuentas']];
 $('#v').innerHTML='<h1>ERP</h1><div class="eseg">'+t.map(([k,n])=>`<button data-e="sec" data-k="${k}" aria-pressed="${E.sec===k}">${n}</button>`).join('')+'</div><div id="es"></div>';
 X[E.sec]();
}
async function reload(sec){const e=await load();if(e)return toast(e.message,1);if(sec)E.sec=sec;draw()}
const X={};

X.resumen=()=>{
 const e=ent(),ing=sum(e.filter(x=>x.k==='ingreso'),x=>x.a),gas=sum(e.filter(x=>x.k==='gasto'),x=>x.a),
  tie=sum(e.filter(x=>x.c==='Venta en tienda'),x=>x.a),web=sum(e.filter(x=>x.c==='Venta web'),x=>x.a),
  low=E.V.filter(v=>v.stock<=v.min_stock),pend=E.P.filter(p=>p.status==='pendiente');
 $('#es').innerHTML=`<p class="mu">Mes: <b>${E.mes}</b> (cámbialo en Cuentas)</p><div class="ek"><div><small>Ingresos</small><b>${m(ing)}</b></div><div><small>Gastos</small><b>${m(gas)}</b></div><div><small>Utilidad</small><b>${m(ing-gas)}</b></div><div><small>Inventario (a costo)</small><b>${m(sum(E.V,v=>v.stock*v.cost))}</b></div><div><small>Tienda física</small><b>${m(tie)}</b></div><div><small>Página web</small><b>${m(web)}</b></div></div>`+
 (pend.length?`<div class="alert"><b>${pend.length}</b> pedido(s) a proveedores por recibir.</div>`:'')+
 `<h2>Por reponer (${low.length})</h2>`+(low.length?low.slice(0,10).map(v=>`<div class="card rw"><span>${h(vn(v))}</span>${stag(v)}</div>`).join(''):'<div class="card mu">Todo en orden 🎉</div>');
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
 const tot=sum(E.cart,c=>c.q*E.V.find(v=>v.id===c.id).price);
 $('#ec').innerHTML=E.cart.length?E.cart.map(c=>{const v=E.V.find(x=>x.id===c.id);return `<div class="card rw"><div><b>${h(vn(v))}</b><div class="mu">${m(v.price)}</div></div><div class="eq"><button data-e="qty" data-id="${c.id}" data-d="-1">−</button><b>${c.q}</b><button data-e="qty" data-id="${c.id}" data-d="1">+</button></div></div>`}).join('')+
  `<label>Forma de pago<select id="epay">${['Efectivo','Yape','Plin','Tarjeta'].map(p=>`<option${p===E.pay?' selected':''}>${p}</option>`).join('')}</select></label><button class="btn" style="width:100%" data-e="sell">Cobrar ${m(tot)}</button>`:'<div class="card mu">Toca una prenda para agregarla.</div>';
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
 const e=ent(),ing=sum(e.filter(x=>x.k==='ingreso'),x=>x.a),gas=sum(e.filter(x=>x.k==='gasto'),x=>x.a),
  ms=[...new Set([E.mes,...[...E.L.map(l=>l.entry_date),...E.W.map(o=>o.created_at)].map(d=>d.slice(0,7))])].sort().reverse(),
  cats={};e.filter(x=>x.k==='gasto').forEach(x=>cats[x.c]=(cats[x.c]||0)+x.a);
 $('#es').innerHTML=`<div class="rw"><select id="emes" style="max-width:150px">${ms.map(x=>`<option${x===E.mes?' selected':''}>${x}</option>`).join('')}</select><button class="btn s" data-e="newm">+ Movimiento</button></div>
 <div class="ek" style="margin-top:12px"><div><small>Ingresos</small><b>${m(ing)}</b></div><div><small>Gastos</small><b>${m(gas)}</b></div><div style="grid-column:1/-1"><small>Utilidad del mes</small><b>${m(ing-gas)}</b></div></div>`+
 (Object.keys(cats).length?'<h2>Gastos por categoría</h2><div class="card">'+Object.entries(cats).map(([c,a])=>`<div class="rw"><span>${h(c)}</span><b>${m(a)}</b></div>`).join('')+'</div>':'')+
 '<h2>Movimientos</h2>'+(e.map(x=>`<div class="card rw"><div><b>${h(x.c)}</b><div class="mu">${x.d}${x.n?' · '+h(x.n):''}</div></div><div style="text-align:right"><b style="color:${x.k==='gasto'?'#C85A5A':'#4E8D5E'}">${x.k==='gasto'?'−':'+'}${m(x.a)}</b>${x.s==='manual'?`<div><button class="ib" data-e="delm" data-id="${x.id}">Borrar</button></div>`:''}</div></div>`).join('')||'<div class="card mu">Sin movimientos este mes.</div>');
 $('#emes').onchange=ev=>{E.mes=ev.target.value;X.cuentas()};
};

function pod(){
 const p=E.po;
 open(`<h2>Nuevo pedido</h2><label>Proveedor<select id="ps">${opts(E.S,s=>s.name,p.s)||'<option value="">(crea un proveedor primero)</option>'}</select></label>`+
 p.l.map((l,i)=>`<div class="rw"><span>${l.q} × ${h(vn(E.V.find(v=>v.id===l.v)))} · ${m(l.c)}</span><button class="ib" data-e="pdel" data-i="${i}">×</button></div>`).join('')+
 `<label>Producto<select id="pv">${opts(E.V,vn)}</select></label><div class="rw"><label>Cantidad<input id="pq" type="number" min="1" value="1"></label><label>Costo unit.<input id="pc" type="number" step="0.01" min="0"></label></div><button class="btn s" data-e="pline">Agregar línea</button><div class="rw" style="margin-top:14px"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="psave">Guardar · ${m(sum(p.l,l=>l.q*l.c))}</button></div>`);
}
const keepS=()=>{if(E.po&&$('#ps'))E.po.s=$('#ps').value};

const A={
 sec:b=>{E.sec=b.dataset.k;E.q='';draw()},
 add:b=>{const v=E.V.find(x=>x.id===b.dataset.id),c=E.cart.find(x=>x.id===v.id);if(c){if(c.q<v.stock)c.q++;else toast('No hay más stock',1)}else E.cart.push({id:v.id,q:1});vcart()},
 qty:b=>{const c=E.cart.find(x=>x.id===b.dataset.id),v=E.V.find(x=>x.id===c.id);c.q=Math.min(v.stock,c.q+(+b.dataset.d));if(c.q<=0)E.cart=E.cart.filter(x=>x!==c);vcart()},
 sell:async()=>{E.pay=$('#epay').value;const r=await ok(sb.rpc('erp_register_sale',{p_items:E.cart.map(c=>({variant_id:c.id,qty:c.q})),p_payment:E.pay}),'Venta registrada ✓');if(r){E.cart=[];reload()}},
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
 newm:()=>open(`<h2>Nuevo movimiento</h2><label>Tipo<select id="mk"><option value="gasto">Gasto</option><option value="ingreso">Ingreso</option></select></label><label>Categoría<input id="mc" list="mcl" placeholder="Alquiler, Bolsas, Publicidad…"></label><datalist id="mcl"><option>Alquiler</option><option>Sueldos</option><option>Empaques</option><option>Envíos</option><option>Publicidad</option><option>Servicios</option></datalist><label>Monto (S/)<input id="ma" type="number" step="0.01" min="0"></label><label>Fecha<input id="md" type="date" value="${new Date().toLocaleDateString('sv')}"></label><label>Nota<input id="mn"></label><div class="rw"><button class="btn ghost" onclick="edlg.close()">Cancelar</button><button class="btn" data-e="savem">Guardar</button></div>`),
 savem:async()=>{const a=+$('#ma').value,c=$('#mc').value.trim();if(!(a>0)||!c)return toast('Completa categoría y monto.',1);if(await ok(sb.from('ledger').insert({kind:$('#mk').value,category:c,amount:a,entry_date:$('#md').value,note:$('#mn').value.trim()||null}),'Movimiento guardado')){dg.close();reload()}},
 delm:async b=>{if(await ask('¿Borrar el movimiento?','Solo se borran los que registraste a mano.','Sí, borrar')&&await ok(sb.from('ledger').delete().eq('id',b.dataset.id).eq('source','manual'),'Borrado'))reload()}
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(b&&(dg.contains(b)||$('#v')?.contains(b)))A[b.dataset.e]?.(b)});

window.ERP_TABS=[['erp','ERP','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 15l3-4 3 3 4-6"/>']];
window.ERP={erp:async()=>{
 const v=$('#v');v.innerHTML='<p class="mu">Cargando ERP…</p>';
 const e=await load();
 if(e){v.innerHTML=`<div class="card"><h2>Falta preparar la base de datos</h2><p class="mu">Ejecuta <b>supabase-erp.sql</b> en Supabase → SQL Editor y vuelve a abrir esta pestaña.</p><p class="mu">${h(e.message)}</p></div>`;return}
 draw();
}};
})();
