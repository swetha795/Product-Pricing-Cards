interface FooterProps {
  onContactSales: () => void;
}

export function Footer({ onContactSales }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[#503426]/12 bg-[#EFE1D1]/65"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-[#503426]"
            >
              Cadenza
            </a>
            <p className="mt-2 max-w-sm text-sm text-[#6B5347]">
              Thoughtful SaaS infrastructure built with transparent pricing in Indian Rupees (₹). Cancel or switch tiers anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#382A24]">
            <a href="#pricing" className="transition-colors hover:text-[#503426]">
              Plans
            </a>
            <a href="#compare" className="transition-colors hover:text-[#503426]">
              Compare
            </a>
            <a href="#faq" className="transition-colors hover:text-[#503426]">
              FAQ
            </a>
            <button
              type="button"
              onClick={onContactSales}
              className="btn-transition rounded-lg border border-[#503426]/25 bg-white px-4 py-2 text-sm font-semibold text-[#503426] hover:bg-[#503426] hover:text-white cursor-pointer"
            >
              Request Custom Quote
            </button>
          </div>
        </div>

        <hr className="my-8 border-t border-[#503426]/10" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#6B5347] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Cadenza Workspace. All rights reserved.</p>
          <p>All plans include 14-day free trial · No hidden setup fees</p>
        </div>
      </div>
    </footer>
  );
}
