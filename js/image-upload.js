const FILE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'];
const preview = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const defaultPreview = preview.src;
let imageUrl = null;

function resetImagePreview() {
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
    imageUrl = null;
  }
}

function loadImagePreview(file) {
  const fileName = file.name.toLowerCase();
  if (!FILE_TYPES.some((type) => fileName.endsWith(`.${type}`))) {
    return false;
  }
  resetImagePreview();
  imageUrl = URL.createObjectURL(file);
  preview.src = imageUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${imageUrl}")`;
  });
  return true;
}

export {loadImagePreview, resetImagePreview};
