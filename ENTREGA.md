# Registro de entrega ROMED V2

Implementado: estructura revisada, contacto telefónico, metadatos, canonical temporal, Organization JSON-LD, robots.txt, sitemap.xml, llms.txt, llms-full.txt y 404.

Implementado adicionalmente: logotipo WebP en encabezado, portada y pie de página; archivo y tres referencias HTML verificados en GitHub.

Pendiente: redes oficiales, validar servicios y contenido empresarial, aviso de privacidad, términos, Google Sheets, WhatsApp, dominio definitivo, pruebas y medición. El formulario permanece deshabilitado. No afirmar posicionamiento garantizado.

Entregable final: RECOMENDACIONES PARA USO DE LA PAGINA.PDF, con funciones verificadas, beneficios, instrucciones y mantenimiento.


Dominio definitivo confirmado: romedconsultores.com (DNS y SSL pendientes de verificar). Contacto confirmado: consultoresromed@gmail.com y WhatsApp +528701714048. Aviso de privacidad preliminar creado y enlazado; pendiente identidad legal, domicilio y confirmación de tratamiento y transferencias. Formulario permanece deshabilitado.


Revisión cliente: siete servicios, CTA secundario eliminado, bolsa de trabajo incorporada con WhatsApp general provisional, selector actualizado, responsable y domicilio incorporados al aviso. Pendiente confirmar número directo de encargada, condiciones comerciales y transferencias de datos. Deploy preview PR #1 pendiente de verificar.

Facebook oficial confirmado por cliente: https://www.facebook.com/profile.php?id=61577365421071&locale=es_LA. Se elimina sección de redes y se incorpora icono accesible en footer.

Servicios: siete tarjetas desplegables con details/summary nativos, cerradas inicialmente, navegación por teclado y agrupación de apertura exclusiva en navegadores compatibles. Pendiente validación visual en Netlify.

Integración de contacto (10/12/2026): puente Netlify Functions `contact.js` hacia Apps Script publicado por el usuario. El formulario inicia deshabilitado y consulta el modo al servidor; en preview solo admite el juego de datos ficticios precargado, con confirmación de almacenamiento por JSON. El envío puede generar correo de prueba a ROMED. En producción permanece deshabilitado salvo autorización explícita mediante variable ROMED_CONTACT_LIVE=true y dominio permitido. No activar hasta aprobar el aviso de privacidad, confirmar tratamiento por Google, permisos de la hoja, reforzar antispam/limitación de frecuencia y completar QA. El endpoint de Apps Script es público por diseño y requiere protección adicional contra abuso antes de producción. Pruebas pendientes: deploy de Netlify, GET de Apps Script, envío ficticio, fila en Sheets, correo y rechazo de entradas inválidas; no se han enviado solicitudes reales.
