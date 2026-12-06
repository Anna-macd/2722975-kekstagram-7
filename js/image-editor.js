const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''},
};
const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleInput = form.querySelector('.scale__control--value');
const effectContainer = form.querySelector('.img-upload__effect-level');
const effectInput = form.querySelector('.effect-level__value');
const slider = form.querySelector('.effect-level__slider');
let scale = MAX_SCALE;
let currentEffect = 'none';

const setScale = (value) => {
  scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

noUiSlider.create(slider, {
  range: {min: 0, max: 1},
  start: 1,
  step: 0.1,
  connect: 'lower',
});

slider.noUiSlider.on('update', () => {
  const effect = EFFECTS[currentEffect];
  if (effect) {
    const value = Number(slider.noUiSlider.get());
    effectInput.value = value;
    preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
  }
});

const setEffect = (name) => {
  currentEffect = name;
  const effect = EFFECTS[name];
  effectContainer.classList.toggle('hidden', !effect);
  if (effect) {
    slider.noUiSlider.updateOptions({
      range: {min: effect.min, max: effect.max},
      step: effect.step,
      start: effect.max,
    });
  } else {
    preview.style.filter = '';
    effectInput.value = '';
  }
};

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  form.querySelector('#effect-none').checked = true;
  setEffect('none');
};

form.querySelector('.scale__control--smaller').addEventListener('click', () => setScale(scale - SCALE_STEP));
form.querySelector('.scale__control--bigger').addEventListener('click', () => setScale(scale + SCALE_STEP));
form.querySelector('.effects__list').addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

resetImageEditor();

export {resetImageEditor};
