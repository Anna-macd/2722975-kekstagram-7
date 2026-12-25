import {isEscapeKey} from './util.js';

const COMMENTS_STEP = 5;
const bigPicture = document.querySelector('.big-picture');
const bigImage = bigPicture.querySelector('.big-picture__img img');
const commentsContainer = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsContainer.querySelector('.social__comment').cloneNode(true);
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsCount = commentCount.querySelector('.comments-count');
const shownCommentsCount = commentCount.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const likesCount = bigPicture.querySelector('.likes-count');
const caption = bigPicture.querySelector('.social__caption');
let previousFocus = null;
let photoComments = [];
let visibleComments = 0;

function renderComments(comments) {
  const fragment = document.createDocumentFragment();
  comments.forEach(({avatar, name, message}) => {
    const comment = commentTemplate.cloneNode(true);
    const image = comment.querySelector('.social__picture');
    image.src = avatar;
    image.alt = name;
    comment.querySelector('.social__text').textContent = message;
    fragment.append(comment);
  });
  commentsContainer.append(fragment);
}

function showMoreComments() {
  const nextComments = photoComments.slice(visibleComments, visibleComments + COMMENTS_STEP);
  renderComments(nextComments);
  visibleComments += nextComments.length;
  shownCommentsCount.textContent = visibleComments;
  commentsCount.textContent = photoComments.length;
  commentsLoader.classList.toggle('hidden', visibleComments >= photoComments.length);
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  photoComments = [];
  visibleComments = 0;
  if (previousFocus) {
    previousFocus.focus();
  }
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

function openBigPicture({url, description, likes, comments}) {
  previousFocus = document.activeElement;
  bigImage.src = url;
  bigImage.alt = description;
  likesCount.textContent = likes;
  caption.textContent = description;
  commentsContainer.replaceChildren();
  photoComments = comments;
  visibleComments = 0;
  commentCount.classList.remove('hidden');
  showMoreComments();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.focus();
}

function onCloseButtonClick() {
  closeBigPicture();
}

function onCommentsLoaderClick() {
  showMoreComments();
}

closeButton.addEventListener('click', onCloseButtonClick);
commentsLoader.addEventListener('click', onCommentsLoaderClick);

export {openBigPicture};
