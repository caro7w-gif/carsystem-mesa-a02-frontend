'use strict';
const $ = id => document.getElementById(id);
let token = null, paths = [], rows = [], offset = 0, generation = 0;
const limit = 100;
function status(message, error=false){$('status').textContent=message;$('status').className='alert '+(error?'alert-bad':'alert-steel');}
async function request(path, options={}){
  const headers = new Headers(options.headers || {});
  if(token) headers.set('Authorization','Bearer '+token);
  let response;
  try { response=await fetch(path,{...options,headers,cache:'no-store'}); } catch { throw new Error('No se pudo conectar al backend. Abra http://127.0.0.1:8000/portal/'); }
  if(!response.ok){let body;try{body=await response.json();}catch{};if(response.status===401 && token) logout();throw new Error(`${response.status}: ${typeof body?.detail==='string'?body.detail:response.statusText}`);}
  return response.json();
}
function logout(){token=null;generation++;rows=[];$('records').replaceChildren();$('workspace').hidden=true;$('login').hidden=false;$('logout').hidden=true;$('login').reset();$('identity').textContent='';status('Sesión cerrada.');}
function render(){const table=$('records');table.replaceChildren();const term=$('filter').value.toLocaleLowerCase();const filtered=rows.filter(r=>JSON.stringify(r).toLocaleLowerCase().includes(term));const cols=[...new Set(rows.flatMap(Object.keys))];const head=table.createTHead().insertRow();for(const col of cols){const th=document.createElement('th');th.textContent=col;head.append(th);}const body=table.createTBody();for(const row of filtered){const tr=body.insertRow();for(const col of cols){const value=row[col];tr.insertCell().textContent=value==null?'—':typeof value==='object'?JSON.stringify(value):String(value);}}$('page').textContent=`Desde ${offset+1} · ${rows.length} registros (${filtered.length} visibles)`;$('prev').disabled=offset===0;$('next').disabled=rows.length<limit;}
async function load(){const id=++generation;const path=$('resource').value;if(!paths.includes(path)||!token)return;rows=[];render();$('path').textContent=path;status('Consultando…');try{const result=await request(`${path}?limit=${limit}&offset=${offset}`);if(id!==generation)return;if(!Array.isArray(result))throw new Error('La respuesta no es una lista.');rows=result;render();status(rows.length?'Consulta real completada.':'No hay registros en esta página.');}catch(e){if(id!==generation)return;status(e.message,true);}}
$('login').addEventListener('submit',async e=>{e.preventDefault();const button=e.currentTarget.querySelector('button');button.disabled=true;try{const form=new FormData(e.currentTarget);const result=await request('/auth/login',{method:'POST',body:new URLSearchParams({username:form.get('email'),password:form.get('password')})});token=result.access_token;const me=await request('/auth/me');const spec=await request('/openapi.json');paths=Object.entries(spec.paths).filter(([p,methods])=>/^\/api\/(?:views\/)?[a-z_]+$/.test(p)&&methods.get).map(([p])=>p).sort();if(!paths.length)throw new Error('No hay recursos de consulta publicados.');$('resource').replaceChildren(...paths.map(p=>new Option(p.replace('/api/',''),p)));$('identity').textContent=`${me.nombre} · ${me.rol}`;$('login').reset();$('login').hidden=true;$('workspace').hidden=false;$('logout').hidden=false;offset=0;await load();}catch(err){logout();status(err.message,true);}finally{button.disabled=false;}});
$('logout').onclick=logout;$('resource').onchange=()=>{offset=0;$('filter').value='';load();};$('reload').onclick=load;$('filter').oninput=render;$('prev').onclick=()=>{offset=Math.max(0,offset-limit);load();};$('next').onclick=()=>{offset+=limit;load();};
request('/openapi.json').then(()=>status('API disponible. Ingrese con un usuario real del backend.')).catch(e=>status(e.message,true));
