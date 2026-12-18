import { Tooltip, TooltipContent, TooltipTrigger } from '@/app/components/ui/tooltip';
import { PropsWithChildren, ReactNode } from 'react';

export type NavbarIconItemProps = {
  tooltip?: ReactNode;
  href?: string;
  ariaLabel?: string;
};

const triggerClassName =
  'inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50';

export function NavbarIconItem({ tooltip, href, ariaLabel, children }: PropsWithChildren<NavbarIconItemProps>) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className={triggerClassName}
            />
          ) : (
            <button type="button" aria-label={ariaLabel} className={triggerClassName} />
          )
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={8}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}
