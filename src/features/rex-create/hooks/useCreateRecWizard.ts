import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import { canProceedForStep, suggestedCategoryFromSearch } from '~/features/rex-create/lib/steps';
import { useCategorySelection } from '~/features/rex-create/hooks/wizard/useCategorySelection';
import { usePlaceSearch } from '~/features/rex-create/hooks/wizard/usePlaceSearch';
import { useProductBrand } from '~/features/rex-create/hooks/wizard/useProductBrand';
import { useScorecard } from '~/features/rex-create/hooks/wizard/useScorecard';
import { useShareCircles } from '~/features/rex-create/hooks/wizard/useShareCircles';
import { useStepNavigation } from '~/features/rex-create/hooks/wizard/useStepNavigation';
import { STEP_ID } from '~/features/rex-create/types/create';
import type { CategoryRatingDimension } from '~/features/rex-create/types/categoryCreateConfig';
import type { RexForEditRow } from '~/features/rex-detail/types/rexDetail';
import type { RexVideo } from '~/shared/types/rexMedia';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useMediaUploadQueue } from '~/features/rex-create/hooks/useMediaUploadQueue';

export type CreateRecFlow = ReturnType<typeof useCreateRecWizard>;

type PendingSubcategoryPrefill = {
  subcategoryCode: string | null;
  questionAnswers: Record<string, string>;
};

