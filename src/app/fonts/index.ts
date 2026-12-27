import localFont from 'next/font/local';

// Google Fonts'taki Fraunces ve Inter'in küçültülmüş hali (ikisi de SIL OFL lisanslı):
// 400-600 kalınlık; "latin" temel harfler, "tr" yalnızca ğ Ğ ş Ş İ ₺. Google'ın kendi dosyaları bu birkaç
// harf için 115 KB fazladan indiriyordu. Sitede 600'den kalın yazı (font-bold) kullanma.
const frauncesLatin = localFont({ src: './fraunces-latin.woff2', weight: '400 600', display: 'swap', adjustFontFallback: 'Times New Roman' });
const frauncesTr = localFont({ src: './fraunces-tr.woff2', weight: '400 600', display: 'swap', adjustFontFallback: false });
const interLatin = localFont({ src: './inter-latin.woff2', weight: '400 600', display: 'swap', adjustFontFallback: 'Arial' });
const interTr = localFont({ src: './inter-tr.woff2', weight: '400 600', display: 'swap', adjustFontFallback: false });

type Font = { style: { fontFamily: string } };
// Türkçe harfler yedek yazı tipine düşmesin diye "tr" dosyası yedekten önce gelir
function stack(latin: Font, tr: Font) {
  const [main, ...fallback] = latin.style.fontFamily.split(',');
  return [main, tr.style.fontFamily, ...fallback].join(', ');
}

export const fontVariables = {
  '--font-display': stack(frauncesLatin, frauncesTr),
  '--font-body': stack(interLatin, interTr),
} as React.CSSProperties;
