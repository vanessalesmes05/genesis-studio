/* Plantillas editoriales de Génesis Studio. Marcas ficticias; fotos sacadas de videos de Mixkit (licencia libre). */
(()=>{
const TTEMA={rest:'Restaurante',shop:'Tienda',health:'Salud',hotel:'Hotel y turismo',fit:'Deporte',edu:'Educación',serv:'Servicios profesionales',port:'Portafolio y marca personal'};
const TEST={elegante:'Elegante',moderno:'Moderno',audaz:'Audaz',minimal:'Minimal'};
const TPL=[
 {s:'casa',n:'Casa Nativa',tema:'hotel',est:'elegante',feat:['res','wa'],d:'Hotel boutique en La Candelaria',v:['#f6e7b4','#231c16','#21358f','Cormorant Garamond','Archivo']},
 {s:'flora',n:'Flora Usaquén',tema:'shop',est:'elegante',feat:['pay','wa'],d:'Floristería con pedidos en línea',v:['#2c2a22','#f3ecd8','#d9b45a','Italiana','Archivo']},
 {s:'sumapaz',n:'Campamento Sumapaz',tema:'hotel',est:'audaz',feat:['res','lang'],d:'Campamento de verano en el páramo',v:['#20301f','#fffdf6','#e2322b','Bricolage Grotesque','Archivo']},
 {s:'noir',n:'Noir Vestuario',tema:'port',est:'elegante',feat:['wa'],d:'Estilismo para cine y televisión',v:['#050505','#f2f0eb','#f2f0eb','Cormorant Garamond','Archivo']},
 {s:'agora',n:'Ágora Agencia',tema:'serv',est:'moderno',feat:['wa','lang'],d:'Agencia de marketing y diseño',v:['#b86cf2','#1d1430','#f7c844','Bricolage Grotesque','Archivo']},
 {s:'vale',n:'Valentina Ortiz',tema:'port',est:'minimal',feat:['res'],d:'Consultora para pequeños negocios',v:['#cfcbd6','#2a2530','#e9a8a0','Instrument Serif','Archivo']},
 {s:'tomas',n:'Tomás Rey',tema:'port',est:'minimal',feat:['lang'],d:'Diseñador web independiente',v:['#dddcda','#1c1c1c','#1c1c1c','Instrument Serif','Archivo']},
 {s:'roble',n:'Carpintería Roble',tema:'shop',est:'moderno',feat:['pay','wa'],d:'Muebles hechos a mano',v:['#eee6db','#2b2118','#9c5a2e','Archivo','Archivo']},
 {s:'ventura',n:'Ventura',tema:'hotel',est:'audaz',feat:['res','pay','lang'],d:'Expediciones por Colombia',v:['#0f2417','#ffffff','#c8f169','Syne','Archivo']},
 {s:'golpe',n:'Golpe Club',tema:'fit',est:'audaz',feat:['pay','res'],d:'Gimnasio de boxeo',v:['#0b0b0c','#f4f4f0','#c6ff3d','Syne','Archivo']},
 {s:'barro',n:'Barro Taller',tema:'edu',est:'elegante',feat:['pay','res'],d:'Clases de cerámica',v:['#ece4d9','#3a2a22','#b0532f','Fraunces','Archivo']},
 {s:'horno',n:'Horno de Leña',tema:'rest',est:'elegante',feat:['pay','wa'],d:'Panadería de masa madre',v:['#f5efe4','#2e231b','#c27a2c','Fraunces','Archivo']},
 {s:'brasa',n:'Brasa',tema:'rest',est:'audaz',feat:['res','wa'],d:'Parrilla y cocina de fuego',v:['#140d0a','#f6e9dc','#ff5a1f','Bricolage Grotesque','Archivo']},
 {s:'urbe',n:'Urbe Arquitectos',tema:'serv',est:'minimal',feat:['lang'],d:'Estudio de arquitectura',v:['#ffffff','#141414','#141414','Archivo','Archivo']},
 {s:'alba',n:'Alba',tema:'health',est:'minimal',feat:['res','pay'],d:'Estudio de yoga y respiración',v:['#f3ece3','#3b2a1f','#c8743c','Instrument Serif','Archivo']},
 {s:'tostado',n:'Tostado',tema:'rest',est:'moderno',feat:['pay','wa'],d:'Café de especialidad',v:['#16110d','#f1e7da','#e0a35c','Syne','Archivo']},
 {s:'rios',n:'Ríos & Asociados',tema:'serv',est:'elegante',feat:['res','lang'],d:'Firma de abogados',v:['#0f1720','#eef1f4','#c5a46d','Cormorant Garamond','Archivo']},
 {s:'vivo',n:'Mercado Vivo',tema:'shop',est:'moderno',feat:['pay','wa'],d:'Frutas y verduras a domicilio',v:['#fbf7ec','#1f2a14','#e8562a','Bricolage Grotesque','Archivo']}
];
const TFONT={clasica:['Clásica','Fraunces'],moderna:['Moderna','Archivo'],expandida:['Expandida','Syne'],editorial:['Editorial','Instrument Serif']};

const tE=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=n=>(window.TPL_BASE??'tpl/')+'img/'+n+'.jpg';
const nav=(N,links,cta,cls='')=>`<header class="tn ${cls}"><b class="tl">${N}</b><nav>${links.map(l=>`<a>${l}</a>`).join('')}</nav>${cta?`<a class="tc">${cta}</a>`:''}</header>`;
const wa='<a class="twa" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg></a>';

const TR={
casa:(N,t)=>`<div class="split">
 <div class="sl">${nav(N,[],'Reservar','in')}
  <h1>Una casa antigua para dormir en el centro</h1>
  <div class="cols"><div><small>Dónde estamos</small><p>La Candelaria<br>Bogotá</p></div><i class="arch"></i><div><small>Contacto</small><p>hola@casanativa.co<br>+57 300 000 0000</p></div></div>
  <form class="nl"><input placeholder="Fecha de llegada"><button type="button">Ver disponibilidad</button></form></div>
 <div class="sr"><img src="${P('interior')}" alt=""></div></div>
<section class="pad"><h2>Seis habitaciones, un patio y desayuno de la casa</h2><div class="g3">${[['hotel','Suite patio','Desde $420.000'],['interior','Doble balcón','Desde $360.000'],['libros','Biblioteca','Abierta a huéspedes']].map(([i,a,b])=>`<figure><img src="${P(i)}" alt=""><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`,

flora:(N)=>`<div class="hero">${nav(N,['Ramos','Eventos','Suscripción'],'Pedir',)}
 <img class="bg" src="${P('flores')}" alt="">
 <img class="f1" src="${P('ramo')}" alt=""><img class="f2" src="${P('flores')}" alt=""><img class="f3" src="${P('ramo')}" alt="">
 <div class="mid"><p>¿Quieres flores frescas en tu puerta cada viernes?</p><form class="nl"><input placeholder="Correo electrónico"><button type="button">Suscribirme</button></form></div>
 <h1 class="script">${N}</h1></div>
<section class="pad shop"><h2>Ramos de esta semana</h2><div class="g3">${[['Ramo del mercado','$95.000'],['Alstroemerias','$78.000'],['Ramo para mesa','$120.000']].map(([a,b],i)=>`<figure><img src="${P(i%2?'ramo':'flores')}" alt=""><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`,

sumapaz:(N)=>`<div class="hero"><img class="bg" src="${P('lago')}" alt="">${nav(N,['Programas','La vida en el campamento','Acerca de','Donar'],'Inscribirme')}
 <div class="frame"><p class="l">Un campamento al aire libre para niños de 8 a 14 años, a dos horas de Bogotá.</p><p class="r">Sumapaz, Cundinamarca</p><h1>${N}</h1></div>
 <div class="strip"><span>Inscripciones abiertas</span><span>Turnos de julio y diciembre</span></div></div>
<section class="pad cols3"><div><b>01</b><h3>Naturaleza</h3><p>Caminatas, lago y fogata cada noche.</p></div><div><b>02</b><h3>Amigos</h3><p>Grupos pequeños con monitores formados.</p></div><div><b>03</b><h3>Seguridad</h3><p>Enfermería y transporte desde Bogotá.</p></div></section>`,

noir:(N)=>`<div class="hero">${nav(N,['Proyectos','Contacto'],'')}
 <h1>Estilismo oscuro para televisión, cine y publicaciones.</h1>
 <img class="a" src="${P('moda')}" alt=""><img class="b" src="${P('sala')}" alt=""><span class="tag">${N}</span></div>
<section class="pad list"><h2>Trabajos recientes</h2>${['Serie · Temporada 2','Editorial · Revista Ébano','Videoclip · La Noche','Campaña · Otoño'].map((x,i)=>`<div class="row"><span>0${i+1}</span><b>${x.split(' · ')[1]}</b><em>${x.split(' · ')[0]}</em></div>`).join('')}</section>`,

agora:(N)=>`<div class="hero">${nav(N,['Servicios','Acerca de','Contacto'],'')}
 <h1>Somos una agencia de marketing que se centra en <u>estrategia y diseño.</u></h1>
 <img class="ph" src="${P('reunion')}" alt=""></div>
<section class="pad cols3"><div><h3>Marca</h3><p>Nombre, logo y tono para que te reconozcan.</p></div><div><h3>Redes</h3><p>Contenido mensual pensado para vender.</p></div><div><h3>Web</h3><p>Sitios rápidos que convierten visitas en clientes.</p></div></section>`,

vale:(N)=>`<div class="top">${nav(N,['Proyectos'],'Agendar llamada')}
 <div class="hero"><div><h1>Hola, soy ${N.split(' ')[0]}.</h1><p>Ayudo a pequeños negocios a ordenar sus números y crecer sin perder la calma.</p><a class="pill">Trabaja conmigo</a></div><img src="${P('balcon')}" alt=""></div></div>
<section class="pad cols3"><div><h3>Diagnóstico</h3><p>Una sesión para ver dónde se va el dinero.</p></div><div><h3>Plan de 90 días</h3><p>Metas claras y una revisión cada semana.</p></div><div><h3>Acompañamiento</h3><p>Llamadas mensuales y respuesta por WhatsApp.</p></div></section>`,

tomas:(N)=>`<div class="page">${nav(N,['Trabajo','Contacto'],'')}
 <div class="txt"><p><em>${N}</em> es un diseñador web colombiano que vive y trabaja en Medellín.</p>
 <p>Actualmente dirige el diseño en <em>Estudio Pausa</em>. Antes de eso, se encargó de productos digitales en <em>Ciudad Norte</em> para marcas como Selva, Río Claro y Montaña Azul.</p></div></div>
<section class="pad list">${['Selva — tienda en línea, 2025','Río Claro — app de reservas, 2024','Montaña Azul — identidad y web, 2023'].map(x=>`<div class="row"><b>${x.split(' — ')[0]}</b><span>${x.split(' — ')[1]}</span></div>`).join('')}</section>`,

roble:(N)=>`<div class="hero">${nav(N,['Muebles','Taller','Encargos'],'Carrito (0)')}
 <div class="in"><div class="tx"><small>Hecho a mano en Chía</small><h1>Muebles de madera para toda la vida</h1><a class="btn">Ver colección</a></div><img src="${P('taller')}" alt=""></div></div>
<section class="pad shop"><div class="g3">${[['Mesa Roble','$2.400.000'],['Banco Taller','$480.000'],['Repisa Natural','$320.000']].map(([a,b])=>`<figure><div class="pr"></div><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`,

ventura:(N)=>`<div class="hero"><img class="bg" src="${P('montana')}" alt="">${nav(N,['Expediciones','Fechas','Nosotros'],'Reservar')}
 <h1>${N}</h1><p class="sub">Viajes de 3 a 7 días por la Colombia que no sale en las guías.</p>
 <div class="bk"><div><small>Destino</small><b>Sierra Nevada</b></div><div><small>Fecha</small><b>12 — 16 mar</b></div><div><small>Personas</small><b>2</b></div><a>Buscar</a></div></div>
<section class="pad cols3"><div><h3>Sierra Nevada</h3><p>5 días · desde $2.100.000</p></div><div><h3>Caño Cristales</h3><p>4 días · desde $1.850.000</p></div><div><h3>Desierto de la Tatacoa</h3><p>3 días · desde $980.000</p></div></section>`,

golpe:(N)=>`<div class="hero">${nav(N,['Clases','Horarios','Planes'],'Primera clase gratis')}
 <div class="in"><h1>Entrena<br>como<br><span>peleador.</span></h1><img src="${P('boxeo')}" alt=""><div class="side"><p>Boxeo para todos los niveles. Clases de 60 minutos, de lunes a sábado.</p><div class="stat"><b>6:00</b><span>primera clase</span></div><div class="stat"><b>12</b><span>personas por grupo</span></div></div></div></div>
<section class="pad cols3"><div><h3>Básico</h3><p>$180.000 / mes · 8 clases</p></div><div><h3>Ilimitado</h3><p>$260.000 / mes</p></div><div><h3>Personal</h3><p>$90.000 / sesión</p></div></section>`,

barro:(N)=>`<div class="hero">${nav(N,['Clases','Tienda','Taller'],'Reservar clase')}
 <div class="in"><img class="a" src="${P('alfarera')}" alt=""><div class="tx"><h1>Aprende a hacer tu primera taza</h1><p>Clases de torno y modelado a mano en grupos de seis.</p><a class="btn">Ver horarios</a></div><img class="b" src="${P('torno')}" alt=""></div></div>
<section class="pad sched"><h2>Esta semana</h2>${[['Mar 7:00 p. m.','Torno para principiantes','2 cupos'],['Jue 6:30 p. m.','Modelado a mano','4 cupos'],['Sáb 10:00 a. m.','Esmaltes y quema','Lleno']].map(r=>`<div class="row">${r.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</section>`,

horno:(N)=>`<div class="hero">${nav(N,['Panes','Pedidos','Dónde estamos'],'Pedir')}
 <div class="in"><div class="tx"><h1>Pan de masa madre, horneado cada mañana.</h1><p>Recoge en la panadería o recíbelo en casa antes de las 9:00 a. m.</p><a class="btn">Hacer pedido</a></div><div class="ph"><img src="${P('panadero')}" alt=""></div></div></div>
<section class="pad shop"><div class="g3">${[['Campesino','$16.000'],['Centeno','$18.000'],['Pan de queso','$4.500']].map(([a,b])=>`<figure><div class="pr"></div><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`,

brasa:(N)=>`<div class="hero"><img class="bg" src="${P('parrilla')}" alt="">${nav(N,['Carta','Vinos','Eventos'],'Reservar mesa')}
 <h1>${N}</h1><p class="sub">Cocina de fuego en Chapinero. Martes a domingo desde las 12:00.</p></div>
<section class="pad menu"><h2>De la parrilla</h2>${[['Punta de anca','$58.000'],['Pesca del día','$52.000'],['Vegetales al carbón','$34.000']].map(([a,b])=>`<div class="row"><b>${a}</b><i></i><span>${b}</span></div>`).join('')}</section>`,

urbe:(N)=>`<div class="page">${nav(N,['Trabajo','Acerca de','Nuestro equipo','Premios','Contacto'],'')}
 <h1>${N} es una oficina de arquitectura en Bogotá que diseña vivienda, oficinas y espacio público.</h1>
 <img src="${P('edificios')}" alt=""></div>
<section class="pad list">${['Edificio Calle 70 — vivienda','Parque lineal Río Fucha — espacio público','Sede Grupo Andino — oficinas'].map(x=>`<div class="row"><b>${x.split(' — ')[0]}</b><span>${x.split(' — ')[1]}</span></div>`).join('')}</section>`,

alba:(N)=>`<div class="hero"><img class="bg" src="${P('yoga')}" alt="">${nav(N,['Clases','Horarios','Retiros'],'Reservar')}
 <div class="tx"><h1>Respira.<br>Empieza de nuevo.</h1><p>Yoga y respiración en grupos pequeños, en Usaquén y en línea.</p><a class="btn">Ver horarios</a></div></div>
<section class="pad sched"><h2>Hoy</h2>${[['6:30 a. m.','Vinyasa suave','Laura'],['12:15 p. m.','Respiración 30 min','En línea'],['7:00 p. m.','Yin y meditación','Andrés']].map(r=>`<div class="row">${r.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</section>`,

tostado:(N)=>`<div class="hero">${nav(N,['Cafés','Suscripción','Barra'],'Carrito (0)')}
 <div class="in"><h1>${N}<span>café de especialidad</span></h1><img class="a" src="${P('tostion')}" alt=""><img class="b" src="${P('barista')}" alt=""><p>Tostamos cada martes y enviamos el miércoles a todo el país.</p></div></div>
<section class="pad shop"><div class="g3">${[['Huila lavado','$42.000'],['Nariño honey','$46.000'],['Sierra natural','$48.000']].map(([a,b])=>`<figure><div class="pr"></div><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`,

rios:(N)=>`<div class="hero"><img class="bg" src="${P('oficina')}" alt="">${nav(N,['Áreas','Equipo','Publicaciones','English'],'Agendar consulta')}
 <div class="tx"><small>Desde 2009</small><h1>Asesoría legal clara para empresas y familias.</h1><a class="btn">Agendar consulta</a></div></div>
<section class="pad cols3"><div><h3>Corporativo</h3><p>Sociedades, contratos y cumplimiento.</p></div><div><h3>Laboral</h3><p>Contratación, procesos y auditorías.</p></div><div><h3>Familia</h3><p>Sucesiones, divorcios y acuerdos.</p></div></section>`,

vivo:(N)=>`<div class="hero">${nav(N,['Frutas','Verduras','Canastas'],'Carrito (0)')}
 <div class="in"><div class="tx"><h1>Del campo a tu mesa en menos de 24 horas.</h1><p>Productos de 40 fincas de Cundinamarca y Boyacá.</p><a class="btn">Armar canasta</a></div><img src="${P('frutas')}" alt=""></div></div>
<section class="pad shop"><div class="g3">${[['Canasta semanal','$89.000'],['Frutas de temporada','$54.000'],['Verduras del día','$38.000']].map(([a,b])=>`<figure><div class="pr"></div><figcaption><b>${a}</b><span>${b}</span></figcaption></figure>`).join('')}</div></section>`
};

/* o: {pal:[bg,fg,ac]|null, font:key|null, name:string} */
function tplHTML(t,o={}){
  const N=tE((o.name||'').trim()||t.n),[bg,fg,ac,fh,fb]=t.v;
  const p=o.pal||[bg,fg,ac],f=o.font&&TFONT[o.font]?TFONT[o.font][1]:fh;
  return `<div class="tp-root t-${t.s}" style="--bg:${p[0]};--fg:${p[1]};--ac:${p[2]};--fh:'${f}';--fb:'${fb}'">${TR[t.s](N,t)}
  <footer class="tf"><b>${N}</b><span>${t.d}</span><span class="smp">Plantilla de ejemplo · Génesis Studio</span></footer>${t.feat.includes('wa')?wa:''}</div>`;
}
Object.assign(window,{TPL,TTEMA,TEST,TFONT,tplHTML});
})();
