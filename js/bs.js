/* Génesis Studio · motor de diseños de ejemplo (compartido por todas las páginas) */
/* sample designs shown in the sphere (made with the builder) */
const SPD=[
['rest','elegante','#c4552f','res wa','Casa Fogón'],['shop','moderno','#2e6b52','pay','Mercado Vivo'],['health','audaz','#1f5aa6','res','Dental 360'],['hotel','elegante','#1d1b1a','res lang','Hotel Candelaria'],['fit','audaz','#c4552f','pay','Pulso Running Club'],['edu','elegante','#7a3b69','pay lang','Academia Lumen'],
['rest','audaz','#c4552f','pay','Brasa y Maíz'],['shop','elegante','#2e6b52','pay wa','Raíz Orgánica'],['health','moderno','#1f5aa6','res wa','Clínica Aurora'],['hotel','moderno','#c4552f','res','Casa Usaquén'],['fit','moderno','#1d1b1a','res','Altitud Trail'],['edu','audaz','#1f5aa6','pay','Código Joven'],
['rest','moderno','#1d1b1a','res','Tostadero Norte'],['shop','audaz','#1f5aa6','pay','Huerta Express'],['health','elegante','#1f5aa6','res','Sonríe'],['hotel','audaz','#2e6b52','pay','Hostal Ruta Sur'],['fit','audaz','#1d1b1a','pay wa','Box 93'],['edu','moderno','#7a3b69','res','Escuela Prisma'],
['rest','elegante','#2e6b52','res lang','La Mesa de Inés'],['shop','audaz','#7a3b69','wa','Frutal'],['health','elegante','#7a3b69','res lang','Bienestar Andino'],['hotel','elegante','#2e6b52','res wa','Refugio Salento'],['fit','elegante','#7a3b69','res','Yoga Cumbre'],['edu','elegante','#c4552f','wa','Taller de Letras']
].map(([type,style,color,f,n])=>({type,style,color,feat:f.split(' '),name:n,n}));
/* builder: live sample site */
const BT={
  rest:{t:'Restaurante',n:'Casa Fogón',img:'rest',h:'Cocina de leña y café de origen',p:'Desayunos, almuerzos y café de especialidad en el centro de Bogotá.',links:['Menú','Nosotros','Ubicación'],cta:'Reservar mesa',items:[['Arepa de choclo','$14.000'],['Ajiaco santafereño','$32.000'],['Café filtrado','$8.000']],res:['Reserva tu mesa','Sáb 14','2 personas'],pay:['Bono de regalo','$100.000']},
  shop:{t:'Tienda en línea',n:'Mercado Vivo',img:'shop',h:'Del campo a tu puerta',p:'Frutas y verduras frescas con entrega el mismo día.',links:['Productos','Recetas','Envíos'],cta:'Comprar',items:[['Canasta familiar','$89.000'],['Frutas de temporada','$45.000'],['Verduras orgánicas','$38.000']],res:['Programa tu entrega','Mañana','8–10 a. m.'],pay:['Canasta familiar','$89.000']},
  health:{t:'Salud',n:'Sonríe Clínica Dental',img:'health',h:'Tu sonrisa en buenas manos',p:'Odontología general y estética, con citas en línea.',links:['Tratamientos','Equipo','Contacto'],cta:'Agendar cita',items:[['Limpieza','45 min'],['Blanqueamiento','60 min'],['Ortodoncia','Valoración']],res:['Agenda tu cita','Mar 17','10:30 a. m.'],pay:['Valoración','$60.000']},
  hotel:{t:'Hotel',n:'Hotel Candelaria',img:'hotel',h:'Descansa en el corazón de la ciudad',p:'Habitaciones tranquilas a pasos de los museos y el centro histórico.',links:['Habitaciones','Experiencias','Ubicación'],cta:'Reservar',items:[['Habitación doble','$280.000'],['Suite','$420.000'],['Desayuno','Incluido']],res:['Elige tus fechas','20 – 23 dic','2 huéspedes'],pay:['Noche en suite','$420.000']},
  fit:{t:'Deporte',n:'Pulso Running Club',img:'fit',h:'Corre más lejos, en grupo',p:'Entrenamientos grupales y planes para tu primera carrera.',links:['Planes','Horarios','Comunidad'],cta:'Únete',items:[['Plan 5K','8 semanas'],['Plan 10K','10 semanas'],['Clase de prueba','Gratis']],res:['Reserva tu clase','Jue 6:00 a. m.','Parque 93'],pay:['Plan 10K','$180.000']},
  edu:{t:'Educación',n:'Academia Lumen',img:'edu',h:'Aprende a tu ritmo',p:'Cursos de idiomas y tecnología, en línea y presenciales.',links:['Cursos','Profesores','Precios'],cta:'Inscríbete',items:[['Inglés B1','12 semanas'],['Programación','10 semanas'],['Diseño','8 semanas']],res:['Elige tu horario','Lun y mié','6:00 p. m.'],pay:['Curso de inglés','$540.000']}
};
const BSTY=[['elegante','Elegante','Aa',"Fraunces,serif"],['moderno','Moderno','Aa',"Archivo,sans-serif"],['audaz','Audaz','AA',"Archivo,sans-serif;font-weight:900;font-stretch:125%"]];
const BCOL=[['#c4552f','Terracota'],['#2e6b52','Bosque'],['#1f5aa6','Océano'],['#7a3b69','Ciruela'],['#1d1b1a','Carbón']];
const BFEAT=[['res','Reservas o citas'],['pay','Pagos en línea'],['wa','Botón de WhatsApp'],['lang','Varios idiomas']];
const waIcon='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 4a12 12 0 0 0-10.3 18.1L4 28l6.1-1.6A12 12 0 1 0 16 4zm0 21.8c-1.9 0-3.7-.5-5.2-1.4l-.4-.2-3.6.9 1-3.5-.3-.4A9.8 9.8 0 1 1 16 25.8zm5.4-7.3c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z"/></svg>';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.bsHTML=(st,mob)=>{const T=BT[st.type],name=esc((st.name||'').trim()||T.n),f=st.feat;
  const pal=st.pal&&BPAL[st.pal],ac=pal?pal[2]:st.color;
  let sty=`--ac:${ac}`;if(pal&&st.style==='elegante')sty+=`;--bg:${pal[0]};--fg:${pal[1]}`;
  return `<div class="bs s-${st.style}${mob?' m':''}${st.font?' fp-'+st.font:''}" style="${sty}">
  <header class="bs-nav"><b class="bs-logo">${name}</b><nav>${T.links.map(l=>`<span>${l}</span>`).join('')}</nav>${f.includes('lang')?'<span class="bs-lang">ES · EN</span>':''}<span class="bs-cta">${T.cta}</span><i class="bs-burger"></i></header>
  <section class="bs-hero"><div class="bs-copy"><h1>${T.h}</h1><p>${T.p}</p><span class="bs-btn">${T.cta}</span></div><div class="bs-img" style="background-image:url(img/b-${T.img}.jpg)"></div></section>
  <section class="bs-items">${T.items.map(([a,b])=>`<div><span>${a}</span><span>${b}</span></div>`).join('')}</section>
  ${f.includes('res')?`<div class="bs-res"><b>${T.res[0]}</b><div class="f"><span><small>Día</small>${T.res[1]}</span><span><small>Detalle</small>${T.res[2]}</span></div><span class="go">Confirmar</span></div>`:''}
  ${f.includes('pay')?`<div class="bs-pay"><small>Pago seguro</small><div class="row"><span>${T.pay[0]}</span><strong>${T.pay[1]}</strong></div><div class="pm"><span>Tarjeta</span><span>PSE</span><span>Nequi</span></div><span class="go">Pagar</span></div>`:''}
  ${f.includes('wa')?`<span class="bs-wa">${waIcon}</span>`:''}
</div>`};

/* paletas y paquetes de fuentes para la vista de plantilla */
const BPAL=[['#f6f0e7','#2b211b','#c4552f'],['#ffffff','#121212','#1f3a8a'],['#f3efe9','#1b1a19','#a8483a'],['#fbfaf7','#1d1d1b','#6b7a5e'],['#f4f6fb','#0e1a2b','#1f6fd1'],['#fdf2f0','#2a1513','#e0301e'],['#f7f3fb','#1e1526','#7a3b69'],['#fbfbe8','#23260f','#7d8c22']];
const BFONT=[['clasica','Clásica','Fraunces,serif','400','100%'],['moderna','Moderna','Archivo,sans-serif','600','100%'],['expandida','Expandida','Archivo,sans-serif','800','125%'],['tecnica','Técnica',"'JetBrains Mono',monospace",'500','100%']];
const BTAG={rest:'Restaurante',shop:'Tienda',health:'Salud',hotel:'Hotel',fit:'Deporte',edu:'Educación'};
const slugOf=n=>(n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'')||'tunegocio')+'.co';
Object.assign(window,{BT,BSTY,BCOL,BFEAT,BPAL,BFONT,BTAG,SPD,slugOf});
