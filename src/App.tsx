/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin } from 'lucide-react';
import { ActionLinkButton } from './components/ActionLinkButton';
import { QuickUtilityRow } from './components/QuickUtilityRow';
import { StoreHeroImage } from './components/StoreHeroImage';
import { STORE_ACTION_LINKS, STORE_PROFILE } from './data/storeConfig';

export default function App() {
  return (
    <div
      dir="rtl"
      className="store-page-backdrop min-h-screen w-full flex flex-col items-center justify-start sm:justify-center sm:px-6 sm:py-10 lg:px-10 lg:py-12"
    >
      <main className="w-full sm:max-w-[460px] lg:max-w-[1120px] bg-white sm:rounded-[28px] overflow-hidden shadow-none sm:shadow-[0_24px_60px_-24px_rgba(11,62,154,0.18)] border-b sm:border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <section aria-label="وێنە و لۆگۆی دوکان" className="lg:col-span-7 bg-[#0B3E9A]">
          <StoreHeroImage />
        </section>

        <section
          aria-label="زانیاری و لینکەکانی پێشانگا"
          className="lg:col-span-5 flex flex-col justify-between px-5 pt-6 pb-6 sm:px-7 sm:pt-7 sm:pb-7 lg:px-8 lg:py-7"
        >
          <div>
            <header className="text-center lg:text-right">
              <h1 className="text-[28px] sm:text-[31px] font-bold tracking-tight text-[#0B3E9A] leading-tight [text-wrap:balance]">
                {STORE_PROFILE.name}
              </h1>
              <p className="mt-2 text-[14px] text-slate-600 leading-relaxed max-w-sm mx-auto lg:mx-0">
                {STORE_PROFILE.tagline}
              </p>

              <p className="mt-3 inline-flex items-start justify-center lg:justify-start gap-2 text-[14px] font-medium text-slate-800 leading-relaxed">
                <MapPin
                  className="w-4 h-4 mt-1 shrink-0 text-[#0B3E9A]"
                  aria-hidden="true"
                />
                <span>{STORE_PROFILE.address}</span>
              </p>
            </header>

            <nav
              aria-label="بەستەرە سەرەکییەکان"
              className="mt-5 pt-5 border-t border-slate-200/80 flex flex-col gap-3"
            >
              {STORE_ACTION_LINKS.map((link) => (
                <ActionLinkButton key={link.id} link={link} />
              ))}
            </nav>
          </div>

          <div className="mt-5">
            <QuickUtilityRow />
            <footer className="mt-3 flex items-center justify-center lg:justify-between gap-2 text-[12px] text-slate-500">
              <span>{STORE_PROFILE.owner}</span>
              <span aria-hidden="true" className="lg:hidden">
                ·
              </span>
              <span dir="ltr" className="tabular-nums">
                {STORE_PROFILE.primaryPhoneDisplay}
              </span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
