import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { extractFirstName } from '../utils/comparison';

const STORAGE_KEY = 'mbani_visitor_name';

function readStoredName(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function writeStoredName(name: string) {
  try {
    if (name.trim()) {
      window.localStorage.setItem(STORAGE_KEY, name);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage restrictions in private browsing modes
  }
}

interface LearnerContextValue {
  visitorName: string;
  firstName: string;
  hasName: boolean;
  setVisitorName: (next: string) => void;
  clearVisitorName: () => void;
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  const [visitorName, setVisitorNameState] = useState<string>(() => readStoredName());

  const setVisitorName = useCallback((next: string) => {
    const capped = next.slice(0, 40);
    setVisitorNameState(capped);
    writeStoredName(capped);
  }, []);

  const clearVisitorName = useCallback(() => {
    setVisitorNameState('');
    writeStoredName('');
  }, []);

  const value = useMemo<LearnerContextValue>(() => {
    const firstName = extractFirstName(visitorName);
    return {
      visitorName,
      firstName,
      hasName: firstName.length > 0,
      setVisitorName,
      clearVisitorName,
    };
  }, [visitorName, setVisitorName, clearVisitorName]);

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner(): LearnerContextValue {
  const ctx = useContext(LearnerContext);
  if (!ctx) {
    throw new Error('useLearner must be used inside LearnerProvider');
  }
  return ctx;
}
