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

export {getRandomInteger, getRandomItem, createIdGenerator, isEscapeKey};
