import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Phone, Share2 } from 'lucide-react';
import { STORE_PROFILE } from '../data/storeConfig';

async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below handles restricted clipboard contexts.
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function QuickUtilityRow() {
  const [status, setStatus] = useState<'idle' | 'phone-copied' | 'link-copied'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const flashStatus = (next: 'phone-copied' | 'link-copied') => {
    setStatus(next);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, 2200);
  };

  const handleCopyPhone = async () => {
    const copied = await copyTextSafe(STORE_PROFILE.primaryPhoneRaw);
    if (copied) {
      flashStatus('phone-copied');
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: STORE_PROFILE.name,
          text: `${STORE_PROFILE.name} — ${STORE_PROFILE.address}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }
    const copied = await copyTextSafe(shareUrl);
    if (copied) {
      flashStatus('link-copied');
    }
  };

  return (
    <div className="pt-4 border-t border-slate-200/80">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={STORE_PROFILE.telHref}
          className="min-h-[44px] flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl text-[13px] font-medium text-slate-700 hover:text-[#0B3E9A] hover:bg-[#EDF2FB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3E9A]"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>پەیوەندی</span>
        </a>

        <button
          type="button"
          onClick={handleCopyPhone}
          className="min-h-[44px] flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl text-[13px] font-medium text-slate-700 hover:text-[#0B3E9A] hover:bg-[#EDF2FB] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3E9A]"
        >
          {status === 'phone-copied' ? (
            <>
              <Check className="w-4 h-4 shrink-0 text-[#128043]" aria-hidden="true" />
              <span className="text-[#128043]">کۆپی کرا</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>کۆپی ژمارە</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="min-h-[44px] flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl text-[13px] font-medium text-slate-700 hover:text-[#0B3E9A] hover:bg-[#EDF2FB] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3E9A]"
        >
          {status === 'link-copied' ? (
            <>
              <Check className="w-4 h-4 shrink-0 text-[#128043]" aria-hidden="true" />
              <span className="text-[#128043]">لینک کۆپی</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>هاوبەشکردن</span>
            </>
          )}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {status === 'phone-copied'
          ? 'ژمارەی تەلەفۆن کۆپی کرا'
          : status === 'link-copied'
          ? 'لینکی پەڕە کۆپی کرا'
          : ''}
      </span>
    </div>
  );
}
