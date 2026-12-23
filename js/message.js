import {isEscapeKey} from './util.js';

const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');
let activeMessage = null;

function isMessageOpen() {
  return activeMessage !== null;
}

function showMessage(template, type) {
  const message = template.cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const inner = message.querySelector(`.${type}__inner`);
  const previousFocus = document.activeElement;

  function closeMessage() {
    message.remove();
    activeMessage = null;
    document.removeEventListener('keydown', onDocumentKeydown);
    message.removeEventListener('click', onMessageClick);
    button.removeEventListener('click', onButtonClick);
    previousFocus.focus();
  }

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  function onMessageClick(evt) {
    if (!inner.contains(evt.target)) {
      closeMessage();
    }
  }

  function onButtonClick() {
    closeMessage();
  }

  activeMessage = message;
  document.body.append(message);
  document.addEventListener('keydown', onDocumentKeydown);
  message.addEventListener('click', onMessageClick);
  button.addEventListener('click', onButtonClick);
  button.focus();
}

function showSuccessMessage() {
  return showMessage(successTemplate, 'success');
}
function showErrorMessage() {
  return showMessage(errorTemplate, 'error');
}

function showLoadError(error) {
  const message = document.createElement('div');
  message.classList.add('data-error');
  message.setAttribute('role', 'alert');
  message.textContent = error.message;
  document.body.append(message);
}

export {showSuccessMessage, showErrorMessage, showLoadError, isMessageOpen};
