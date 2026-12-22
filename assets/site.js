const select = document.querySelector('#prime');
const update = () => {
  for (const row of document.querySelectorAll('[data-p]')) {
    row.hidden = row.dataset.p !== select.value;
    if (!row.hidden) document.querySelector('#count b').textContent = row.dataset.count;
  }
};
select.addEventListener('change',update);
update();
const lang=document.querySelector('#lang');
const other=lang.getAttribute('href');
function sync(){lang.href=other+location.hash;}
window.addEventListener('hashchange',sync);
sync();
