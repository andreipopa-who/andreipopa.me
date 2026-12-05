/** Line-drawn climbing holds, each in a 64 x 44 cell: outline, shading or edge lines, and the bolt. */
export interface HoldShape {
  body: string;
  detail: string;
  bolt: [number, number];
}

export const HOLDS: HoldShape[] = [
  // jug
  {
    body: 'M6 30 C3 18 12 8 28 7 C44 6 57 13 57 24 C57 33 49 37 43 33 C37 29 25 29 19 33 C13 37 8 35 6 30 Z',
    detail: 'M16 26 C24 21 37 21 47 25 M21 31 l3 -4 M27 29.5 l3 -4 M33 29.5 l3 -4 M39 30.5 l3 -4',
    bolt: [32, 16],
  },
  // crimp rail
  {
    body: 'M4 25 L12 15 L52 13 L60 19 L58 27 L10 30 Z',
    detail: 'M12 15 L15 22 L59 21 M18 28 l3 -5 M25 28 l3 -5 M32 27.5 l3 -5 M39 27 l3 -5 M46 26.5 l3 -5 M53 26 l3 -4',
    bolt: [36, 17.5],
  },
  // sloper
  {
    body: 'M5 36 C7 19 20 8 32 8 C47 8 58 20 58 36 Z',
    detail: 'M43 36 l10 -13 M48 36 l7 -9 M38 36 l12 -16 M33 36 l11 -15',
    bolt: [26, 22],
  },
  // pinch
  {
    body: 'M20 39 C14 27 16 10 28 5 C38 1 46 11 45 23 C44 33 38 40 30 40 C26 40 22 40 20 39 Z',
    detail: 'M31 6 C28 16 28 29 31 39 M35 12 l7 4 M35 18 l8 4 M35 24 l8 3 M34 30 l7 3',
    bolt: [23, 22],
  },
  // pocket
  {
    body: 'M7 23 C7 12 18 6 32 6 C46 6 57 12 57 23 C57 34 46 39 32 39 C18 39 7 34 7 23 Z',
    detail: 'M20 23 C20 17 26 15 32 15 C39 15 44 17 44 23 C44 28 39 30 32 30 C26 30 20 28 20 23 Z M24 27 l6 -9 M30 29 l8 -12 M36 29 l6 -9',
    bolt: [49, 14],
  },
];
