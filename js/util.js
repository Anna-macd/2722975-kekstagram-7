function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function getRandomItem(items) {
  return items[getRandomInteger(0, items.length - 1)];
}
function createIdGenerator() {
  let lastId = 0;
  return () => ++lastId;
}
function isEscapeKey(evt) {
  return evt.key === 'Escape';
}

// На основе функции из задания «Получить функции от Кекса».
// https://www.freecodecamp.org/news/javascript-debounce-example
function debounce(callback, timeoutDelay = 500) {
  let timeoutId;
  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
}

export {getRandomInteger, getRandomItem, createIdGenerator, isEscapeKey, debounce};
