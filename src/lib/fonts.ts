import localFont from "next/font/local";

export const playfair = localFont({
  src: [
    { path: "../assets/fonts/playfair-display-latin.woff2", weight: "400" },
    { path: "../assets/fonts/playfair-display-latin.woff2", weight: "700" },
  ],
  variable: "--font-playfair",
  adjustFontFallback: "Times New Roman",
});

export const cormorant = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond-latin.woff2", weight: "300" },
    { path: "../assets/fonts/cormorant-garamond-latin.woff2", weight: "400" },
    { path: "../assets/fonts/cormorant-garamond-latin.woff2", weight: "600" },
    { path: "../assets/fonts/cormorant-garamond-latin.woff2", weight: "700" },
  ],
  variable: "--font-cormorant",
  adjustFontFallback: "Times New Roman",
});

export const greatVibes = localFont({
  src: "../assets/fonts/great-vibes-latin.woff2",
  variable: "--font-great-vibes",
  weight: "400",
});

export const montserrat = localFont({
  src: "../assets/fonts/montserrat-latin.woff2",
  variable: "--font-montserrat",
  weight: "300 700",
});

export const raleway = localFont({
  src: "../assets/fonts/raleway-latin.woff2",
  variable: "--font-raleway",
  weight: "300 700",
});

export const cinzel = localFont({
  src: "../assets/fonts/cinzel-latin.woff2",
  variable: "--font-cinzel",
  weight: "400 900",
  adjustFontFallback: "Times New Roman",
});

export const lora = localFont({
  src: "../assets/fonts/lora-latin.woff2",
  variable: "--font-lora",
  weight: "400 700",
  adjustFontFallback: "Times New Roman",
});

export const sourceCodePro = localFont({
  src: "../assets/fonts/source-code-pro-latin.woff2",
  variable: "--font-source-code",
  weight: "400 600",
});

export const dmSerifDisplay = localFont({
  src: "../assets/fonts/dm-serif-display-latin.woff2",
  variable: "--font-dm-serif",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

export const merriweather = localFont({
  src: [
    { path: "../assets/fonts/merriweather-latin.woff2", weight: "300" },
    { path: "../assets/fonts/merriweather-latin.woff2", weight: "400" },
    { path: "../assets/fonts/merriweather-latin.woff2", weight: "700" },
  ],
  variable: "--font-merriweather",
  adjustFontFallback: "Times New Roman",
});

export const josefinSans = localFont({
  src: [
    { path: "../assets/fonts/josefin-sans-latin.woff2", weight: "300" },
    { path: "../assets/fonts/josefin-sans-latin.woff2", weight: "400" },
    { path: "../assets/fonts/josefin-sans-latin.woff2", weight: "600" },
    { path: "../assets/fonts/josefin-sans-latin.woff2", weight: "700" },
  ],
  variable: "--font-josefin",
});

export const libreBaskerville = localFont({
  src: [
    { path: "../assets/fonts/libre-baskerville-latin.woff2", weight: "400" },
    { path: "../assets/fonts/libre-baskerville-latin.woff2", weight: "700" },
  ],
  variable: "--font-libre-baskerville",
  adjustFontFallback: "Times New Roman",
});

export const dancingScript = localFont({
  src: [
    { path: "../assets/fonts/dancing-script-latin.woff2", weight: "400" },
    { path: "../assets/fonts/dancing-script-latin.woff2", weight: "700" },
  ],
  variable: "--font-dancing-script",
});

export const crimsonPro = localFont({
  src: [
    { path: "../assets/fonts/crimson-pro-latin.woff2", weight: "300" },
    { path: "../assets/fonts/crimson-pro-latin.woff2", weight: "400" },
    { path: "../assets/fonts/crimson-pro-latin.woff2", weight: "600" },
    { path: "../assets/fonts/crimson-pro-latin.woff2", weight: "700" },
  ],
  variable: "--font-crimson-pro",
  adjustFontFallback: "Times New Roman",
});

export const bitter = localFont({
  src: [
    { path: "../assets/fonts/bitter-latin.woff2", weight: "300" },
    { path: "../assets/fonts/bitter-latin.woff2", weight: "400" },
    { path: "../assets/fonts/bitter-latin.woff2", weight: "600" },
    { path: "../assets/fonts/bitter-latin.woff2", weight: "700" },
  ],
  variable: "--font-bitter",
  adjustFontFallback: "Times New Roman",
});

export const philosopher = localFont({
  src: [
    { path: "../assets/fonts/philosopher-latin.woff2", weight: "400" },
    { path: "../assets/fonts/philosopher-bold-latin.woff2", weight: "700" },
  ],
  variable: "--font-philosopher",
});

export const abrilFatface = localFont({
  src: "../assets/fonts/abril-fatface-latin.woff2",
  variable: "--font-abril-fatface",
  weight: "400",
});

export const geist = localFont({
  src: "../assets/fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const fontVariables = [
  playfair.variable,
  cormorant.variable,
  greatVibes.variable,
  montserrat.variable,
  raleway.variable,
  cinzel.variable,
  lora.variable,
  sourceCodePro.variable,
  dmSerifDisplay.variable,
  merriweather.variable,
  josefinSans.variable,
  libreBaskerville.variable,
  dancingScript.variable,
  crimsonPro.variable,
  bitter.variable,
  philosopher.variable,
  abrilFatface.variable,
  geist.variable,
].join(" ");
