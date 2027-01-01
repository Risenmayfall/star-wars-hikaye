// Sabit tohumlu rastgelelik: her çalıştırmada aynı sonuç
export const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
export const sik = (k: number) => Math.max(0, Math.min(1, k));
export const cikis = (k: number) => 1 - Math.pow(1 - k, 3);
export const kare = (k: number) => k * k;
export const dogru = (k: number) => k;
export const yumusat = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export type Kare = { ms: number; x: number; y: number; s: number; r: number; e: (k: number) => number };
export type Nokta = { x: number; y: number; s: number; r: number };

// Anahtar karelerden o anki konum, ölçek ve açı
export const yolBul = (kf: Kare[], ms: number): Nokta => {
  if (ms <= kf[0].ms) return kf[0];
  for (let i = 1; i < kf.length; i += 1) {
    if (ms <= kf[i].ms) {
      const a = kf[i - 1];
      const b = kf[i];
      const k = b.e((ms - a.ms) / (b.ms - a.ms));
      return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), s: lerp(a.s, b.s, k), r: lerp(a.r, b.r, k) };
    }
  }
  return kf[kf.length - 1];
};

// Zarf: a'ya kadar 0, a-b arası yükselir, b-c arası 1, c-d arası söner
export const trap = (ms: number, a: number, b: number, c: number, d: number) =>
  ms < a ? 0 : ms < b ? (ms - a) / (b - a) : ms < c ? 1 : ms < d ? 1 - (ms - c) / (d - c) : 0;