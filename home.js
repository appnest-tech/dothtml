const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const toggleMenu = open => {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
};
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
});

const scenes = document.querySelectorAll('.scene');
document.querySelectorAll('#how details').forEach((step, index) => {
  step.addEventListener('toggle', () => {
    if (step.open) scenes.forEach((scene, i) => { scene.hidden = i !== index; });
  });
});

const get = document.getElementById('get');
const sample = document.getElementById('sample');
for (const link of document.querySelectorAll('[data-get]')) {
  link.addEventListener('click', event => {
    if (!get.showModal || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    get.showModal();
  });
}
for (const dialog of [get, sample]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
const titles = { trip: 'Three days in the Dolomites', design: 'Forma collection', report: 'Sample revenue report' };
for (const button of document.querySelectorAll('[data-example]')) {
  button.addEventListener('click', () => {
    const id = button.dataset.example;
    document.getElementById('sample-title').textContent = titles[id];
    for (const demo of document.querySelectorAll('.demo')) demo.hidden = demo.id !== id;
    sample.showModal();
    sample.scrollTop = 0;
  });
}

// Sample data belongs to the fictional report alone.
const revenue = [12600, 18500, 17100, 23200, 26450, 30600, 27800, 30500, 33200, 31600, 36500, 40200];
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const dollars = value => '$' + value.toLocaleString('en-US');
function plot(period) {
  const values = revenue.slice(period * 6, period * 6 + 6);
  document.getElementById('amount').textContent = dollars(values.reduce((sum, n) => sum + n, 0));
  const bars = document.getElementById('bars');
  bars.replaceChildren();
  values.forEach((value, i) => {
    const column = document.createElement('div');
    column.style.height = (value / 450) + '%';
    const month = document.createElement('span');
    month.textContent = months[period * 6 + i];
    const label = document.createElement('b');
    label.textContent = dollars(value);
    column.append(month, label);
    bars.append(column);
  });
}
plot(0);
for (const demo of document.querySelectorAll('.demo')) {
  const options = demo.querySelectorAll('.selector button');
  options.forEach((option, index) => option.addEventListener('click', () => {
    options.forEach(button => button.setAttribute('aria-pressed', String(button === option)));
    if (demo.id === 'report') plot(index);
    if (demo.id === 'trip') demo.querySelectorAll('[aria-live] > div').forEach((day, i) => { day.hidden = i !== index; });
    if (demo.id === 'design') demo.querySelector('.product').style.filter = ['none', 'hue-rotate(70deg) saturate(.46)', 'hue-rotate(238deg) saturate(.58)'][index];
  }));
}
