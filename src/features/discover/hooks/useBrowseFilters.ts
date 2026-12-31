import { useCallback, useState } from 'react';
import type { AudienceFilterId } from '~/features/discover/config/audienceFilters';
import { toggleValue } from '~/shared/lib/data/toggleValue';

export function useBrowseFilters() {
  const [searchQuery, setSearchQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilterId[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);

  const toggleAudience = useCallback(
    (id: AudienceFilterId) => setAudienceFilter((ids) => toggleValue(ids, id)),
    [],
  );
  const toggleCategory = useCallback(
    (code: string) => setCategoryFilter((codes) => toggleValue(codes, code)),
    [],
  );
  const clearCategories = useCallback(() => setCategoryFilter([]), []);
  const clearFilters = useCallback(() => {
    setAudienceFilter([]);
    setCategoryFilter([]);
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    audienceFilter,
    toggleAudience,
    categoryFilter,
    toggleCategory,
    clearCategories,
    clearFilters,
  };
}

export type BrowseFilters = ReturnType<typeof useBrowseFilters>;
