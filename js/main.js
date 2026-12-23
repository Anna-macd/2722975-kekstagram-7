import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import {showLoadError} from './message.js';
import {initFilters} from './filters.js';
import './upload-form.js';

const picturesContainer = document.querySelector('.pictures');

function initPictures(photos) {
  renderPictures(photos);
  initFilters(photos, renderPictures);

  function onPicturesClick(evt) {
    const picture = evt.target.closest('.picture');
    if (picture) {
      evt.preventDefault();
      const photo = photos.find((item) => item.id === Number(picture.dataset.pictureId));
      openBigPicture(photo);
    }
  }

  picturesContainer.addEventListener('click', onPicturesClick);
}

getData().then(initPictures).catch(showLoadError);
