import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Loading from "../components/Loading";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => {
    // Skip loading on mobile
    if (window.innerWidth <= 1024) return false;
    return true;
  });
  const [loading, setLoadingState] = useState(0);

  const setLoading = useCallback((percent: number) => {
    setLoadingState((current) => Math.max(current, percent));
  }, []);

  const value = useMemo(
    () => ({
      isLoading,
      setIsLoading,
      setLoading,
    }),
    [isLoading, setLoading]
  );

  useEffect(() => {
    if (window.innerWidth > 1024) return;
    let cancelled = false;
    let timer: number | undefined;
    import("../components/utils/initialFX").then((module) => {
      if (!cancelled && module.initialFX) {
        timer = window.setTimeout(() => {
          if (!cancelled) module.initialFX();
        }, 100);
      }
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // The 3D scene is optional. If WebGL, a model, or a chunk fails to load,
  // finish the loader anyway rather than leaving the site inaccessible.
  useEffect(() => {
    if (!isLoading) return;
    const timeout = window.setTimeout(() => setLoadingState(100), 8000);
    return () => window.clearTimeout(timeout);
  }, [isLoading]);

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
