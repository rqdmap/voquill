const HAN_CHARACTER_REGEX = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/gu;
const WORDLIKE_RUN_REGEX = /[\p{L}\p{N}]+/gu;

const countWhitespaceWords = (text: string): number => {
  const words = text.trim().split(/\s+/);
  return words
    .filter((word) => word.length > 0)
    .reduce((count, word) => {
      return count + Math.ceil(word.length / 100);
    }, 0);
};

export const countWords = (text: string): number => {
  const trimmed = text.trim();

  if (trimmed.length === 0) {
    return 0;
  }

  const hanCharacters = trimmed.match(HAN_CHARACTER_REGEX);
  if (!hanCharacters || hanCharacters.length === 0) {
    return countWhitespaceWords(trimmed);
  }

  const nonHanRuns = trimmed.replace(HAN_CHARACTER_REGEX, " ").match(WORDLIKE_RUN_REGEX);
  return hanCharacters.length + (nonHanRuns?.length ?? 0);
};
