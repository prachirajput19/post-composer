import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "post_composer_drafts";

/**
 * Encapsulates all draft persistence logic (load, save, update, delete)
 * against localStorage, keeping components free of storage details.
 */
export function useDrafts() {
  const [drafts, setDrafts] = useState([]);

  // Load drafts once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDrafts(JSON.parse(raw));
    } catch (err) {
      console.error("Failed to load drafts from localStorage", err);
    }
  }, []);

  // Persist to localStorage whenever drafts change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
  }, [drafts]);

  const addDraft = useCallback((draft) => {
    setDrafts((prev) => [draft, ...prev]);
  }, []);

  const updateDraft = useCallback((id, updates) => {
    setDrafts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
  }, []);

  const deleteDraft = useCallback((id) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id));
  }, []);

  return { drafts, addDraft, updateDraft, deleteDraft };
}
