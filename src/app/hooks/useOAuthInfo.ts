import { useEffect, useRef, useState } from 'react';

export type PlatformName = 'google' | 'x' | 'telegram' | 'discord';

export type PlatformUserInfo = {
  id: string;
  username: string;
  originalData: Record<string, any>;
};

type OAuthState = {
  userData: PlatformUserInfo | null;
  isLoading: boolean;
  error: string | null;
};

export function useOAuthInfo(platformName: PlatformName) {
  const [oauthState, setOAuthState] = useState<OAuthState>({
    isLoading: false,
    error: null,
    userData: null,
  });

  const channelRef = useRef<BroadcastChannel | null>(null);
  const messageHandlerRef = useRef<((event: MessageEvent) => void) | null>(null);
  const popupWatcherRef = useRef<number | null>(null);

  const cleanupListeners = () => {
    if (channelRef.current) {
      channelRef.current.close();
      channelRef.current = null;
    }
    if (messageHandlerRef.current) {
      window.removeEventListener('message', messageHandlerRef.current);
      messageHandlerRef.current = null;
    }
    if (popupWatcherRef.current !== null) {
      window.clearInterval(popupWatcherRef.current);
      popupWatcherRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupListeners();
    };
  }, []);

  const connect = async () => {
    cleanupListeners();
    try {
      setOAuthState((prev) => ({ ...prev, isLoading: true, error: null }));

      let authorizeUrl: string;
      if (platformName === 'telegram') {
        authorizeUrl = 'https://tg-brother.vercel.app/?bot_name=TgBrother_bot&close=1';
      } else {
        const authorizeRes = await fetch(`/api/connect/${platformName}`);
        if (!authorizeRes.ok) {
          const errorText = await authorizeRes.text();
          throw new Error(errorText || `Failed to initialize OAuth (${authorizeRes.status})`);
        }
        const data = (await authorizeRes.json()) as { authorizeUrl: string };
        authorizeUrl = data.authorizeUrl;
      }

      const width = 600;
      const height = 660;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      const popup = window.open(
        authorizeUrl,
        `${platformName}Auth`,
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (!popup) {
        throw new Error('Popup was blocked by the browser. Please allow popups for this site and try again.');
      }

      let callbackReceived = false;

      popupWatcherRef.current = window.setInterval(() => {
        if (popup.closed) {
          if (popupWatcherRef.current !== null) {
            window.clearInterval(popupWatcherRef.current);
            popupWatcherRef.current = null;
          }
          if (!callbackReceived) {
            cleanupListeners();
            setOAuthState((prev) => ({ ...prev, isLoading: false }));
          }
        }
      }, 400);

      if (platformName === 'telegram') {
        const handlePostMessage = (event: MessageEvent) => {
          const eventData = event.data;
          if (event.origin === 'https://tg-brother.vercel.app' && eventData?.type === 'tg-brother:telegram_login') {
            callbackReceived = true;
            cleanupListeners();
            setOAuthState({
              isLoading: false,
              error: null,
              userData: {
                id: String(eventData.payload?.id ?? ''),
                username: String(eventData.payload?.username ?? ''),
                originalData: eventData.payload,
              },
            });
          }
        };
        messageHandlerRef.current = handlePostMessage;
        window.addEventListener('message', handlePostMessage);
      } else {
        const channel = new BroadcastChannel('id-reveal:oauth-callback');
        channelRef.current = channel;

        const handleMessageChannelMessage = async (event: MessageEvent) => {
          const { type, payload } = event.data || {};
          if (payload?.platform !== platformName) {
            return;
          }
          callbackReceived = true;
          try {
            if (type === 'auth_error') {
              throw new Error(payload?.error || 'Authorization was cancelled or denied.');
            }
            if (type === 'auth_success') {
              const response = await fetch(`/api/connect/${platformName}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: payload?.code }),
              });
              if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || `Request failed with status ${response.status}`);
              }
              const userData = (await response.json()) as PlatformUserInfo;
              setOAuthState({
                isLoading: false,
                error: null,
                userData,
              });
            }
          } catch (error) {
            setOAuthState((prev) => ({
              ...prev,
              isLoading: false,
              error: error instanceof Error ? error.message : 'Connect failed',
            }));
          } finally {
            cleanupListeners();
          }
        };

        channel.addEventListener('message', handleMessageChannelMessage);
      }
    } catch (error) {
      cleanupListeners();
      setOAuthState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Connect failed',
      }));
    }
  };

  const disconnect = () => {
    cleanupListeners();
    setOAuthState({
      isLoading: false,
      error: null,
      userData: null,
    });
  };

  return {
    ...oauthState,
    connect,
    disconnect,
  };
}
