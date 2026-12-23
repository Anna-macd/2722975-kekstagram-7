const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const Method = {
  GET: 'GET',
  POST: 'POST',
};
const ErrorText = {
  GET: 'Не удалось загрузить фотографии. Попробуйте обновить страницу.',
  POST: 'Не удалось отправить фотографию. Попробуйте ещё раз.',
};

function load(route, method = Method.GET, body = null) {
  return fetch(`${BASE_URL}${route}`, {method, body})
    .then((response) => {
      if (!response.ok) {
        throw new Error(ErrorText[method]);
      }
      return method === Method.GET ? response.json() : response;
    })
    .catch(() => {
      throw new Error(ErrorText[method]);
    });
}

function getData() {
  return load('/data');
}
function sendData(body) {
  return load('', Method.POST, body);
}

export {getData, sendData};
