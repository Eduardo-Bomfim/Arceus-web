import { useState, useEffect } from 'react';

export interface ViewportState {
  width: number;
  height: number;
  /** Celulares / janelas estreitas (< 768px) */
  isMobile: boolean;
  /** Tablets / telas médias (768px a 1023px) */
  isTablet: boolean;
  /** Desktops e notebooks (>= 1024px) */
  isDesktop: boolean;
  /** Paisagem com pouca altura ou teclado virtual ativo (altura < 520px) */
  isShortHeight: boolean;
  /** Modo de painel único focado (celular ou paisagem baixa) */
  isCompactWorkspace: boolean;
  /** Dispositivo com apontador impreciso (dedo/touch) */
  isCoarsePointer: boolean;
}

function readViewport(): ViewportState {
  if (typeof window === 'undefined') {
    return {
      width: 1280,
      height: 800,
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isShortHeight: false,
      isCompactWorkspace: false,
      isCoarsePointer: false,
    };
  }

  const width = window.visualViewport?.width ?? window.innerWidth;
  const height = window.visualViewport?.height ?? window.innerHeight;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;
  const isShortHeight = height < 520;
  const isCompactWorkspace = isMobile || isShortHeight;
  const isCoarsePointer =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)').matches
      : false;

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    isShortHeight,
    isCompactWorkspace,
    isCoarsePointer,
  };
}

/** Hook reativo que acompanha largura, altura visual (inclusive teclado mobile) e tipo de apontador */
export function useViewport(): ViewportState {
  const [viewport, setViewport] = useState<ViewportState>(() => readViewport());

  useEffect(() => {
    const update = () => {
      const next = readViewport();
      setViewport((prev) =>
        prev.width === next.width &&
        prev.height === next.height &&
        prev.isCoarsePointer === next.isCoarsePointer
          ? prev
          : next
      );
    };

    window.addEventListener('resize', update);
    window.visualViewport?.addEventListener('resize', update);

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)')
        : null;
    mediaQuery?.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      window.visualViewport?.removeEventListener('resize', update);
      mediaQuery?.removeEventListener('change', update);
    };
  }, []);

  return viewport;
}
