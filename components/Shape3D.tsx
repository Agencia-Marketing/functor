import Image from "next/image";

export type ShapeName =
  | "aro"
  | "aro-diagonal"
  | "aros"
  | "atomo"
  | "cubo"
  | "heptagono";

const labels: Record<ShapeName, string> = {
  aro: "Aro de cristal",
  "aro-diagonal": "Aro diagonal",
  aros: "Aros entrelazados",
  atomo: "Átomo orbital",
  cubo: "Cubo modular de cristal",
  heptagono: "Poliedro facetado",
};

/**
 * Render 3D decorativo. Los archivos son JPEG sobre fondo blanco (~254),
 * así que `mix-blend-multiply` elimina el fondo sobre el sitio claro.
 * Decorativo por defecto (aria-hidden); pasar `decorative={false}` si aporta significado.
 */
export default function Shape3D({
  name,
  className = "",
  float = false,
  decorative = true,
  priority = false,
  sizes = "(max-width: 768px) 60vw, 30vw",
}: {
  name: ShapeName;
  className?: string;
  float?: boolean;
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`relative ${float ? "float-slow" : ""} ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={`/3d/${name}.jpeg`}
        alt={decorative ? "" : labels[name]}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain mix-blend-multiply"
      />
    </div>
  );
}
