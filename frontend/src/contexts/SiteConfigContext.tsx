import React, { createContext, useContext, ReactNode } from 'react';
import { useSiteConfig } from '@/hooks/useApi';

// Types based on backend API response
interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  url: string;
}

interface ContactInfo {
  email: string;
  phone: {
    display: string;
    primary: string;
    secondary: string;
  };
  whatsapp: {
    number: string;
    message: string;
  };
  addresses: {
    nigeria: string;
    japan: string;
  };
}

interface IntakeInfo {
  id: number;
  next_intake: string;
  application_deadline: string;
  preparation_start: string;
  is_active: boolean;
}

interface RequiredDocument {
  name: string;
  description: string;
  is_required: boolean;
}

interface TrustBadge {
  icon: string;
  value: string;
  suffix: string;
  label: string;
  is_verified: boolean;
}

interface SiteConfigData {
  site: SiteInfo;
  contact: ContactInfo;
  intake: IntakeInfo | null;
  required_documents: RequiredDocument[];
  trust_badges: TrustBadge[];
}

interface SiteConfigContextType {
  config: SiteConfigData | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

const SiteConfigContext = createContext<SiteConfigContextType | undefined>(undefined);

export const useSiteConfigContext = () => {
  const context = useContext(SiteConfigContext);
  if (context === undefined) {
    throw new Error('useSiteConfigContext must be used within a SiteConfigProvider');
  }
  return context;
};

interface SiteConfigProviderProps {
  children: ReactNode;
}

export const SiteConfigProvider: React.FC<SiteConfigProviderProps> = ({ children }) => {
  const { data, isLoading, isError, error } = useSiteConfig();

  const value: SiteConfigContextType = {
    config: data || null,
    isLoading,
    isError,
    error: error || null,
  };

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
};

// Helper hook for getting config with fallback to static values
export const useDynamicConfig = () => {
  const { config, isLoading } = useSiteConfigContext();
  
  return {
    config,
    isLoading,
    // Helper to get config value with fallback
    getConfig: <K extends keyof SiteConfigData>(key: K, fallback: SiteConfigData[K]): SiteConfigData[K] => {
      return config?.[key] ?? fallback;
    },
  };
};
