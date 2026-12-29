// Adaptado de midudev/brechas.es (MIT, public/brechas-LICENSE.txt)
// Dibujadas a 18 × 12 píxeles y simplificadas a ese tamaño, por eso no llevan viewBox.
// Aquí solo están los países que se enlazan en «En otros países».
export type Trazo = [color: string, d: string];
const fondo = "M0 0h18v12H0z";

// Cada franja sigue un píxel por debajo de la siguiente para que no quede una línea entre ambas. Si llegara
// hasta el final, su color asomaría en las esquinas redondeadas.
const franjas = (
  total: number,
  colores: string[],
  trazo: (desde: number, hasta: number) => string,
) =>
  colores.map((color, i): Trazo => {
    const ancho = total / colores.length;
    return [color, trazo(i * ancho, Math.min(total, (i + 1) * ancho + 1))];
  });
const filas = (...colores: string[]) =>
  franjas(12, colores, (desde, hasta) => `M0 ${desde}h18V${hasta}H0z`);
const columnas = (...colores: string[]) =>
  franjas(18, colores, (desde, hasta) => `M${desde} 0H${hasta}v12H${desde}z`);

export const banderas: Record<string, Trazo[]> = {
  España: [
    ["#c60b1e", fondo],
    ["#ffc400", "M0 3h18v6H0z"],
  ],
  México: [
    ...columnas("#064", "#fff", "#c12"),
    ["#8a5a2b", "M9 3.6q2 .5 1.7 2.6L9.6 7.6 7.6 6.8 8 4.9z"],
    ["#3a8a4a", "M6.9 7q2.1 2.6 4.2 0l.4.7q-2.5 2.8-5 0z"],
  ],
  Uruguay: [
    ["#fff", fondo],
    [
      "#0038a8",
      "M7 1.33h11v1.34H7zM7 4h11v1.33H7zM0 6.67h18V8H0zM0 9.33h18v1.34H0z",
    ],
    [
      "#fcb813",
      "M3.5.9l.6 1.2 1.3-.4-.4 1.3 1.2.6-1.2.6.4 1.3-1.3-.4-.6 1.2-.6-1.2-1.3.4L2 4.2.8 3.6 2 3l-.4-1.3 1.3.4z",
    ],
  ],
  Argentina: [
    ...filas("#74acdf", "#fff", "#74acdf"),
    [
      "#f6b40e",
      "M9 4.2L9.4 5L10.3 4.7L10 5.6L10.8 6L10 6.4L10.3 7.3L9.4 7L9 7.8L8.6 7L7.7 7.3L8 6.4L7.2 6L8 5.6L7.7 4.7L8.6 5z",
    ],
  ],
  Suiza: [
    ["#d52b1e", fondo],
    ["#fff", "M8 2h2v3h3v2h-3v3H8V7H5V5h3z"],
  ],
  Colombia: [
    ["#fcd116", "M0 0h18V7H0z"],
    ["#003893", "M0 6h18V10H0z"],
    ["#ce1126", "M0 9h18V12H0z"],
  ],
};
