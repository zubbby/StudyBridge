import React, { createContext, useContext, ReactNode } from 'react';
import { SITE_CONFIG } from '@/lib/constants';

// Types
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
  next_intake: string;
  application_deadline: string;
}

interface SiteConfigData {
  site: SiteInfo;
  contact: ContactInfo;
  intake: IntakeInfo;
}

interface SiteConfigContextType {
  config: SiteConfigData;
}

// Static config data
const STATIC_CONFIG: SiteConfigData = {
  site: {
    name: SITE_CONFIG.name,
    tagline: 'Study Abroad Consultancy',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
  },
  contact: {
    email: SITE_CONFIG.email.primary,
    phone: {
      display: SITE_CONFIG.phone.display,
      primary: SITE_CONFIG.phone.primary,
      secondary: SITE_CONFIG.phone.secondary,
    },
    whatsapp: {
      number: SITE_CONFIG.whatsapp.number,
      message: SITE_CONFIG.whatsapp.message,
    },
    addresses: {
      nigeria: SITE_CONFIG.address.nigeria,
      japan: SITE_CONFIG.address.japan,
    },
  },
  intake: {
    next_intake: 'January 2026',
    application_deadline: 'September 30, 2025',
  },
};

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
  const value: SiteConfigContextType = {
    config: STATIC_CONFIG,
  };

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
};

// Helper hook for getting config
export const useDynamicConfig = () => {
  const { config } = useSiteConfigContext();

  return {
    config,
    isLoading: false,
    getConfig: <K extends keyof SiteConfigData>(key: K): SiteConfigData[K] => {
      return config[key];
    },
  };
};
