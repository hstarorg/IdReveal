import { useState } from 'react';
import { useLocation, useParams } from 'react-router';
import { AlertCircleIcon, CheckCircle2Icon, Loader2Icon } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/app/components/ui/card';
import { useMounted } from '@/app/hooks/useMounted';

type CallbackStatus = 'processing' | 'success' | 'error';

export function OAuthCallback() {
  const params = useParams();
  const loc = useLocation();
  const [status, setStatus] = useState<CallbackStatus>('processing');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useMounted(() => {
    const query = new URLSearchParams(loc.search);
    const code = query.get('code');
    const error = query.get('error_description') || query.get('error');
    const channel = new BroadcastChannel('id-reveal:oauth-callback');

    if (code) {
      channel.postMessage({ type: 'auth_success', payload: { code, platform: params.id } });
      channel.close();
      setStatus('success');
      window.close();
      return;
    }

    const message = error || 'Missing authorization code from provider.';
    channel.postMessage({ type: 'auth_error', payload: { error: message, platform: params.id } });
    channel.close();
    setErrorMessage(message);
    setStatus('error');
  });

  const platformLabel = params.id ? params.id.toUpperCase() : 'OAuth';

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm text-center">
        <CardHeader className="items-center justify-items-center gap-2 pt-2">
          {status === 'processing' && <Loader2Icon className="size-8 animate-spin text-muted-foreground" />}
          {status === 'success' && <CheckCircle2Icon className="size-8 text-emerald-600 dark:text-emerald-400" />}
          {status === 'error' && <AlertCircleIcon className="size-8 text-destructive" />}
          <CardTitle>{platformLabel} Authorization</CardTitle>
          <CardDescription>
            {status === 'processing' && 'Completing sign-in and notifying ID Reveal...'}
            {status === 'success' && 'Authorization complete. You can close this window.'}
            {status === 'error' && 'Authorization could not be completed.'}
          </CardDescription>
        </CardHeader>

        {errorMessage && (
          <CardContent>
            <p className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {errorMessage}
            </p>
          </CardContent>
        )}

        <CardFooter className="justify-center">
          <Button type="button" variant="outline" className="w-full" onClick={() => window.close()}>
            Close Window
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
