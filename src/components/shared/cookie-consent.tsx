'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ClarityScript } from '@/components/shared/clarity-script';
import { GoogleAnalytics } from '@/components/shared/google-analytics';
import { cn } from '@/lib/utils';
import { resetConsent, setConsent, useConsent, usesTrackingCookies } from '@/lib/consent';

/** Ölçüm script'lerini yalnızca ziyaretçi onay verirse yükler; karar yoksa onay kutusunu gösterir. */
export function CookieConsent() {
  const consent = useConsent();

  if (!usesTrackingCookies) return null;

  if (consent === 'granted') {
    return (
      <>
        <GoogleAnalytics />
        <ClarityScript />
      </>
    );
  }

  if (consent !== null) return null;

  return (
    <section
      aria-label="Çerez tercihi"
      className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 rounded-2xl border border-border bg-background p-4 shadow-lg sm:right-auto sm:max-w-sm lg:bottom-6 lg:left-6"
    >
      <p className="text-sm text-foreground">
        Ziyaretinizi ve tıklamalarınızı ölçmek için Google Analytics çerezleri kullanmamıza ve bu verilerin
        Google’ın yurt dışındaki sunucularında işlenmesine izin veriyor musunuz?{' '}
        <Link href="/kvkk" className="text-gold underline underline-offset-2">
          Aydınlatma metni
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="lg" className="flex-1" onClick={() => setConsent('denied')}>
          Reddet
        </Button>
        <Button variant="outline" size="lg" className="flex-1" onClick={() => setConsent('granted')}>
          Kabul et
        </Button>
      </div>
    </section>
  );
}

/** Footer'daki bağlantı: ziyaretçi kararını sonradan değiştirebilsin. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  if (!usesTrackingCookies) return null;
  return (
    <button
      type="button"
      onClick={resetConsent}
      className={cn('cursor-pointer text-xs text-muted-foreground transition-colors hover:text-gold', className)}
    >
      Çerez tercihleri
    </button>
  );
}
