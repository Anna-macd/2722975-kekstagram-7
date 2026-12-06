import {createPhotos} from './data.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import './upload-form.js';

const photos = createPhotos();
renderPictures(photos);

document.querySelector('.pictures').addEventListener('click', (evt) => {
  const picture = evt.target.closest('.picture');
  if (picture) {
    evt.preventDefault();
    const photo = photos.find((item) => item.id === Number(picture.dataset.pictureId));
    openBigPicture(photo);
  }
});
