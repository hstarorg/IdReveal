import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  AlertCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  CodeIcon,
  CopyIcon,
  Loader2Icon,
  LogOutIcon,
  RefreshCwIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { Alert, AlertDescription, AlertTitle } from '@/app/components/ui/alert';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/app/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/app/components/ui/collapsible';
import { Separator } from '@/app/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/app/components/ui/tooltip';
import { type PlatformConfig } from '@/app/constants';
import { useOAuthInfo } from '@/app/hooks/useOAuthInfo';

export type PlatformInfoCardProps = {
  platform: PlatformConfig;
};

type CopyableFieldRowProps = {
  label: string;
  value: string;
  copiedKey: string | null;
  fieldKey: string;
  onCopy: (text: string, label: string, key: string) => void;
};

function CopyableFieldRow({ label, value, copiedKey, fieldKey, onCopy }: CopyableFieldRowProps) {
  const isCopied = copiedKey === fieldKey;

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/40 px-3 py-2">
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 truncate font-mono text-sm font-medium tabular-nums text-foreground" title={value}>
          {value || '—'}
        </div>
      </div>
      {value && (
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Copy ${label}`}
                onClick={() => onCopy(value, label, fieldKey)}
                className="shrink-0 text-muted-foreground hover:text-foreground"
              />
            }
          >
            {isCopied ? (
              <CheckIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
          </TooltipTrigger>
          <TooltipContent side="top">{isCopied ? 'Copied' : `Copy ${label}`}</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}

export function PlatformInfoCard({ platform }: PlatformInfoCardProps) {
  const { error, userData, isLoading, connect, disconnect } = useOAuthInfo(platform.name);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [payloadOpen, setPayloadOpen] = useState(false);

  const isConnected = Boolean(userData);

  const handleCopy = async (text: string, label: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`Copied ${label} to clipboard`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1500);
    } catch {
      toast.error('Failed to copy to clipboard');
    }
  };

  const formattedJson = userData ? JSON.stringify(userData.originalData, null, 2) : '';

  return (
    <Card className="transition-all duration-200 hover:shadow-md hover:ring-foreground/15">
      <CardHeader className="gap-2">
        <div className="flex items-start gap-3">
          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${platform.iconContainerClass}`}
          >
            <FontAwesomeIcon icon={platform.icon} className="size-4.5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight">
              {platform.label}
            </CardTitle>
            <CardDescription className="text-xs">{platform.protocol}</CardDescription>
          </div>
        </div>

        <CardAction>
          {isConnected ? (
            <Badge
              variant="secondary"
              className="gap-1.5 border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            >
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Connected
            </Badge>
          ) : isLoading ? (
            <Badge variant="secondary" className="gap-1.5">
              <Loader2Icon className="size-3 animate-spin" />
              Authorizing
            </Badge>
          ) : (
            <Badge variant="outline" className="text-muted-foreground">
              Ready
            </Badge>
          )}
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3.5">
        <p className="text-sm leading-relaxed text-muted-foreground">{platform.desc}</p>

        {!isConnected && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Scopes:</span>
            {platform.scopes.map((scope) => (
              <Badge key={scope} variant="secondary" className="font-mono text-[11px] font-normal">
                {scope}
              </Badge>
            ))}
          </div>
        )}

        {userData && (
          <div className="space-y-2.5">
            <CopyableFieldRow
              label={platform.idLabel}
              value={String(userData.id ?? '')}
              copiedKey={copiedKey}
              fieldKey="id"
              onCopy={handleCopy}
            />
            <CopyableFieldRow
              label={platform.usernameLabel}
              value={String(userData.username ?? '')}
              copiedKey={copiedKey}
              fieldKey="username"
              onCopy={handleCopy}
            />

            <Collapsible open={payloadOpen} onOpenChange={setPayloadOpen}>
              <div className="rounded-lg border border-border/70 bg-muted/30">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <CollapsibleTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <CodeIcon className="size-3.5" />
                    Raw JSON Payload
                    <ChevronDownIcon
                      className={`size-3.5 transition-transform duration-200 ${payloadOpen ? 'rotate-180' : ''}`}
                    />
                  </CollapsibleTrigger>

                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(formattedJson, `${platform.label} JSON`, 'json')}
                    className="gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    {copiedKey === 'json' ? (
                      <>
                        <CheckIcon className="size-3 text-emerald-600 dark:text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="size-3" />
                        Copy JSON
                      </>
                    )}
                  </Button>
                </div>

                <CollapsibleContent>
                  <Separator />
                  <pre className="max-h-60 overflow-auto p-3 font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre-wrap break-all">
                    {formattedJson}
                  </pre>
                </CollapsibleContent>
              </div>
            </Collapsible>
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircleIcon className="size-4" />
            <AlertTitle>Connection failed</AlertTitle>
            <AlertDescription className="break-words">{error}</AlertDescription>
          </Alert>
        )}
      </CardContent>

      <CardFooter className="gap-2">
        {isConnected ? (
          <>
            <Button type="button" variant="outline" size="lg" className="flex-1" disabled={isLoading} onClick={connect}>
              {isLoading ? <Loader2Icon className="size-4 animate-spin" /> : <RefreshCwIcon className="size-4" />}
              Refresh
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={disconnect}
              className="text-muted-foreground hover:text-destructive"
            >
              <LogOutIcon className="size-4" />
              Clear
            </Button>
          </>
        ) : (
          <Button type="button" variant="default" size="lg" className="w-full" disabled={isLoading} onClick={connect}>
            {isLoading ? (
              <>
                <Loader2Icon className="size-4 animate-spin" />
                Waiting for {platform.label}...
              </>
            ) : (
              <>
                <FontAwesomeIcon icon={platform.icon} className="size-4" />
                Connect {platform.label}
              </>
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
