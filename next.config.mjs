export default {
  poweredByHeader: false,
  // El dominio público se comparte con el generador de CSV en el navegador.
  env: {
    SITE_URL: process.env.SITE_URL || "https://filtraciones-ec.vercel.app",
  },
  async redirects() {
    const base = (
      process.env.SITE_URL || "https://filtraciones-ec.vercel.app"
    ).replace(/\/$/, "");
    return [
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "brechas-ec[.]vercel[.]app" }],
        destination: base + "/:path",
        permanent: true,
      },
    ];
  },
  devIndicators: false,
  experimental: { cpus: 3 },
  async headers() {
    if (process.env.NODE_ENV === "development") return [];
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "X-Frame-Options": "DENY",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Content-Security-Policy":
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
