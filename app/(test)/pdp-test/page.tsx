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
  price: "350€",
  description: "vinyl print cotton sweatshirt",
  sizes: ["32", "34", "36", "38", "40", "42", "44"],
};

// « cutout » : packshot détouré, cadré sur fond gris comme dans la maquette.
const cutout = { inset: "auto", left: "-0.42%", top: "13.36%", width: "100.83%", height: "94.53%" } as const;
const visuals = [
  { src: "/pdp-test/vinyle-look.webp", alt: `${product.name}, silhouette` },
  { src: "/pdp-test/vinyle-packshot.webp", alt: `${product.name}, packshot`, cutout: true, packshot: true },
  { src: "/pdp-test/vinyle-face.webp", alt: `${product.name}, face` },
  { src: "/pdp-test/vinyle-detail.webp", alt: `${product.name}, détail du motif` },
  { src: "/pdp-test/vinyle-dos.webp", alt: `${product.name}, dos` },
  { src: "/pdp-test/vinyle-packshot.webp", alt: "", cutout: true },
];

function Icon({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/pdp-test/${name}.svg`} alt="" width={12} height={12} />;
}

export default function ProductTestPage() {
  return (
    <div className="pdt">
      <ScrollHeader
        menu={<NavPanel buttonClassName="pdt-head__item"><Icon name="burger" /><span>Menu</span></NavPanel>}
        menuCopy={<span className="pdt-head__item"><Icon name="burger" /><span>Menu</span></span>}
      >
        <span className="pdt-head__item"><Icon name="search" /><span>Search</span></span>
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pdp-test/wordmark.svg" alt="Isabel Marant" width={221} height={48} className="pdt-head__logo" />
          <div className="pdt-head__side pdt-head__side--right">
            <span className="pdt-head__item"><span>Login</span><Icon name="account" /></span>
            <span className="pdt-head__item"><span>Cart</span><Icon name="cart" /></span>
          </div>
        </>
      </ScrollHeader>

      <main className="pdt-main">
        <div className="pdt-gallery">
          {visuals.map((v, i) => (
            <div key={i} className={v.packshot ? "pdt-visual pdt-visual--packshot" : "pdt-visual"}>
              <div className={v.cutout ? "pdt-visual__frame pdt-visual__frame--cutout" : "pdt-visual__frame"}>
                <Image src={v.src} alt={v.alt} fill unoptimized priority={i < 2} style={{ objectFit: "cover", ...(v.cutout && cutout) }} />
              </div>
            </div>
          ))}
        </div>
        <BuyPanel {...product} />
      </main>
    </div>
  );
}
