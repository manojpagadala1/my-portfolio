import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

const STORAGE_KEY = 'pagadala_manoj_portfolio_links_v1';

const PortfolioLinksContext = createContext(null);

function normalizeExternalUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function PortfolioLinksProvider({ children }) {
  const [overrides, setOverrides] = useState(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [setupModal, setSetupModal] = useState({
    open: false,
    focusField: '',
    label: '',
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [overrides]);

  const config = useMemo(() => {
    const mergedProjects = { ...PORTFOLIO_CONFIG.projectLinks };
    if (overrides.projectLinks) {
      Object.keys(overrides.projectLinks).forEach((id) => {
        mergedProjects[id] = {
          ...(mergedProjects[id] || {}),
          ...overrides.projectLinks[id],
        };
      });
    }

    const githubUsername =
      overrides.githubUsername?.trim() || PORTFOLIO_CONFIG.githubUsername?.trim() || '';
    const githubProfileUrl =
      normalizeExternalUrl(overrides.githubProfileUrl) ||
      normalizeExternalUrl(PORTFOLIO_CONFIG.githubProfileUrl) ||
      (githubUsername ? `https://github.com/${githubUsername}` : '');

    return {
      ...PORTFOLIO_CONFIG,
      githubUsername,
      githubProfileUrl,
      linkedinProfileUrl:
        normalizeExternalUrl(overrides.linkedinProfileUrl) ||
        normalizeExternalUrl(PORTFOLIO_CONFIG.linkedinProfileUrl),
      googleDriveResumeUrl:
        normalizeExternalUrl(overrides.googleDriveResumeUrl) ||
        normalizeExternalUrl(PORTFOLIO_CONFIG.googleDriveResumeUrl),
      projectLinks: mergedProjects,
    };
  }, [overrides]);

  const updateLinks = (nextPartial) => {
    setOverrides((prev) => ({
      ...prev,
      ...nextPartial,
      projectLinks: {
        ...(prev.projectLinks || {}),
        ...(nextPartial.projectLinks || {}),
      },
    }));
  };

  const openSetupModal = (focusField = '', label = '') => {
    setSetupModal({ open: true, focusField, label });
  };

  const closeSetupModal = () => {
    setSetupModal({ open: false, focusField: '', label: '' });
  };

  return (
    <PortfolioLinksContext.Provider
      value={{
        config,
        updateLinks,
        setupModal,
        openSetupModal,
        closeSetupModal,
      }}
    >
      {children}
    </PortfolioLinksContext.Provider>
  );
}

export function usePortfolioLinks() {
  const ctx = useContext(PortfolioLinksContext);
  if (!ctx) {
    throw new Error('usePortfolioLinks must be used inside PortfolioLinksProvider');
  }
  return ctx;
}
