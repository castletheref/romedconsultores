// ROMED contact: fail closed until both security layers are configured.
export const config = {path:"/.netlify/functions/contact",rateLimit:{action:"rate_limit",aggregateBy:["ip","domain"],windowLimit:10,windowSize:60}};
const endpoint = 'https://script.google.com/macros/s/AKfycbxo68AAPyzoYWSZZ70AQpP_RPehifa9T99kOLO8XKBBsxB1XW1FbC_h57kXfEpRz9Jn/exec';
const services = ['Pensión IMSS','Modalidad 40','Apoyo por desempleo','Préstamos para pensionados','Cambio de Afore en efectivo','Mejoravit','FONACOT'];
const demo = {nombre:'PRUEBA ROMED',telefono:'8100000000',correo:'prueba@example.com',servicio:'Modalidad 40',mensaje:'PRUEBA DE INTEGRACIÓN ROMED - NETLIFY'};
const reply = (status,data) => new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
const deny = (status,message) => reply(status,{success:false,message});
const liveHosts = ['romedconsultores.netlify.app','romedconsultores.com','www.romedconsultores.com'];
export default async function(request, context) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const preview = host === 'deploy-preview-1--romedconsultores.netlify.app' || host === 'feature-romed-v2--romedconsultores.netlify.app';
  const key = process.env.ROMED_BRIDGE_SECRET || '';
  const sitekey = process.env.ROMED_TURNSTILE_SITE_KEY || '';
  const captchaSecret = process.env.ROMED_TURNSTILE_SECRET_KEY || '';
  const ready = /^[a-f0-9]{64}$/i.test(key) && !!sitekey && !!captchaSecret;
  const dummy = /^[123]x0{5}/.test(sitekey) || /^[123]x0{5}/.test(captchaSecret);
  const live = ready && !dummy && process.env.ROMED_CONTACT_LIVE === 'true' && liveHosts.includes(host);
  const mode = live ? 'live' : ready && preview ? 'demo' : 'disabled';
  if (request.method === 'GET') return reply(200,{mode,sitekey:mode==='disabled'?undefined:sitekey,demo:mode==='demo'?demo:undefined});
  if (request.method !== 'POST') return deny(405,'Método no permitido.');
  if (mode === 'disabled') return deny(403,'Formulario no habilitado.');
  if (request.headers.get('origin') !== url.origin || !/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) return deny(403,'Origen de solicitud no permitido.');
  try {
    const body = await request.text();
    if (!body || body.length > 10000) return deny(400,'Solicitud no válida.');
    let raw;
    try { raw=JSON.parse(body); } catch (_) { return deny(400,'Solicitud no válida.'); }
    if (!raw || typeof raw!=='object' || Array.isArray(raw)) return deny(400,'Solicitud no válida.');
    const clean = k => typeof raw[k] === 'string' ? raw[k].trim() : '';
    const data = {nombre:clean('nombre'),telefono:clean('telefono').replace(/[\s()+-]/g,''),correo:clean('correo'),servicio:clean('servicio'),mensaje:clean('mensaje'),privacidad:raw.privacidad===true?'true':'',website:clean('website')};
    if (data.website || !data.privacidad || data.nombre.length<3 || data.nombre.length>100 || !/^(?:52)?\d{10}$/.test(data.telefono) || (data.correo && (data.correo.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo))) || !services.includes(data.servicio) || data.mensaje.length>600) return deny(400,'Revisa los datos y acepta el aviso de privacidad.');
    if (mode==='demo' && Object.keys(demo).some(k=>data[k]!==demo[k])) return deny(400,'La vista previa solo permite los datos ficticios de prueba.');
    const token=clean('turnstileToken');
    if (!token || token.length>2048) return deny(400,'Completa la verificación de seguridad.');
    const captchaBody=new URLSearchParams({secret:captchaSecret,response:token});
    if(context?.ip) captchaBody.set('remoteip',context.ip);
    const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:captchaBody,signal:AbortSignal.timeout(5000)});
    if(!verification.ok) return deny(503,'Verificación no disponible. Intenta más tarde.');
    const check=await verification.json();
    if(check.success!==true || (!dummy && (check.hostname!==host || check.action!=='romed_contact'))) return deny(403,'Verificación de seguridad no válida. Vuelve a realizarla.');
    const health=await fetch(endpoint,{cache:'no-store',redirect:'follow',signal:AbortSignal.timeout(5000)});
    if(!health.ok || (await health.json()).securityVersion!==2) return deny(503,'Servicio de contacto en mantenimiento.');
    const response=await fetch(endpoint,{method:'POST',body:new URLSearchParams({...data,bridge_key:key,bridge_mode:mode}),redirect:'follow',signal:AbortSignal.timeout(18000)});
    if(!response.ok) throw Error('Upstream');
    const result=await response.json();
    if(result.securityVersion!==2) throw Error('Upstream version');
    if(result.code==='RATE_LIMIT') return deny(429,'Has alcanzado el límite de envíos. Intenta más tarde.');
    if(result.success!==true) return deny(422,'No se pudo registrar la solicitud. Revisa los datos o contacta por teléfono.');
    return reply(200,{success:true,notificacionEnviada:result.notificacionEnviada===true});
  } catch (_) { return deny(502,'No se pudo confirmar el registro. Antes de reenviar, verifica si ya se recibió la solicitud.'); }
}
