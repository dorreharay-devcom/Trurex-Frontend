import { useCallback, useState } from 'react';
import {
  buildSelectedSearchPlaceFromAddYourOwn,
  type AddYourOwnRecSource,
} from '~/features/rex-create/lib/addYourOwn';
import { buildSelectedSearchPlaceFromEditRow, persistPlace } from '~/features/rex-create/lib/place';
import {
  SEARCH_MODE,
  type CreateRecSearchPlace,
  type Geotag,
  type ManualPlaceDraft,
  type OnlinePlaceDraft,
  type SearchEntryMode,
} from '~/features/rex-create/types/create';
import type { RexForEditRow } from '~/features/rex-create/types/rexForEdit';

type PlaceSearchFields = {
  searchMode: SearchEntryMode;
  searchQuery: string;
  selectedSearchPlace: CreateRecSearchPlace | null;
  manual: ManualPlaceDraft;
  online: OnlinePlaceDraft;
};

const EMPTY_MANUAL: ManualPlaceDraft = { name: '', address: '', geotag: null };
const EMPTY_ONLINE: OnlinePlaceDraft = { name: '', websiteUrl: '', locationText: '', geotag: null };
const EMPTY_PLACE_SEARCH: PlaceSearchFields = {
  searchMode: SEARCH_MODE.select,
  searchQuery: '',
  selectedSearchPlace: null,
  manual: EMPTY_MANUAL,
  online: EMPTY_ONLINE,
};

function placeSearchFrom(source: AddYourOwnRecSource | null): PlaceSearchFields {
  if (!source) return EMPTY_PLACE_SEARCH;
  if (source.isOnlinePlace) {
    return {
      ...EMPTY_PLACE_SEARCH,
      searchMode: SEARCH_MODE.online,
      online: { ...EMPTY_ONLINE, name: source.placeName, websiteUrl: source.placeWebsiteUrl ?? '' },
    };
  }
  return {
    ...EMPTY_PLACE_SEARCH,
    searchQuery: source.placeName,
    selectedSearchPlace: buildSelectedSearchPlaceFromAddYourOwn(source),
  };
}

export function usePlaceSearch(prefill: AddYourOwnRecSource | null) {
  const [initial] = useState(() => placeSearchFrom(prefill));
  const [searchMode, setSearchMode] = useState(initial.searchMode);
  const [searchQuery, setSearchQuery] = useState(initial.searchQuery);
  const [selectedSearchPlace, setSelectedSearchPlace] = useState(initial.selectedSearchPlace);
  const [linkedPlaceId, setLinkedPlaceId] = useState<string | null>(null);
  const [manual, setManual] = useState(initial.manual);
  const [online, setOnline] = useState(initial.online);

  const selectSearchPlace = useCallback((place: CreateRecSearchPlace) => {
    setSelectedSearchPlace(place);
    setLinkedPlaceId(null);
  }, []);

  const setManualName = useCallback((name: string) => {
    setManual((m) => ({ ...m, name }));
  }, []);

  const setManualAddress = useCallback((address: string) => {
    setManual((m) => ({ ...m, address, geotag: null }));
  }, []);

  const setManualGeotag = useCallback((geotag: Geotag | null) => {
    setManual((m) => ({ ...m, geotag }));
  }, []);

  const selectManualAddress = useCallback((place: CreateRecSearchPlace) => {
    const geotag =
      place.latitude != null && place.longitude != null
        ? { lat: place.latitude, lng: place.longitude }
        : null;
    setManual((m) => ({ ...m, address: place.fullText ?? place.subtitle ?? place.title, geotag }));
  }, []);

  const setOnlineName = useCallback((name: string) => {
    setOnline((o) => ({ ...o, name }));
  }, []);

  const setOnlineWebsiteUrl = useCallback((websiteUrl: string) => {
    setOnline((o) => ({ ...o, websiteUrl }));
  }, []);

  const setOnlineLocationText = useCallback((locationText: string) => {
    setOnline((o) => ({ ...o, locationText, geotag: null }));
  }, []);

  const applyOnlineGeotag = useCallback((result: Geotag & { addressLabel: string }) => {
    setOnline((o) => ({
      ...o,
      locationText: result.addressLabel,
      geotag: { lat: result.lat, lng: result.lng },
    }));
  }, []);

  const clearLinkedPlace = useCallback(() => {
    setLinkedPlaceId(null);
  }, []);

  const openManual = useCallback(() => {
    setSearchMode(SEARCH_MODE.manual);
    setSelectedSearchPlace(null);
    setLinkedPlaceId(null);
  }, []);

  const setOnlinePlaceSelected = useCallback((selected: boolean) => {
    setSearchMode(selected ? SEARCH_MODE.online : SEARCH_MODE.select);
    setSearchQuery('');
    setSelectedSearchPlace(null);
    setLinkedPlaceId(null);
    setManual(EMPTY_MANUAL);
    if (!selected) setOnline(EMPTY_ONLINE);
  }, []);

  const backToSearchSelect = useCallback(() => {
    setSearchMode(SEARCH_MODE.select);
    setManual(EMPTY_MANUAL);
    setOnline(EMPTY_ONLINE);
  }, []);

  const persistPlaceForCategory = useCallback(
    async (categoryCode: string) => {
      if (linkedPlaceId || searchMode === SEARCH_MODE.online) return;
      const id = await persistPlace(searchMode, { categoryCode, manual, selectedSearchPlace });
      setLinkedPlaceId(id);
    },
    [linkedPlaceId, searchMode, manual, selectedSearchPlace],
  );

  const prefillFromEditRow = useCallback((row: RexForEditRow) => {
    if (row.is_online_place) {
      setSearchMode(SEARCH_MODE.online);
      setOnline({
        name: row.place_name ?? '',
        websiteUrl: row.place_website_url ?? '',
        locationText: row.location_text ?? '',
        geotag: null,
      });
      return;
    }
    setSearchMode(SEARCH_MODE.select);
    setSearchQuery(row.place_name ?? '');
    setSelectedSearchPlace(buildSelectedSearchPlaceFromEditRow(row));
    setLinkedPlaceId(row.place_id);
  }, []);

  const hydrateFromDraft = useCallback((draft: PlaceSearchFields) => {
    setSearchMode(draft.searchMode);
    setSearchQuery(draft.searchQuery);
    setSelectedSearchPlace(draft.selectedSearchPlace);
    setLinkedPlaceId(null);
    setManual(draft.manual);
    setOnline(draft.online);
  }, []);

  const reset = useCallback(() => hydrateFromDraft(EMPTY_PLACE_SEARCH), [hydrateFromDraft]);

  return {
    searchMode,
    searchQuery,
    setSearchQuery,
    selectedSearchPlace,
    selectSearchPlace,
    linkedPlaceId,
    clearLinkedPlace,
    manualName: manual.name,
    setManualName,
    manualAddress: manual.address,
    setManualAddress,
    manualGeotag: manual.geotag,
    setManualGeotag,
    onlineName: online.name,
    setOnlineName,
    onlineWebsiteUrl: online.websiteUrl,
    setOnlineWebsiteUrl,
    onlineLocationText: online.locationText,
    setOnlineLocationText,
    onlineGeotag: online.geotag,
    applyOnlineGeotag,
    selectManualAddress,
    openManual,
    setOnlinePlaceSelected,
    backToSearchSelect,
    persistPlaceForCategory,
    prefillFromEditRow,
    hydrateFromDraft,
    reset,
  };
}
