import { useState } from 'react';

export const useDashboardState = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [filters, setFilters] = useState({});
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return {
    currentPage,
    setCurrentPage,
    filters,
    setFilters,
    theme,
    setTheme,
  };
};
