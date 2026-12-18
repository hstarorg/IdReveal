import { Tooltip, TooltipContent, TooltipTrigger } from '@/app/components/ui/tooltip';
import { PropsWithChildren, ReactNode } from 'react';

export type NavbarIconItemProps = {
  tooltip?: ReactNode;
  href?: string;
  ariaLabel?: string;
};

const triggerClassName =
  'h-11 w-11 flex items-center justify-center cursor-pointer rounded-full hover:bg-gray-100 transition-colors';

export function NavbarIconItem({ tooltip, href, ariaLabel, children }: PropsWithChildren<NavbarIconItemProps>) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className={triggerClassName}>
            {children}
          </a>
        ) : (
          <button type="button" aria-label={ariaLabel} className={triggerClassName}>
            {children}
          </button>
        )}
      </TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
