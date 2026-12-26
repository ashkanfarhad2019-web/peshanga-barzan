import { useState } from 'react';
import { Building2 } from 'lucide-react';
import storeLogoImg from '../assets/images/store_logo.jpg';
import { STORE_PROFILE } from '../data/storeConfig';

export function StoreHeroImage() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full bg-[#0B3E9A] overflow-hidden">
      {!hasError ? (
        <img
          src={storeLogoImg}
          alt={STORE_PROFILE.imageAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center px-6 text-center text-white bg-gradient-to-br from-[#082E75] via-[#0B3E9A] to-[#124BB8]"
          role="img"
          aria-label={STORE_PROFILE.imageAlt}
        >
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
            <Building2 className="w-9 h-9 text-white" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold tracking-tight">{STORE_PROFILE.name}</p>
          <p className="text-sm text-white/85 mt-1 max-w-xs">{STORE_PROFILE.tagline}</p>
        </div>
      )}
    </div>
  );
}
