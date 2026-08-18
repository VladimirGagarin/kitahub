"use client";

import { useState, useCallback, useMemo } from "react";

export function useSearch(items = [], keys = []) {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    if (!query.trim()) return items;

    const lower = query.toLowerCase();
    return items.filter((item) =>
      keys.some((key) => {
        const value = item[key];
        if (Array.isArray(value)) {
          return value.some((v) => String(v).toLowerCase().includes(lower));
        }
        return String(value).toLowerCase().includes(lower);
      })
    );
  }, [query, items, keys]);

  const handleSearch = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery("");
  }, []);

  return {
    query,
    filteredItems,
    handleSearch,
    clearSearch,
    setQuery,
  };
}
