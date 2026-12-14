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

Validación 10/12/2026: Google Sheets confirmó prueba manual 18:33:16 y envío desde Netlify 18:50:46. Correo asumido correcto por instrucción del usuario, no verificado.

Endurecimiento 10/12/2026: función Netlify migrada a API Request/Response con regla de 10 solicitudes por IP y dominio por 60 segundos, validación de origen y JSON, Turnstile validado en servidor (hostname/acción con claves reales), autenticación por secreto compartido de 64 hexadecimales y comprobación previa de versión 2 de Apps Script. Frontend integra widget y reinicio de token. El formulario permanece cerrado sin variables; preview solo ficticios. Pendiente configurar ROMED_BRIDGE_SECRET (mismo valor en Netlify y Script Properties), ROMED_TURNSTILE_SITE_KEY y ROMED_TURNSTILE_SECRET_KEY; mantener ROMED_CONTACT_LIVE=false. Sustituir doGet/doPost de Apps Script para rechazar solicitudes sin secreto, limitar frecuencia persistente y marcar pruebas. Publicar nueva versión de la implementación existente. No usar claves dummy en producción. Verificar despliegue de función, rate limiting y prueba integral con configuración real; URL Apps Script anterior sigue siendo un riesgo hasta actualizarla. Aviso de privacidad, acceso a hoja y conflictos PR #1 siguen pendientes. No se modificó main.

11/12/2026: sección Quiénes somos actualizada con reproductor institucional responsivo 16:9, controles nativos, sin autoplay, preload none y portada. Reproductor permanece oculto hasta que la URL del MP4 responda con tipo video/mp4. Pendiente cargar los dos archivos binarios preparados (assets/img/romed-presentacion.mp4 y assets/img/romed-presentacion.jpg) en feature/romed-v2 y probar reproducción, audio y diseño móvil en Netlify. Video original 58.9 s, 1280x720, H.264/AAC; optimizado faststart sin recodificar. No se modificó main ni el formulario.

13/12/2026: confirmado archivo MP4 de 4,422,110 bytes cargado en assets/img con nombre original WhatsApp Video 2026-12-10 at 19.14.26.mp4. Se corrigió index.html para apuntar a la ruta codificada y reutilizarla en la comprobación HEAD; el logotipo WebP existente se usa como portada provisional (JPG específico aún no cargado). Pendiente comprobar reproducción y audio en navegador, además de visualización móvil. No se modificó main ni la integración del formulario.

13/12/2026: cambio de arquitectura solicitado por el cliente del desarrollo: GitHub Pages + dominio GoDaddy + Apps Script directo, basado en castletheref/sparringdecompas (FormData y fetch no-cors). Se retira Netlify Functions y Turnstile del frontend; no se confirma persistencia desde una respuesta opaca. Modo prueba ?prueba=1 solo envía datos ficticios; CONTACT_LIVE=false por defecto hasta validar privacidad y seguridad del backend. Pendiente actualizar Apps Script con control de frecuencia persistente y modo directo, verificar prueba en Sheets, confirmar condiciones de uso de Pages, revisar los commits propios de main, configurar Pages/DNS/HTTPS y obtener aprobación antes de activar recepción real. No se ha desconectado Netlify como entorno de pruebas ni modificado main.

14/12/2026: Erick autorizó el aviso con identidad y domicilio existentes y solicitó activar el formulario. Se retiró el texto de borrador y se describió el procesamiento mediante Google según la arquitectura probada; CONTACT_LIVE=true únicamente para HTTPS en el dominio oficial. Pendiente ejecutar habilitarProduccion en Apps Script, confirmar version 3.0 produccion:true, validar envío controlado y notificación real, permisos de Sheets y prácticas de terceros del responsable. No se certifica cumplimiento legal ni recepción real hasta verificar.
