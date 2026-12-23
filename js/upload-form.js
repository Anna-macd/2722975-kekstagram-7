import {hasValidHashtags, hasAllowedHashtagCount, hasUniqueHashtags, hasValidComment} from './validation.js';
import {resetImageEditor} from './image-editor.js';
import {isEscapeKey} from './util.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage, isMessageOpen} from './message.js';
import {loadImagePreview, resetImagePreview} from './image-upload.js';

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};
const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
let isSubmitting = false;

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
  resetImagePreview();
  pristine.reset();
  fileInput.focus();
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isMessageOpen() && evt.target !== hashtagsInput && evt.target !== descriptionInput) {
    evt.preventDefault();
    closeUploadForm();
  }
}

function onFileInputChange() {
  const file = fileInput.files[0];
  if (file) {
    if (!loadImagePreview(file)) {
      fileInput.value = '';
      showErrorMessage();
      return;
    }
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
    closeButton.focus();
  }
}

function onCloseButtonClick(evt) {
  evt.preventDefault();
  closeUploadForm();
}

function setSubmitButtonState(isDisabled) {
  isSubmitting = isDisabled;
  submitButton.disabled = isDisabled;
  submitButton.textContent = isDisabled ? SubmitButtonText.SENDING : SubmitButtonText.IDLE;
}

function onFormSubmit(evt) {
  evt.preventDefault();
  if (isSubmitting || !pristine.validate()) {
    return;
  }

  setSubmitButtonState(true);
  sendData(new FormData(form))
    .then(() => {
      closeUploadForm();
      showSuccessMessage();
    })
    .catch(showErrorMessage)
    .finally(() => setSubmitButtonState(false));
}

form.addEventListener('submit', onFormSubmit);
fileInput.addEventListener('change', onFileInputChange);
closeButton.addEventListener('click', onCloseButtonClick);
