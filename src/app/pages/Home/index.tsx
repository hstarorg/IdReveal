import { BracesIcon, KeyRoundIcon, ShieldCheckIcon } from 'lucide-react';
import { Platforms } from '@/app/constants';
import { Badge } from '@/app/components/ui/badge';
import { PlatformInfoCard } from './components/PlatformInfoCard';

const TRUST_HIGHLIGHTS = [
  { icon: ShieldCheckIcon, label: 'Zero Data Stored' },
  { icon: KeyRoundIcon, label: 'Read-Only Scopes' },
  { icon: BracesIcon, label: 'Raw JSON Payload' },
] as const;

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-dot-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_35%,transparent_100%)] opacity-60 dark:opacity-40"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <section className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="mb-4 gap-1.5 px-3 py-1 text-xs font-medium bg-background/80 backdrop-blur-xs"
          >
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Ephemeral OAuth Identity Resolver
          </Badge>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Reveal Your Social Platform ID
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Connect any supported account via official OAuth to instantly inspect and copy your unique user ID,
            username, and raw profile payload.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            {TRUST_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <Icon className="size-3.5 text-foreground/70" />
                {label}
              </span>
            ))}
          </div>
        </section>

        <section aria-label="Supported OAuth platforms" className="mt-10 grid gap-5 md:grid-cols-2">
          {Platforms.map((platform) => (
            <PlatformInfoCard key={platform.name} platform={platform} />
          ))}
        </section>
      </div>
    </div>
  );
}
