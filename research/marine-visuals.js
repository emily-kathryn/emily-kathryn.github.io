const slider = document.querySelector('#detection-reveal');
const frame = document.querySelector('#frame-comparison');
if (slider && frame) {
  const update = () => {
    const value = slider.valueAsNumber;
    frame.style.setProperty('--reveal', value + '%');
    frame.toggleAttribute('data-edge', value === 0 || value === 100);
    slider.setAttribute('aria-valuetext', value + '% of model prediction revealed');
  };
  update();
  slider.addEventListener('input', update);
  slider.closest('.comparison-controls').hidden = false;
}

const rows = [...document.querySelectorAll('.site-row')];
const note = document.querySelector('#site-note');
if (note) {
  for (const row of rows) row.addEventListener('click', () => {
    for (const item of rows) item.setAttribute('aria-pressed', String(item === row));
    note.textContent = row.dataset.note;
  });
}
