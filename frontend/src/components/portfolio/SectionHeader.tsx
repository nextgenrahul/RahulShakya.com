export default function SectionHeader({
  eyebrow,
  heading,
  headingId,
}: {
  eyebrow: string;
  heading: string;
  headingId: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="eyebrow text-link">{eyebrow}</span>
      <h2
        id={headingId}
        className="m-0 text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]"
      >
        {heading}
      </h2>
    </div>
  );
}
