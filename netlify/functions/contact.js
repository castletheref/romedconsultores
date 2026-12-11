// ROMED contact bridge. Same-origin requests avoid browser CORS issues.
const endpoint = 'https://script.google.com/macros/s/AKfycbxo68AAPyzoYWSZZ70AQpP_RPehifa9T99kOLO8XKBBsxB1XW1FbC_h57kXfEpRz9Jn/exec';
const services = ['Pensión IMSS','Modalidad 40','Apoyo por desempleo','Préstamos para pensionados','Cambio de Afore en efectivo','Mejoravit','FONACOT'];
const demo = {nombre:'PRUEBA ROMED',telefono:'8100000000',correo:'prueba@example.com',servicio:'Modalidad 40',mensaje:'PRUEBA DE INTEGRACIÓN ROMED - NETLIFY'};
const reply = (statusCode, data) => ({statusCode, headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'},body:JSON.stringify(data)});
exports.handler = async (event) => {
  let host = '';
  try { host = new URL(event.rawUrl || '').hostname.toLowerCase(); } catch (_) {}
  const preview = /^(deploy-preview-\d+|feature-romed-v2)--romedconsultores\.netlify\.app$/.test(host);
  const live = process.env.ROMED_CONTACT_LIVE === 'true' && ['romedconsultores.netlify.app','romedconsultores.com','www.romedconsultores.com'].includes(host);
  const mode = live ? 'live' : preview ? 'demo' : 'disabled';
  if (event.httpMethod === 'GET') return reply(200,{mode, demo: mode === 'demo' ? demo : undefined});
  if (event.httpMethod !== 'POST') return reply(405,{success:false,message:'Método no permitido.'});
  if (mode === 'disabled') return reply(403,{success:false,message:'Formulario no habilitado.'});
  if (event.isBase64Encoded || !event.body || event.body.length > 10000) return reply(400,{success:false,message:'Solicitud no válida.'});
  try {
    const raw = JSON.parse(event.body);
    const clean = k => typeof raw[k] === 'string' ? raw[k].trim() : '';
    const data = {nombre:clean('nombre'),telefono:clean('telefono').replace(/[\s()+-]/g,''),correo:clean('correo'),servicio:clean('servicio'),mensaje:clean('mensaje'),privacidad:raw.privacidad === true ? 'true' : '',website:clean('website')};
    if (data.website || !data.privacidad || data.nombre.length < 3 || data.nombre.length > 100 || !/^(?:52)?\d{10}$/.test(data.telefono) || (data.correo && (data.correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo))) || !services.includes(data.servicio) || data.mensaje.length > 600) {
      return reply(400,{success:false,message:'Revisa los datos y acepta el aviso de privacidad.'});
    }
    if (mode === 'demo' && Object.keys(demo).some(k => data[k] !== demo[k])) return reply(400,{success:false,message:'La vista previa solo permite los datos ficticios de prueba.'});
    const response = await fetch(endpoint,{method:'POST',body:new URLSearchParams(data),redirect:'follow',signal:AbortSignal.timeout(20000)});
    if (!response.ok) throw new Error('Upstream status');
    const result = await response.json();
    if (result.success !== true) return reply(422,{success:false,message:'No se pudo registrar la solicitud. Revisa los datos o contacta por teléfono.'});
    return reply(200,{success:true,notificacionEnviada:result.notificacionEnviada === true});
  } catch (_) {
    return reply(502,{success:false,message:'No se pudo confirmar el registro. Antes de reenviar, verifica si ya se recibió la solicitud.'});
  }
};
