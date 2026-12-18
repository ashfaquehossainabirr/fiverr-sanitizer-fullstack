import { EMAIL_REGEX, REPLACEMENTS, URL_REGEX, wordRegex } from "./sanitizer.js";

/**
 * Optional word swaps for the suggestions card, e.g. "feedback" -> "response".
 * Nothing here changes the text: the user picks which ones to apply, and the chosen
 * keywords are passed to sanitizeText(). Words inside links and emails are ignored
 * because the sanitizer never replaces those.
 */
export function getReplacementSuggestions(text) {
  if (!text) return [];
  const plain = text.replace(URL_REGEX, " ").replace(EMAIL_REGEX, " ");

  return Object.entries(REPLACEMENTS)
    .filter(([keyword]) => wordRegex(keyword).test(plain))
    .map(([keyword, replacement]) => ({
      type: "replacement",
      keyword,
      replacement,
      message: `Replace "${keyword}" with "${replacement}"`
    }));
}
