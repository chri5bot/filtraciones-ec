import { absolute, marca } from "./shared.mjs";
export function meta(title, description, path) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      title: title + " | " + marca,
      description,
      url: absolute(path),
      type: "website",
      locale: "es_EC",
      siteName: marca,
      images: [
        {
          url: absolute("/portada.png"),
          width: 1200,
          height: 630,
          alt: "Filtraciones de datos en Ecuador",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absolute("/portada.png")],
    },
  };
}
export const schemaGraph = (list) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": list }).replace(
    /</g,
    "\\u003c",
  );
