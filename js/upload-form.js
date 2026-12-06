import {hasValidHashtags, hasAllowedHashtagCount, hasUniqueHashtags, hasValidComment} from './validation.js';
import {resetImageEditor} from './image-editor.js';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
}, true);

pristine.addValidator(hashtagsInput, hasValidHashtags,
  'Хэш-тег начинается с # и содержит от 1 до 19 букв или цифр.', 3, true);
pristine.addValidator(hashtagsInput, hasAllowedHashtagCount,
  'Можно указать не больше пяти хэш-тегов.', 2, true);
pristine.addValidator(hashtagsInput, hasUniqueHashtags,
  'Хэш-теги не должны повторяться, в том числе в разном регистре.', 1, true);
pristine.addValidator(descriptionInput, hasValidComment,
  'Комментарий должен содержать не больше 140 символов.', 4, true);

function closeUploadForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  resetImageEditor();
  pristine.reset();
  fileInput.focus();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && evt.target !== hashtagsInput && evt.target !== descriptionInput) {
    evt.preventDefault();
    closeUploadForm();
  }
}

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
    closeButton.focus();
  }
});

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
