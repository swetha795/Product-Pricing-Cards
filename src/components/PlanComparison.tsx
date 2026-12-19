import { COMPARISON_ROWS } from '../data/pricingData';

export function PlanComparison() {
  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-8 text-center sm:mb-10">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#503426] uppercase">
          AT A GLANCE
        </p>
        <h2
          id="compare-heading"
          className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#382A24] sm:text-4xl"
        >
          Compare Plan Capabilities
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B5347] sm:text-base">
          Clear limits and built-in scalability across every tier.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#503426]/12 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#503426]/12 bg-[#EFE1D1]/70">
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-wider text-[#503426] uppercase sm:px-6"
                >
                  Capability
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-wider text-[#382A24] uppercase sm:px-6"
                >
                  Starter
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-bold tracking-wider text-[#503426] uppercase sm:px-6"
                >
                  Professional
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-wider text-[#382A24] uppercase sm:px-6"
                >
                  Business
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#503426]/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.capability}
                  className="transition-colors hover:bg-[#F5EDE4]/45"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 font-medium text-[#382A24] sm:px-6"
                  >
                    {row.capability}
                  </th>
                  <td className="tabular-nums px-5 py-4 text-[#6B5347] sm:px-6">
                    {row.starter}
                  </td>
                  <td className="tabular-nums px-5 py-4 font-semibold text-[#503426] sm:px-6">
                    {row.professional}
                  </td>
                  <td className="tabular-nums px-5 py-4 text-[#382A24] sm:px-6">
                    {row.business}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
