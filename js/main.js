import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showLoadError} from './message.js';
import {initFilters} from './filters.js';
import './upload-form.js';

function initPictures(photos) {
  renderPictures(photos);
  initFilters(photos, renderPictures);
}

getData().then(initPictures).catch(showLoadError);

// Temporary repository synchronization test.
