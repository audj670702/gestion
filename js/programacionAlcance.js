// SCaD Gestión · Participación de actividades · v0.16.15
const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roles=[{id:'DIRECCION',nombre:'Dirección'},{id:'OPERACION',nombre:'Operación'},{id:'INSTANCIA',nombre:'Instancia'}];
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const elegidos=(root,n)=>[...root.querySelectorAll(`[data-alcance="${n}"]:checked`)].map(x=>x.value);
const grupos=['Roles','Instancias','Usuarios'];
export function alcanceTexto(g) {
  if (!g) return 'Regla anterior';
  const v=g.visibilidad||{};
  const texto=v.todos?'Toda la organización':[v.porProyecto?'Por proyecto':'',...(v.roles||[]).map(r=>({DIRECCION:'Dirección',OPERACION:'Operación',INSTANCIA:'Instancia'}[r]||r)),v.instanciasIds?.length?`${v.instanciasIds.length} instancia(s)`:'',v.usuariosIds?.length?`${v.usuariosIds.length} usuario(s)`:''].filter(Boolean).join(' · ');
  return texto || (g.participantesIds?.length?'Sólo participantes y responsables':'');
}
export function alcanceFormulario(opc, g) {
  const v=g?.visibilidad||{}, selected=g||{}, global=v.todos===true;
  const opciones=(nombre,items,ids=[])=>{
    const elegidosSet=new Set((ids||[]).map(String));
    return `<div class="prg-alcance-lista" data-alcance-lista="${nombre}"><div class="prg-alcance-busqueda"><input type="search" placeholder="Buscar…" aria-label="Buscar ${nombre.toLowerCase()}" data-alcance-buscar><button type="button" data-alcance-limpiar="${nombre}">Limpiar</button></div><div class="prg-alcance-opciones">${items.map(x=>`<label class="check"><input type="checkbox" data-alcance="${nombre}" value="${escapeHtml(x.id)}" ${elegidosSet.has(String(x.id))?'checked':''}><span>${escapeHtml([x.folio,x.nombre].filter(Boolean).join(' · '))}</span></label>`).join('')||'<p class="muted xs">Sin opciones disponibles.</p>'}</div>${items.length?'<p class="muted xs" data-alcance-vacio hidden>Sin coincidencias.</p>':''}</div>`;
  };
  const modoBarra=(nombre,etiqueta)=>`<nav class="prg-part-subtabs" aria-label="Filtrar ${nombre.toLowerCase()}" data-alcance-modos="${nombre}"><button type="button" data-alcance-modo="todos" aria-pressed="true" class="on">Todos</button><button type="button" data-alcance-modo="seleccionados" aria-pressed="false">${etiqueta}<span data-alcance-modo-count="${nombre}"></span></button></nav>`;
  const proyectosEspecificos=(selected.proyectosIds||[]).length>0;
  const proyectosBarra=`<nav class="prg-part-subtabs" aria-label="Vinculación a proyectos"><button type="button" data-alcance-proyectos-modo="todos" aria-pressed="${!proyectosEspecificos}" class="${!proyectosEspecificos?'on':''}">Todos</button><button type="button" data-alcance-proyectos-modo="seleccionar" aria-pressed="${proyectosEspecificos}" class="${proyectosEspecificos?'on':''}">Seleccionar proyectos<span data-alcance-modo-count="Proyectos"></span></button></nav>`;
  const visTabs=[['Organizacion','Organización'],['Proyecto','Proyectos vinculados'],['Roles','Roles'],['Instancias','Instancias'],['Usuarios','Usuarios']];
  const visActiva=global?'Organizacion':v.porProyecto?'Proyecto':v.roles?.length?'Roles':v.instanciasIds?.length?'Instancias':v.usuariosIds?.length?'Usuarios':'Organizacion';
  const visBarra=`<nav class="prg-part-subtabs prg-vis-tabs" role="tablist" aria-label="Criterios de visibilidad">${visTabs.map(([k,et])=>`<button type="button" role="tab" id="prg-vis-tab-${k}" data-alcance-sub="${k}" aria-controls="prg-vis-pane-${k}" aria-selected="${visActiva===k}" tabindex="${visActiva===k?'0':'-1'}" class="${visActiva===k?'on':''}">${et}<span data-alcance-sub-count="${k}"></span></button>`).join('')}</nav>`;
  const visPane=(k,html)=>`<div role="tabpanel" id="prg-vis-pane-${k}" aria-labelledby="prg-vis-tab-${k}" data-alcance-sub-pane="${k}" ${visActiva===k?'':'hidden'}>${html}</div>`;
  const gruposHtml=[['Roles',roles,v.roles],['Instancias',opc.instancias||[],v.instanciasIds],['Usuarios',opc.usuarios||[],v.usuariosIds]].map(([nombre,items,ids])=>{
    const activos=global?[]:(ids||[]);
    return visPane(nombre,opciones(nombre,items,activos));
  }).join('');
  return `<div class="prg-alcance prg-participacion" data-alcance-root>
    <nav class="prg-part-tabs" role="tablist" aria-label="Participación">
      ${[['Proyectos','Proyectos'],['Visibilidad','Visibilidad'],['Participantes','Participantes']].map(([k,et],i)=>`<button type="button" role="tab" id="prg-tab-${k}" data-alcance-tab="${k}" aria-controls="prg-pane-${k}" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" class="${i===0?'on':''}">${et}<span data-alcance-tab-count="${k}"></span></button>`).join('')}
    </nav>
    <div class="prg-part-body">
      <section id="prg-pane-Proyectos" role="tabpanel" aria-labelledby="prg-tab-Proyectos" data-alcance-pane="Proyectos">
        ${proyectosBarra}
        <p class="prg-part-nota" data-alcance-proyectos-general ${proyectosEspecificos?'hidden':''}>Sin vincular proyectos específicos.</p>
        <div data-alcance-proyectos-listado ${proyectosEspecificos?'':'hidden'}>${opciones('Proyectos',opc.proyectos||[],selected.proyectosIds)}</div>
      </section>
      <section id="prg-pane-Visibilidad" role="tabpanel" aria-labelledby="prg-tab-Visibilidad" data-alcance-pane="Visibilidad" hidden>
        ${visBarra}
        ${visPane("Organizacion",`<label class="check prg-vis-global"><input type="checkbox" data-alcance-todos ${global?'checked':''}><span>Toda la organización</span></label>`)}
        ${visPane("Proyecto",`<div class="prg-vis-grupo"><label class="check"><input type="checkbox" data-alcance-proyecto ${!global&&v.porProyecto?'checked':''}><span>Proyectos vinculados</span><small data-alcance-proyecto-aviso hidden>Vincula un proyecto</small></label></div>`)}
        ${gruposHtml}
        <p class="prg-part-nota">Los participantes, el autor, el responsable y los administradores pueden consultar la actividad.</p>
      </section>
      <section id="prg-pane-Participantes" role="tabpanel" aria-labelledby="prg-tab-Participantes" data-alcance-pane="Participantes" hidden>
        ${modoBarra('Participantes','Seleccionados')}
        ${opciones('Participantes',opc.usuarios||[],selected.participantesIds)}
        <p class="prg-part-nota">Los participantes tienen acceso de consulta a la actividad.</p>
      </section>
    </div>
  </div>`;
}
export function leerAlcance(root) {
  const ids=n=>elegidos(root,n);
  const g={version:1,proyectosIds:ids('Proyectos'),participantesIds:ids('Participantes'),visibilidad:{todos:root.querySelector('[data-alcance-todos]').checked,porProyecto:root.querySelector('[data-alcance-proyecto]').checked,roles:ids('Roles'),instanciasIds:ids('Instancias'),usuariosIds:ids('Usuarios')}};
  const v=g.visibilidad;
  if(root.querySelector('[data-alcance-proyectos-modo="seleccionar"]')?.getAttribute('aria-pressed')==='true'&&!g.proyectosIds.length){activarTab(root,'Proyectos');throw Error('Selecciona al menos un proyecto o elige Todos.');}
  if(v.todos)Object.assign(v,{porProyecto:false,roles:[],instanciasIds:[],usuariosIds:[]});
  if(v.porProyecto&&!g.proyectosIds.length)throw Error('Vincula un proyecto para usar visibilidad por proyecto.');
  if(!v.todos&&!v.porProyecto&&!v.roles.length&&!v.instanciasIds.length&&!v.usuariosIds.length&&!g.participantesIds.length)throw Error('Selecciona quién puede ver la actividad o agrega participantes.');
  return g;
}
const limpiarGrupo=(root,n)=>root.querySelectorAll(`[data-alcance="${n}"]`).forEach(x=>x.checked=false);
function activarTab(root,k){
  root.querySelectorAll('[data-alcance-tab]').forEach(b=>{const on=b.dataset.alcanceTab===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
  root.querySelectorAll('[data-alcance-pane]').forEach(p=>p.hidden=p.dataset.alcancePane!==k);
  const body=root.querySelector('.prg-part-body');if(body)body.scrollTop=0;
}
function activarSub(root,k){
  root.querySelectorAll('[data-alcance-sub]').forEach(b=>{const on=b.dataset.alcanceSub===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
  root.querySelectorAll('[data-alcance-sub-pane]').forEach(p=>p.hidden=p.dataset.alcanceSubPane!==k);
}
function filtrarLista(lista){
  if(!lista)return;
  const q=norm(lista.querySelector('[data-alcance-buscar]')?.value), solo=lista.dataset.alcanceModo==='seleccionados';
  const filas=[...lista.querySelectorAll('.prg-alcance-opciones label')];
  filas.forEach(x=>x.hidden=!norm(x.textContent).includes(q)||(solo&&!x.querySelector('input').checked));
  const vacio=lista.querySelector('[data-alcance-vacio]');if(vacio){vacio.hidden=filas.some(x=>!x.hidden);vacio.textContent=solo&&!q?'Sin selecciones.':'Sin coincidencias.';}
}
function activarModo(root,barra,modo){
  barra.querySelectorAll('[data-alcance-modo]').forEach(b=>{const on=b.dataset.alcanceModo===modo;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  const lista=root.querySelector(`[data-alcance-lista="${barra.dataset.alcanceModos}"]`);
  lista.dataset.alcanceModo=modo;filtrarLista(lista);
}
function activarProyectos(root,modo){
  if(root.dataset.alcanceRestringido==='true')return;
  const todos=modo==='todos';
  root.querySelectorAll('[data-alcance-proyectos-modo]').forEach(b=>{const on=b.dataset.alcanceProyectosModo===modo;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  root.querySelector('[data-alcance-proyectos-listado]').hidden=todos;
  root.querySelector('[data-alcance-proyectos-general]').hidden=!todos;
  if(todos){limpiarGrupo(root,'Proyectos');const buscador=root.querySelector('[data-alcance-lista="Proyectos"] [data-alcance-buscar]');if(buscador)buscador.value='';}
  actualizar(root);
  root.dispatchEvent(new Event('change',{bubbles:true}));
}
function actualizar(root){
  for(const k of ['Proyectos','Participantes']){
    const n=elegidos(root,k).length, b=root.querySelector(`[data-alcance-tab-count="${k}"]`);
    b.textContent=k==='Proyectos'&&root.querySelector('[data-alcance-proyectos-modo="todos"]').getAttribute('aria-pressed')==='true'?'Todos':n?String(n):'';
    root.querySelector(`[data-alcance-modo-count="${k}"]`).textContent=n?String(n):'';
    filtrarLista(root.querySelector(`[data-alcance-lista="${k}"]`));
  }
  const global=root.querySelector('[data-alcance-todos]').checked, proyecto=root.querySelector('[data-alcance-proyecto]');
  // El criterio sólo es seleccionable si existe un proyecto; si ya estaba marcado y se quita
  // el último vínculo, se desmarca para no conservar una regla imposible.
  const sinProyectos=!elegidos(root,'Proyectos').length;
  const restringido=root.dataset.alcanceRestringido==='true';
  if(sinProyectos&&!restringido)proyecto.checked=false;
  proyecto.disabled=restringido||sinProyectos;
  root.querySelector('[data-alcance-proyecto-aviso]').hidden=!sinProyectos;
  const n=Number(proyecto.checked)+grupos.reduce((sum,k)=>sum+elegidos(root,k).length,0);
  root.querySelector('[data-alcance-tab-count="Visibilidad"]').textContent=global?'Todos':n?String(n):'';
  root.querySelector('[data-alcance-sub-count="Organizacion"]').textContent=global?'✓':'';
  root.querySelector('[data-alcance-sub-count="Proyecto"]').textContent=proyecto.checked?'✓':'';
  for(const k of grupos){
    const n=elegidos(root,k).length;
    root.querySelector(`[data-alcance-sub-count="${k}"]`).textContent=n?String(n):'';
    filtrarLista(root.querySelector(`[data-alcance-lista="${k}"]`));
  }
}
export function conectarAlcance(root, { restringido=false }={}){
  const el=root.querySelector('[data-alcance-root]');if(!el)return;
  if(restringido){el.dataset.alcanceRestringido='true';el.querySelectorAll('input,[data-alcance-limpiar],[data-alcance-proyectos-modo]').forEach(x=>x.disabled=true);}
  actualizar(el);
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-alcance-tab],[data-alcance-sub],[data-alcance-modo],[data-alcance-proyectos-modo],[data-alcance-limpiar]');if(!t)return;
  const root=t.closest('[data-alcance-root]');if(!root)return;
  if(t.dataset.alcanceTab){activarTab(root,t.dataset.alcanceTab);return;}
  if(t.dataset.alcanceSub){activarSub(root,t.dataset.alcanceSub);return;}
  if(t.dataset.alcanceModo){activarModo(root,t.closest('[data-alcance-modos]'),t.dataset.alcanceModo);return;}
  if(t.disabled)return;
  if(t.dataset.alcanceProyectosModo){activarProyectos(root,t.dataset.alcanceProyectosModo);return;}
  limpiarGrupo(root,t.dataset.alcanceLimpiar);
  const input=root.querySelector(`[data-alcance-lista="${t.dataset.alcanceLimpiar}"] [data-alcance-buscar]`);
  if(input){input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));}
  actualizar(root);
  root.dispatchEvent(new Event('change',{bubbles:true}));
});
document.addEventListener('keydown',e=>{
  const t=e.target.closest('[data-alcance-tab],[data-alcance-sub]');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const root=t.closest('[data-alcance-root]'), sub=Boolean(t.dataset.alcanceSub), botones=[...root.querySelectorAll(sub?'[data-alcance-sub]':'[data-alcance-tab]')],i=botones.indexOf(t);
  const j=e.key==='Home'?0:e.key==='End'?botones.length-1:(i+(e.key==='ArrowLeft'?-1:1)+botones.length)%botones.length;
  e.preventDefault();if(sub)activarSub(root,botones[j].dataset.alcanceSub);else activarTab(root,botones[j].dataset.alcanceTab);botones[j].focus();
});
document.addEventListener('input',e=>{
  if(!e.target.matches('[data-alcance-buscar]'))return;
  filtrarLista(e.target.closest('[data-alcance-lista]'));
});
document.addEventListener('change',e=>{
  const t=e.target,root=t.closest('[data-alcance-root]');if(!root)return;
  const global=root.querySelector('[data-alcance-todos]');
  if(t.matches('[data-alcance-todos]')&&t.checked){
    root.querySelector('[data-alcance-proyecto]').checked=false;
    grupos.forEach(k=>limpiarGrupo(root,k));
  }else if(t.matches('[data-alcance-proyecto]')&&t.checked)global.checked=false;
  else if(t.checked&&grupos.includes(t.dataset.alcance))global.checked=false;
  actualizar(root);
});