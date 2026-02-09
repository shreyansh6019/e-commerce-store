import { useEffect, useState } from "react";

export const useBreakpoint = () => {
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 576px)");
    const handler = (e: MediaQueryListEvent) => {
      setWidth(e.matches ? 576 : window.innerWidth);
    };
    handler(mediaQuery as unknown as MediaQueryListEvent);
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return width;
};
