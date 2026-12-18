import { Outlet } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { BugIcon, ShieldCheckIcon } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { NavbarIconItem } from './components/NavbarIconItem';
import { ThemeToggle } from './components/ThemeToggle';

export function MainLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
          >
            <img src="/logo.svg" alt="ID Reveal logo" width={32} height={32} className="size-8 rounded-lg" />
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-foreground">ID Reveal</span>
              <Badge variant="secondary" className="hidden sm:inline-flex font-mono text-[11px]">
                OAuth Inspector
              </Badge>
            </div>
          </a>

          <nav aria-label="Utility navigation" className="flex items-center gap-1">
            <NavbarIconItem
              tooltip="Report an issue"
              href="https://github.com/hstarorg/IdReveal/issues"
              ariaLabel="Report an issue on GitHub"
            >
              <BugIcon className="size-4" />
            </NavbarIconItem>
            <NavbarIconItem
              tooltip="View source on GitHub"
              href="https://github.com/hstarorg/IdReveal"
              ariaLabel="View source code on GitHub"
            >
              <FontAwesomeIcon icon={faGithub} className="size-4" />
            </NavbarIconItem>
            <Separator orientation="vertical" className="mx-1 h-4" />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/60 bg-muted/20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-1.5">
            <ShieldCheckIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Zero storage — OAuth tokens are ephemeral and never saved to any database.</span>
          </div>
          <a
            href="https://github.com/hstarorg/IdReveal"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Open Source · hstarorg/IdReveal
          </a>
        </div>
      </footer>
    </div>
  );
}
