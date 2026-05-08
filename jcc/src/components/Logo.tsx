import type { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  /** "1k" | "2k" — pick the served resolution */
  size?: "1k" | "2k";
};

/**
 * <Logo> — picks the right asset and prefers AVIF (≈70 KB) with a PNG
 * fallback (≈420 KB). The image already has a transparent background so
 * it sits cleanly on both ivory and navy themes.
 */
export function Logo({ size = "1k", alt = "Jajoo Cloth Centre", ...rest }: Props) {
  const avif = `/img/jcc-logo-${size}.avif`;
  const png  = `/img/jcc-logo-${size}.png`;
  return (
    <picture>
      <source srcSet={avif} type="image/avif" />
      <img src={png} alt={alt} {...rest} />
    </picture>
  );
}
