const pages = [...document.querySelectorAll('[data-page]')];
function showPage() {
  const requested = location.hash.slice(1);
  if (requested === 'main') return;
  const active = pages.find(page => page.dataset.page === requested) || pages[0];
  for (const page of pages) page.hidden = page !== active;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + active.dataset.page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title = document.querySelector('nav a[aria-current=page]').textContent + ' · Maa Annapurna Restaurant';
  window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',showPage);
showPage();
for (const button of document.querySelectorAll('.filters button')) {
  button.onclick = () => {
    for (const choice of button.parentElement.children) choice.setAttribute('aria-pressed',String(choice === button));
    for (const row of document.querySelectorAll('[data-category]')) row.hidden = button.textContent !== 'All dishes' && row.dataset.category !== button.textContent;
  };
}
const viewer = document.querySelector('dialog');
for (const tile of document.querySelectorAll('.tile')) {
  tile.onclick = () => {
    const photo = tile.querySelector('img');
    viewer.querySelector('img').src = photo.src;
    viewer.querySelector('img').alt = photo.alt;
    viewer.querySelector('p').textContent = tile.textContent;
    viewer.showModal();
  };
}
viewer.querySelector('button').onclick = () => viewer.close();
const form = document.querySelector('form');
function today() {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
}
form.elements.date.min = today();
form.onsubmit = event => {
  event.preventDefault();
  form.elements.date.min = today();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = 'Hello Maa Annapurna Restaurant, is a table available for ' + data.get('guests') + ' on ' + data.get('date') + ' at ' + data.get('time') + '? ' + data.get('note').trim();
  document.querySelector('#draft').textContent = message;
};
