import Image from "next/image";
import { NavPanel } from "@/components/NavPanel";
import { BuyPanel } from "./BuyPanel";
import { ScrollHeader } from "./ScrollHeader";
import "./pdp-test.css";

export const metadata = { title: "PDP (test)" };

// PDP de test d'après la maquette Figma (IM — Design System, 4049:747) :
// les visuels défilent, le bloc nom / description / taille / CTA reste affiché en bas.
const product = {
  name: "Sweatshirt Moby",
  description: "Sweatshirt en coton à logo",
  sizes: ["32", "34", "36", "38", "40", "42", "44"],
};

const visuals = [
  { src: "/pdp-test/look.webp", alt: "Sweatshirt Moby, silhouette" },
  { src: "/pdp-test/packshot.webp", alt: "Packshot", packshot: true },
  { src: "/pdp-test/face.webp", alt: "Sweatshirt Moby, face" },
  { src: "/pdp-test/dos.webp", alt: "Sweatshirt Moby, dos" },
  { src: "/pdp-test/dos.webp", alt: "" },
  { src: "/pdp-test/dos.webp", alt: "" },
];

function Icon({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/pdp-test/${name}.svg`} alt="" width={12} height={12} />;
}

export default function ProductTestPage() {
  return (
    <div className="pdt">
      <ScrollHeader>
        <div className="pdt-head__side">
          <NavPanel buttonClassName="pdt-head__item"><Icon name="burger" /><span>Menu</span></NavPanel>
          <span className="pdt-head__item"><Icon name="search" /><span>Search</span></span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pdp-test/wordmark.svg" alt="Isabel Marant" width={221} height={48} className="pdt-head__logo" />
        <div className="pdt-head__side pdt-head__side--right">
          <span className="pdt-head__item"><span>Login</span><Icon name="account" /></span>
          <span className="pdt-head__item"><span>Cart</span><Icon name="cart" /></span>
        </div>
      </ScrollHeader>

      <main className="pdt-main">
        <div className="pdt-gallery">
          {visuals.map((v, i) => (
            <div key={i} className={v.packshot ? "pdt-visual pdt-visual--packshot" : "pdt-visual"}>
              <div className="pdt-visual__frame">
                <Image src={v.src} alt={v.alt} fill unoptimized priority={i < 2} style={{ objectFit: "cover" }} />
              </div>
            </div>
          ))}
        </div>
        <BuyPanel {...product} />
      </main>
    </div>
  );
}
