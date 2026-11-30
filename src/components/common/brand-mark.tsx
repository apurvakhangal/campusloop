export function BrandMark({
  href = "#top",
  ariaLabel = "CampusLoop home",
}: {
  href?: string;
  ariaLabel?: string;
}) {
  return (
    <a className="brand-mark" href={href} aria-label={ariaLabel}>
      campusloop<span className="brand-mark__dot">.</span>
    </a>
  );
}