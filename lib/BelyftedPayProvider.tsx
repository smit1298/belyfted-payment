"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback
} from "react";
import {
  BelyftedPayConfig,
  BelyftedPayContextValue,
  AuthParams
} from "@/lib/types";

const BelyftedPayContext = createContext<BelyftedPayContextValue | undefined>(
  undefined
);

export const useBelyftedPayContext = () => {
  const context = useContext(BelyftedPayContext);
  if (!context) {
    throw new Error(
      "useBelyftedPayContext must be used within BelyftedPayProvider"
    );
  }
  return context;
};

interface BelyftedPayProviderProps {
  config: BelyftedPayConfig;
  children: ReactNode;
}

export const BelyftedPayProvider: React.FC<BelyftedPayProviderProps> = ({
  config,
  children
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const authenticate = useCallback(
    async (params: AuthParams): Promise<void> => {
      try {
        // Call backend to exchange client credentials for token (server-side)
        const endpoint = config.tokenEndpoint || "/api/belyfted/auth";
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            grant_type: params.grantType,
            scope: params.scope,
            environment: config.environment
          })
        });

        if (!response.ok) {
          const text = await response.text();
          throw new Error(
            `Authentication failed: ${text || response.statusText}`
          );
        }

        const data = await response.json();
        setAccessToken(data.access_token);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Authentication error:", error);
        setIsAuthenticated(false);
        setAccessToken(null);
        throw error;
      }
    },
    [config]
  );

  const value: BelyftedPayContextValue = {
    config,
    isAuthenticated,
    accessToken,
    authenticate
  };

  return (
    <BelyftedPayContext.Provider value={value}>
      {children}
    </BelyftedPayContext.Provider>
  );
};
