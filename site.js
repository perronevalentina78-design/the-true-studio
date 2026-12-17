const projects = {
  deep: {
    sector: '01 / Contenido y eventos',
    title: 'Bienestar y deporte',
    intro: 'Comunicación para una marca de recuperación deportiva durante una competencia internacional.',
    scope: [
      'Conceptos y guiones para mostrar la experiencia de recuperación.',
      'Contenido pensado para deportistas y visitantes.',
      'Piezas de difusión en alianza con otras marcas del evento.'
    ]
  },
  hotel: {
    sector: '02 / Contenido audiovisual',
    title: 'Hotelería y turismo',
    intro: 'Contenido audiovisual para dar a conocer un hotel y comunicar sus espacios para eventos.',
    scope: [
      'Concepto y guion para un video dirigido a visitantes de un evento deportivo.',
      'Piezas de comunicación en alianza con otra marca.',
      'Guion comercial para presentar el salón a empresas que organizan eventos corporativos.'
    ]
  },
  sv: {
    sector: '03 / Contenido para redes',
    title: 'Bazar y hogar',
    intro: 'Contenido editorial para comunicar productos de bazar y hogar en situaciones cotidianas.',
    scope: [
      'Ideas y guiones para presentar productos y sus usos.',
      'Carruseles con consejos de cuidado y ambientación.',
      'Piezas de comunicación para la planificación de redes.'
    ]
  },
  damaris: {
    sector: '04 / Contenido y reels',
    title: 'Belleza y cuidado personal',
    intro: 'Contenido que responde dudas frecuentes y ayuda a las clientas a entender cada servicio.',
    scope: [
      'Guiones para explicar tratamientos y diferencias entre servicios.',
      'Reels y piezas de comunicación para redes.',
      'Contenido informativo para orientar consultas y turnos.'
    ]
  }
};

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
const mobile = matchMedia('(max-width: 700px)');
mobile.addEventListener('change', () => setMenu(false));

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.project')];
const status = document.querySelector('#filter-status');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    for (const card of cards) {
      card.hidden = category !== 'todos' && !card.dataset.categories.split(' ').includes(category);
    }
    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = count === 1 ? '1 proyecto visible' : count + ' proyectos visibles';
  });
}

const dialog = document.querySelector('#project-dialog');
const scope = document.querySelector('#case-scope');
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.querySelector('#case-label').textContent = project.sector;
    document.querySelector('#case-title').textContent = project.title;
    document.querySelector('#case-intro').textContent = project.intro;
    scope.replaceChildren(...project.scope.map((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }));
    dialog.showModal();
  });
}
document.querySelector('#case-contact').addEventListener('click', () => dialog.close());

const reviews = [
  ['Bueno Mica. Muchísimas gracias por todo. Me encanta tu esmero y dedicación 🫶', '08:57'],
  ['Te quería felicitar porque a mi mamá y a mí tmb me gustó mucho lo del hotel', '12:05'],
  ['Estamos tentados con el video nos encantó! Pásamelo así lo subo al estado de Wasap', '22:14'],
  ['10/10 mica', '19:26'],
  ['Me empezaron hablar varios hay q meterle gracias mica nuevamente', '18:34'],
  ['Si vos SOS la genia acá!', '22:14'],
  ['Asi q reeeee podemos hacer mil cosas a esa transicionnnnnnn 🤎', '17:44'],
  ['Gracias por existir Mica', '23:27'],
  ['Olvidate, esa version tuya esta queriendo salirrrrrr', '17:44'],
  ['Hola Mica que bueno y gracias a ustedes también por su profesionalismo. Desde ya confiamos que el resultado final va a ser bueno. A seguir trabajando 💪', '20:18'],
  ['Siiii posta son muy profesionales', '16:57'],
  ['Hola buenos días chicas! Gracias por todo el trabajo de ayer nos encanta!!', '13:10'],
  ['Genial gracias que gran laburo!!! Estamos muy contentos', '21:26'],
  ['Si va a estar hermosoo y lo vamos a re disfrutar, sos un amor y todo lo que haces y das vas a ver que se te va a multiplicar porque te lo mereces', '01:24']
];
const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.8, -.8, 1.2];
const chat = document.querySelector('#chat');
const zoom = document.querySelector('#zoom');
const zoomMsg = document.querySelector('#zoom-msg');
let lastMsg = null;

reviews.forEach(([text, time], i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'msg';
  b.style.setProperty('--r', tilts[i % tilts.length] + 'deg');
  b.setAttribute('aria-label', 'Ampliar mensaje: ' + text);
  const p = document.createElement('span');
  p.textContent = text;
  const t = document.createElement('time');
  t.textContent = '★ ' + time;
  b.append(p, t);
  b.addEventListener('click', () => {
    lastMsg = b;
    zoomMsg.replaceChildren(p.cloneNode(true), t.cloneNode(true));
    zoom.hidden = false;
  });
  chat.append(b);
});
function closeZoom() {
  if (zoom.hidden) return;
  zoom.hidden = true;
  if (lastMsg) lastMsg.focus();
}
zoom.addEventListener('click', closeZoom);
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeZoom(); });

const brief = document.querySelector('#brief');
const briefStatus = document.querySelector('#brief-status');
brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const via = event.submitter ? event.submitter.dataset.via : 'wa';
  const data = new FormData(brief);
  const name = (data.get('name') || '').trim();
  if (!name) {
    briefStatus.textContent = 'Dejanos tu nombre para poder responderte.';
    brief.querySelector('#f-name').focus();
    return;
  }
  const needs = data.getAll('need');
  const lines = ['Hola TRUE STUDIO, soy ' + name + (data.get('biz') ? ' de ' + data.get('biz').trim() : '') + '.'];
  if (needs.length) lines.push('Me interesa: ' + needs.join(', ') + '.');
  if ((data.get('msg') || '').trim()) lines.push(data.get('msg').trim());
  const text = lines.join('\n');
  const url = via === 'mail'
    ? 'mailto:perronevalentina78@gmail.com?subject=' + encodeURIComponent('Consulta desde la web — ' + name) + '&body=' + encodeURIComponent(text)
    : 'https://wa.me/5492645295973?text=' + encodeURIComponent(text);
  briefStatus.textContent = via === 'mail' ? 'Abrimos tu correo con el mensaje listo para enviar.' : 'Abrimos WhatsApp con el mensaje listo para enviar.';
  window.location.href = url;
});
