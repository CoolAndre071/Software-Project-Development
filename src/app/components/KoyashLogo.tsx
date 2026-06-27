import koyashLogoSrc from "@/imports/KOYASH_V1.svg";

interface KoyashLogoProps {
  height?: number;
  className?: string;
}

export function KoyashLogo({ height = 56, className = "" }: KoyashLogoProps) {
  return (
    <img
      src={koyashLogoSrc}
      alt="KOYASH"
      height={height}
      width={height}
      className={className}
      style={{ display: "block", objectFit: "contain" }}
      draggable={false}
    />
  );
}
