const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const getHashtags = (value) => value.trim() ? value.trim().split(/\s+/) : [];
const hasValidHashtags = (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));
const hasAllowedHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;
const hasUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};
const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

export {hasValidHashtags, hasAllowedHashtagCount, hasUniqueHashtags, hasValidComment};
