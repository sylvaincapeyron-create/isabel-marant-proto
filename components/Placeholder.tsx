/** Emplacement d'image neutre, en attendant les vrais visuels. */
export function Placeholder({ label, ratio = "3 / 4" }: { label?: string; ratio?: string }) {
  return (
    <div className="placeholder" style={{ aspectRatio: ratio }} aria-hidden>
      {label && <span>{label}</span>}
    </div>
  );
}
