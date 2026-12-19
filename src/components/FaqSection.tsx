import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/pricingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8"
    >
      <div className="mb-8 text-center sm:mb-10">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#503426] uppercase">
          COMMON QUESTIONS
        </p>
        <h2
          id="faq-heading"
          className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#382A24] sm:text-4xl"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="divide-y divide-[#503426]/12 rounded-2xl border border-[#503426]/12 bg-white shadow-sm">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `${item.id}-panel`;
          const buttonId = `${item.id}-button`;

          return (
            <div key={item.id} className="px-5 sm:px-7">
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#382A24] transition-colors hover:text-[#503426] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#C18A55] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="pb-5 text-sm leading-relaxed text-[#6B5347]"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
