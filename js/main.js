import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showLoadError} from './message.js';
import {initFilters} from './filters.js';
import './upload-form.js';

// Инициализирует галерею после загрузки фотографий.
function initPictures(photos) {
  renderPictures(photos);
  initFilters(photos, renderPictures);
}

getData().then(initPictures).catch(showLoadError);
