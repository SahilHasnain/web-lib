export const siteUrl = new URL("https://books.bloomoralabs.org");

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}
