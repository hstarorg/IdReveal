import { useEffect, useEffectEvent, useRef } from 'react';

export function useMounted(callback: () => void) {
  const calledRef = useRef(false);
  const onMount = useEffectEvent(callback);

  useEffect(() => {
    if (!calledRef.current) {
      calledRef.current = true;
      onMount();
    }
  }, []);
}
