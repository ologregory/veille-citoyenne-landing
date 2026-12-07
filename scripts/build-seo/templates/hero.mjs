// Génère l'image hero 1200×630 pour Discover / OG / Twitter
// Utilise Satori (Vercel OG) pour composer en SVG puis Resvg pour rasteriser en PNG
// Design aligné sur le système v12.css de vc-marketing : navy #1B2B5E, primary #4F55E8, rouge #D93A3A

import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "fs";

const fontRegular = readFileSync(new URL("../lib/Inter-Regular.otf", import.meta.url));
const fontSemibold = readFileSync(new URL("../lib/Inter-SemiBold.otf", import.meta.url));
const fontBold = readFileSync(new URL("../lib/Inter-Bold.otf", import.meta.url));
const logoVc = "data:image/png;base64," + readFileSync(new URL("../lib/logo-vc.png", import.meta.url)).toString("base64");

// Embed une image locale en data URL (pour le POC, les fetches RappelConso tournent côté GitHub Action en prod)
function embedLocal(relativePath) {
  const buf = readFileSync(new URL(relativePath, import.meta.url));
  const ext = relativePath.toLowerCase().endsWith(".png") ? "png" : "jpeg";
  return `data:image/${ext};base64,` + buf.toString("base64");
}

const COLORS = {
  navy: "#1B2B5E",
  primary: "#4F55E8",
  marine: "#13132A",
  red: "#D93A3A",
  white: "#FFFFFF",
  paper: "#F5F6FA",
};

// Helpers Satori : arbres React sans JSX
const el = (type, props, ...children) => ({ type, props: { ...props, children: children.length === 1 ? children[0] : children } });

function heroTree({ produit, marque, risque, dateFr, lot, siloLabel, photoDataUrl }) {
  return el("div", {
    style: {
      width: 1200, height: 630, display: "flex", flexDirection: "column",
      background: `linear-gradient(135deg, ${COLORS.navy} 0%, ${COLORS.primary} 100%)`,
      fontFamily: "Inter", color: COLORS.white, padding: "36px 56px 28px 56px",
      boxSizing: "border-box",
    },
  },
    // Rangée haut : badge RAPPEL + logo VC
    el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
      el("div", { style: {
        display: "flex", alignItems: "center", background: COLORS.red, color: COLORS.white,
        fontWeight: 700, fontSize: 24, letterSpacing: 3, padding: "10px 22px", borderRadius: 10,
      }}, "RAPPEL PRODUIT"),
      el("img", { src: logoVc, width: 136, height: 136, style: { display: "block" } }),
    ),
    // Corps : 2 colonnes (texte à gauche, photo à droite)
    el("div", { style: { display: "flex", marginTop: 32, flexGrow: 1 } },
      // Colonne gauche : texte produit + carte risque/lot
      el("div", { style: { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, paddingRight: 32 } },
        el("div", { style: {
          fontSize: produit.length > 40 ? 44 : produit.length > 25 ? 52 : 60,
          fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em",
          display: "flex",
        }}, produit),
        marque ? el("div", { style: {
          fontSize: 26, fontWeight: 600, color: "#C9CCF5", display: "flex", marginTop: 10,
        }}, marque) : "",
        el("div", { style: {
          background: COLORS.white, color: COLORS.marine, borderRadius: 16,
          padding: "18px 22px", display: "flex", flexDirection: "column", marginTop: 20,
        }},
          el("div", { style: { display: "flex", alignItems: "center", fontSize: 21, fontWeight: 600 } },
            el("div", { style: {
              background: COLORS.red, color: COLORS.white, fontWeight: 700,
              padding: "5px 14px", borderRadius: 999, fontSize: 17, display: "flex", marginRight: 12,
            }}, "Risque"),
            el("div", { style: { display: "flex" } }, risque),
          ),
          lot ? el("div", { style: { fontSize: 18, color: "#5B6380", fontWeight: 500, display: "flex", marginTop: 6 } }, "Lot : " + lot) : "",
        ),
      ),
      // Colonne droite : photo officielle du produit (300×300 dans carte blanche)
      el("div", { style: {
        display: "flex", flexShrink: 0, flexDirection: "column", alignItems: "center", justifyContent: "center",
        width: 300, height: 300, background: COLORS.white, borderRadius: 22, padding: 16,
        boxShadow: "0 16px 42px rgba(0,0,0,0.28)",
      }},
        photoDataUrl
          ? el("img", { src: photoDataUrl, width: 268, height: 268, style: {
              display: "block", objectFit: "contain",
            }})
          : el("div", { style: {
              display: "flex", flexDirection: "column", alignItems: "center",
              color: "#A9AAC2", fontSize: 18, fontWeight: 500,
            }},
              el("div", { style: {
                display: "flex", width: 72, height: 72, borderRadius: 999, background: "#F0F1F8",
                alignItems: "center", justifyContent: "center", color: "#C4C6D9", fontSize: 40, marginBottom: 14,
              }}, "⌧"),
              el("div", { style: { display: "flex" } }, "Photo officielle"),
              el("div", { style: { display: "flex", fontSize: 14, color: "#C4C6D9", marginTop: 4 } }, "RappelConso"),
            ),
      ),
    ),
    // Bandeau bas : silo + source
    el("div", { style: {
      display: "flex", justifyContent: "space-between", alignItems: "center",
      borderTop: "2px solid rgba(255,255,255,0.28)", paddingTop: 14, marginTop: 20,
      fontSize: 18, color: "#E8E9FB",
    }},
      el("div", { style: { display: "flex" } }, siloLabel),
      el("div", { style: { display: "flex" } }, "RappelConso · publié le " + dateFr),
    ),
  );
}

export { embedLocal };

export async function renderHero(data) {
  const svg = await satori(heroTree(data), {
    width: 1200, height: 630,
    fonts: [
      { name: "Inter", data: fontRegular, weight: 400, style: "normal" },
      { name: "Inter", data: fontSemibold, weight: 600, style: "normal" },
      { name: "Inter", data: fontBold, weight: 700, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return { svg, png };
}
