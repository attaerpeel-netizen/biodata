export const DEFAULT_SETTINGS: Record<string, string> = {
  siteTitle: "Atta Alfarizi — Portofolio",
  metaDescription: "Portofolio Atta Alfarizi, pelajar dan web developer.",
  themeColor: "#0b0b0d",
};

export const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS);

export function settingsToObject(rows: { key: string; value: string }[]): Record<string, string> {
  const result: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const row of rows) {
    if (SETTING_KEYS.includes(row.key)) result[row.key] = row.value;
  }
  return result;
}
