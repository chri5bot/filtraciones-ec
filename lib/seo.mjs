export function meta(title, description, canonical) {
  return { title, description, canonical };
}
export const schemaGraph = (list) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": list }).replace(
    /</g,
    "\\u003c",
  );