export function useCreateRecWizard() {
  const categoryCodePrefillRef = useRef<string | null>(null);
  const pendingSubcategoryPrefillRef = useRef<PendingSubcategoryPrefill | null>(null);
  const [editPrefillRow, setEditPrefillRow] = useState<RexForEditRow | null>(null);
  const editSessionRef = useRef(false);

  const place = usePlaceSearch();
  const category = useCategorySelection();
  const scorecard = useScorecard();
  const productBrand = useProductBrand();
  const circles = useShareCircles();
  const nav = useStepNavigation(category.activeSteps);
  const [photoStoragePaths, setPhotoStoragePaths] = useState<string[]>([]);
  const [videos, setVideos] = useState<RexVideo[]>([]);
  const mediaUploads = useMediaUploadQueue({
    bucket: REX_IMAGES_BUCKET,
    setPhotos: setPhotoStoragePaths,
    setVideos,
  });
  const mediaUploading = mediaUploads.uploading;

  const {
    selectedCategoryId,
    setSelectedCategoryId,
    setSelectedSubcategoryCode,
    setHasSubcategoryStep,
    reset: resetCategory,
    selectedSubcategoryCode,
    activeSteps,
  } = category;
  const {
    clearLinkedPlace,
    searchMode,
    selectedSearchPlace,
    manualName,
    manualAddress,
    manualGeotag,
    onlineName,
    reset: resetPlace,
    prefillFromAddYourOwn,
    prefillFromEditRow: prefillPlaceFromEditRow,
  } = place;
  const { clear: clearScorecard, syncToConfig, setScoreQuickTip, setScoreReview } = scorecard;
  const {
    brandName,
    reset: resetProductBrand,
    prefillFrom: prefillProductBrandFrom,
  } = productBrand;
  const {
    selectedCircleIds,
    privateRex,
    reset: resetCircles,
    prefillFromEditRow: prefillCirclesFromEditRow,
  } = circles;
  const { stepId, reset: resetNav, stepIndex, isFirstStep, isLastStep, goNext, goBack } = nav;

  const effectiveEditPrefill = useMemo(
    () => (editPrefillRow?.category_code === selectedCategoryId ? editPrefillRow : null),
    [editPrefillRow, selectedCategoryId],
  );

  const prevCategoryIdRef = useRef<string | null>(null);
  useEffect(() => {
    const prevCategoryId = prevCategoryIdRef.current;
    prevCategoryIdRef.current = selectedCategoryId;
    if (prevCategoryId === null || prevCategoryId === selectedCategoryId) return;
    setSelectedSubcategoryCode(null);
    setHasSubcategoryStep(false);
    clearScorecard();
    resetProductBrand();
  }, [
    selectedCategoryId,
    setSelectedSubcategoryCode,
    setHasSubcategoryStep,
    clearScorecard,
    resetProductBrand,
  ]);

  useEffect(() => {
    clearLinkedPlace();
  }, [selectedCategoryId, clearLinkedPlace]);

  useEffect(() => {
    if (stepId === STEP_ID.search && !editSessionRef.current) {
      setSelectedCategoryId(null);
    }
  }, [stepId, setSelectedCategoryId]);

  useEffect(() => {
    if (stepId !== STEP_ID.category) return;
    if (selectedCategoryId !== null) return;
    const pending = categoryCodePrefillRef.current;
    if (pending) {
      setSelectedCategoryId(pending);
      categoryCodePrefillRef.current = null;
      return;
    }
    const sug = suggestedCategoryFromSearch(searchMode, selectedSearchPlace);
    if (sug) setSelectedCategoryId(sug);
  }, [stepId, selectedCategoryId, setSelectedCategoryId, searchMode, selectedSearchPlace]);

  const autoSuggestedCategoryId = useMemo(
    () => suggestedCategoryFromSearch(searchMode, selectedSearchPlace),
    [searchMode, selectedSearchPlace],
  );

  const canProceed = useMemo(
    () =>
      canProceedForStep(stepId, {
        searchMode,
        manualName,
        manualAddress,
        manualGeotag,
        onlineName,
        selectedSearchPlace,
        selectedCategoryId,
        selectedCircleIds,
        privateRex,
        selectedSubcategoryCode,
        brandName,
        mediaUploading,
      }),
    [
      stepId,
      searchMode,
      manualName,
      manualAddress,
      manualGeotag,
      onlineName,
      selectedSearchPlace,
      selectedCategoryId,
      selectedCircleIds,
      privateRex,
      selectedSubcategoryCode,
      brandName,
      mediaUploading,
    ],
  );

  const syncFormToConfig = useCallback(
    (dimensions: CategoryRatingDimension[]) => {
      syncToConfig(dimensions, effectiveEditPrefill);
    },
    [effectiveEditPrefill, syncToConfig],
  );

  const resetForms = useCallback(() => {
    categoryCodePrefillRef.current = null;
    pendingSubcategoryPrefillRef.current = null;
    setEditPrefillRow(null);
    editSessionRef.current = false;
    resetPlace();
    resetCategory();
    clearScorecard();
    resetProductBrand();
    resetCircles();
    setPhotoStoragePaths([]);
    setVideos([]);
  }, [resetPlace, resetCategory, clearScorecard, resetProductBrand, resetCircles]);

  const reset = useCallback(() => {
    resetForms();
    resetNav();
  }, [resetForms, resetNav]);

  const applyAddYourOwnPrefill = useCallback(
    (source: AddYourOwnRecSource) => {
      resetForms();
      prefillFromAddYourOwn(source);
      prefillProductBrandFrom({
        brand_name: source.brandName ?? null,
        product_name: source.productName ?? null,
      });
      setPhotoStoragePaths(source.photoPaths ?? []);
      categoryCodePrefillRef.current = source.categoryCode;
      pendingSubcategoryPrefillRef.current =
        source.subcategoryCode || source.questionAnswers
          ? {
              subcategoryCode: source.subcategoryCode ?? null,
              questionAnswers: source.questionAnswers ?? {},
            }
          : null;
    },
    [resetForms, prefillFromAddYourOwn, prefillProductBrandFrom],
  );

  const takePendingSubcategoryPrefill = useCallback(() => {
    const pending = pendingSubcategoryPrefillRef.current;
    pendingSubcategoryPrefillRef.current = null;
    return pending;
  }, []);

  const applyEditPrefill = useCallback(
    (row: RexForEditRow) => {
      reset();
      editSessionRef.current = true;
      setEditPrefillRow(row);
      prefillPlaceFromEditRow(row);
      setSelectedCategoryId(row.category_code);
      setSelectedSubcategoryCode(row.subcategory_code || null);
      setPhotoStoragePaths(row.photo_paths ?? []);
      setVideos(row.videos);
      setScoreQuickTip(row.must_know ?? '');
      setScoreReview(row.review ?? '');
      prefillProductBrandFrom(row);
      prefillCirclesFromEditRow(row);
    },
    [
      reset,
      prefillPlaceFromEditRow,
      setSelectedCategoryId,
      setSelectedSubcategoryCode,
      setScoreQuickTip,
      setScoreReview,
      prefillProductBrandFrom,
      prefillCirclesFromEditRow,
    ],
  );

  return {
    nav: {
      stepId,
      stepIndex,
      activeSteps,
      isFirstStep,
      isLastStep,
      goNext,
      goBack,
      reset: resetNav,
      canProceed,
    },
    place,
    category: { ...category, autoSuggestedCategoryId },
    scorecard,
    productBrand,
    circles,
    photos: { paths: photoStoragePaths, setPaths: setPhotoStoragePaths },
    videos: { items: videos, setItems: setVideos },
    mediaUploads,
    syncFormToConfig,
    reset,
    resetForms,
    applyAddYourOwnPrefill,
    applyEditPrefill,
    takePendingSubcategoryPrefill,
  };
}
