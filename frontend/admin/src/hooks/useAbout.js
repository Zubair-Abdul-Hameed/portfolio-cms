// portfolio-cms\frontend\admin\src\hooks\useAbout.js

import { useState, useEffect } from "react";
import { getAbout, updateAbout } from "../services/aboutService.js";

export const useAbout = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    const loadAbout = async () => {
      try {
        const response = await getAbout();
        if (!ignore) setAbout(response);
      } catch (err) {
        if (!ignore) setError(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    loadAbout();

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const save = async (data) => {
    try {
      setSaving(true);
      const saved = await updateAbout(data);
      setAbout(saved);
    } finally {
      setSaving(false);
    }
  };

  const reload = () => {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  };

  return {
    about,
    loading,
    saving,
    error,
    save,
    reload,
  };
};
