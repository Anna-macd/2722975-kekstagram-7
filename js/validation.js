const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

function getHashtags(value) {
  return value.trim() ? value.trim().split(/\s+/) : [];
}
function hasValidHashtags(value) {
  return getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));
}
function hasAllowedHashtagCount(value) {
  return getHashtags(value).length <= MAX_HASHTAGS;
}
function hasUniqueHashtags(value) {
  const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
}
function hasValidComment(value) {
  return value.length <= MAX_COMMENT_LENGTH;
}

export {hasValidHashtags, hasAllowedHashtagCount, hasUniqueHashtags, hasValidComment};
