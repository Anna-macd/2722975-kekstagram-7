import {debounce, getRandomInteger} from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};
const filters = document.querySelector('.img-filters');
const filtersForm = filters.querySelector('.img-filters__form');
const defaultButton = filters.querySelector('#filter-default');

function getRandomPictures(photos) {
  const pictures = photos.slice();
  const count = Math.min(RANDOM_PICTURES_COUNT, pictures.length);
  for (let i = 0; i < count; i++) {
    const randomIndex = getRandomInteger(i, pictures.length - 1);
    [pictures[i], pictures[randomIndex]] = [pictures[randomIndex], pictures[i]];
  }
  return pictures.slice(0, count);
}

function compareComments(firstPhoto, secondPhoto) {
  return secondPhoto.comments.length - firstPhoto.comments.length;
}

function getFilteredPictures(photos, filter) {
  switch (filter) {
    case Filter.RANDOM:
      return getRandomPictures(photos);
    case Filter.DISCUSSED:
      return photos.slice().sort(compareComments);
    default:
      return photos;
  }
}

function initFilters(photos, onFilterChange) {
  const renderFilteredPictures = debounce(onFilterChange, RERENDER_DELAY);
  let activeButton = defaultButton;

  function onFiltersClick(evt) {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }
    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_CLASS);
    renderFilteredPictures(getFilteredPictures(photos, button.id));
  }

  filtersForm.addEventListener('click', onFiltersClick);
  filters.classList.remove('img-filters--inactive');
}

export {initFilters};
