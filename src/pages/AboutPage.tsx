import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from '../components/EditorialImage';

export const AboutPage: React.FC = () => {
  const { navigateToCollection, navigateToInfo } = useStore();

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      <section className="border-b border-[#38251E]/10 bg-[#F1EAE0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Our Story · {STORE_CONFIG.brandPlaceholderNote}
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] text-[#38251E]">
                More Than Shoes. A Better Way to Feel Every Step.
              </h1>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#614B40]">
                We believe finding the right footwear should feel simple. Our
                carefully selected collection brings together comfort-focused
                shoes, trusted brands, orthotics, and supportive solutions for
                different needs and preferences.
              </p>
              <div className="mt-7 border border-[#38251E]/12 bg-[#F8F4ED] p-5 text-xs leading-relaxed text-[#614B40]">
                <p className="font-medium tracking-[0.14em] uppercase text-[#38251E]">
                  Editable Company Heritage Placeholder
                </p>
                <p className="mt-1.5">
                  {STORE_CONFIG.placeholders.foundedNote} — Insert your store’s
                  verified founding year, community roots, team background, and
                  any certified credentials here before launching.
                </p>
              </div>
            </div>

            <div className="aspect-[5/4] w-full overflow-hidden border border-[#38251E]/10 bg-[#E5D4C0] lg:col-span-6">
              <EditorialImage
                src="./images/boutique-interior.jpg"
                fallback="./images/boutique-interior.jpg"
                alt="Serene comfort footwear boutique with espresso shelving and travertine bench"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="commitment"
        className="scroll-mt-28 mx-auto max-w-[1440px] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
            Our Philosophy
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-light text-[#38251E]">
            Our Commitment to Comfort
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Thoughtful Curation',
              body: 'Every style is selected for enduring material quality, supportive construction, and effortless wearability — bringing together Birkenstock, Mephisto, New Balance, and 20+ additional comfort labels.',
            },
            {
              num: '02',
              title: 'Inclusive Width Range',
              body: 'Comfort starts with proper proportion. Our assortment spans narrow, medium, wide, and extra-wide silhouettes so customers can discover a fit tailored to their natural foot shape.',
            },
            {
              num: '03',
              title: 'Supportive Foundations',
              body: 'Beyond footwear, we highlight contoured arch supports, full-length orthotic insoles, and soft everyday cushioning designed to complement how you walk each day.',
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="border border-[#38251E]/12 bg-[#F1EAE0]/60 p-8"
            >
              <span className="font-serif text-3xl text-[#A8754E] tabular-nums">
                {pillar.num}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-[#38251E]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#614B40]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigateToCollection({ category: 'all' })}
            className="btn-espresso inline-flex items-center gap-3 px-8 py-4 text-[11px] font-medium tracking-[0.18em] uppercase"
          >
            <span>Explore Footwear</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateToInfo('contact')}
            className="btn-outline-espresso inline-flex items-center gap-3 px-8 py-4 text-[11px] font-medium tracking-[0.18em] uppercase"
          >
            <span>Contact &amp; Store Placeholders</span>
          </button>
        </div>
      </section>
    </div>
  );
};
