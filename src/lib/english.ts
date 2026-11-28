import { englishCopy } from "./english-copy";

type TextValues = Record<string, string | number>;

const translateEnglish = (key: string, values?: TextValues) => {
  const copy = englishCopy[key] ?? key;
  if (!values) return copy;
  return copy.replace(/\{\{\s*(\w+)\s*\}\}/g, (placeholder, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name)
      ? String(values[name])
      : placeholder,
  );
};

/** Returns English copy and resolves simple placeholders. */
export function useEnglishText() {
  return { t: translateEnglish };
}
