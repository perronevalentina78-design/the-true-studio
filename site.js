const projects = {
  deep: {
    sector: '01 / Bienestar y deporte',
    title: 'DeepRecovery',
    intro: 'Comunicación para una marca de recuperación deportiva y su Ironman Experience.',
    scope: [
      'Conceptos y guiones para mostrar el circuito de recuperación.',
      'Contenido para deportistas y visitantes de San Juan.',
      'Piezas de difusión para la experiencia junto a Hotel Albertina.'
    ]
  },
  hotel: {
    sector: '02 / Hotelería y turismo',
    title: 'Hotel Albertina',
    intro: 'Contenido audiovisual para dar a conocer el hotel y comunicar sus espacios para eventos.',
    scope: [
      'Concepto y guion para un video dirigido a visitantes del Ironman.',
      'Piezas de comunicación para la experiencia junto a DeepRecovery.',
      'Guion comercial para presentar el salón a empresas que organizan eventos corporativos.'
    ]
  },
  sv: {
    sector: '03 / Bazar y comercio',
    title: 'SV',
    intro: 'Contenido editorial para comunicar productos de bazar y hogar en situaciones cotidianas.',
    scope: [
      'Ideas y guiones para presentar productos y sus usos.',
      'Carruseles con consejos de cuidado y ambientación.',
      'Piezas de comunicación para la planificación de redes.'
    ]
  },
  damaris: {
    sector: '04 / Belleza y cuidado personal',
    title: 'Damaris Peluquería',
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
