// Placeholder wordmark until the supplied logo file is provided.
export const Logo = ({ chip = false, className = "" }) => (
  <a href="#top" data-testid="site-logo" aria-label="BizVision consultX home"
    className={`inline-flex shrink-0 flex-col leading-none ${chip ? "rounded-lg bg-white px-4 py-3" : ""} ${className}`}>
    <span className="font-display text-[21px] font-extrabold tracking-[-0.02em]">
      <span className="text-bv-orange" style={{ WebkitTextStroke: "0.2px #C74B00" }}>BIZVISION</span>{" "}
      <span className="font-bold text-bv-blue">consultX</span>
    </span>
    <span className="mt-1.5 flex items-center gap-2 whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.22em] text-bv-ink3">
      <span className="h-px w-4 bg-bv-ink3/60" />Where precision meets growth
    </span>
  </a>
);
