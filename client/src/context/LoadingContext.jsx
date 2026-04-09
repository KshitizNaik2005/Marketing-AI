import { createContext, useEffect, useMemo, useState } from "react";

export const LoadingContext = createContext({
  loading: false,
  startLoading: () => {},
  stopLoading: () => {},
});

let startLoadingFn = () => {};
let stopLoadingFn = () => {};

export const registerLoadingHandlers = ({ startLoading, stopLoading }) => {
  startLoadingFn = typeof startLoading === "function" ? startLoading : () => {};
  stopLoadingFn = typeof stopLoading === "function" ? stopLoading : () => {};
};

export const startLoading = () => {
  try {
    startLoadingFn();
  } catch (error) {
    console.error("Failed to start loading:", error);
    stopLoadingFn();
  }
};

export const stopLoading = () => {
  try {
    stopLoadingFn();
  } catch (error) {
    console.error("Failed to stop loading:", error);
  }
};

export function LoadingProvider({ children }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    registerLoadingHandlers({
      startLoading: () => setLoading(true),
      stopLoading: () => setLoading(false),
    });

    return () => {
      registerLoadingHandlers({
        startLoading: () => {},
        stopLoading: () => {},
      });
    };
  }, []);

  const value = useMemo(
    () => ({ loading, startLoading, stopLoading }),
    [loading]
  );

  return (
    <LoadingContext.Provider value={value}>
      {children}
    </LoadingContext.Provider>
  );
}
