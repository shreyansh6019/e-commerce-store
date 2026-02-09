import { useEffect, useRef } from "react";

export const useInfiniteScroll = (
  callback: () => void,
  enabled: boolean,
  rootRef?: React.RefObject<HTMLElement>
) => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          callback();
        }
      },
      {
        root: rootRef?.current || null,
        threshold: 0.1,
      }
    );

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => observer.disconnect();
  }, [callback, enabled, rootRef]);

  return targetRef;
};