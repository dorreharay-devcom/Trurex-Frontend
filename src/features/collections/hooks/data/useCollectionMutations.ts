import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { CollectionsApi } from '~/features/collections/api/collectionsApi';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import type { CreateCollectionInput } from '~/features/collections/types/collection';
import { mutationErrorToast } from '~/shared/lib/errors/restriction';
import { withOnlineMutation } from '~/shared/lib/network/assertOnline';
import { toastSuccess } from '~/shared/lib/appToast';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

function invalidateCollectionLists(queryClient: QueryClient) {
  void queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.myCollections] });
  void queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.mySavedCollections] });
  void queryClient.invalidateQueries({ queryKey: [...REX_QUERY_KEYS.discoverCollectionsFeed] });
}

export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation('Creating collections', (input: CreateCollectionInput) =>
    CollectionsApi.createCollection(input),
  );

  return useMutation({
    mutationFn,
    onSuccess: () => invalidateCollectionLists(queryClient),
    onError: mutationErrorToast('Failed to create collection'),
  });
};

export const useUpdateCollection = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation('Updating collections', CollectionsApi.updateCollection);

  return useMutation({
    mutationFn,
    onSuccess: (_, variables) => {
      invalidateCollectionLists(queryClient);
      void queryClient.invalidateQueries({
        queryKey: [...COLLECTIONS_QUERY_KEYS.collectionDetail, variables.collection_id],
      });
    },
    onError: mutationErrorToast('Failed to update collection'),
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation('Deleting collections', CollectionsApi.deleteCollection);

  return useMutation({
    mutationFn,
    onSuccess: () => {
      invalidateCollectionLists(queryClient);
      toastSuccess('Collection deleted');
    },
    onError: mutationErrorToast('Failed to delete collection'),
  });
};

export const useSaveCollection = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation('Saving collections', CollectionsApi.saveCollection);

  return useMutation({
    mutationFn,
    onSuccess: (_, collectionId) => {
      queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.mySavedCollections] });
      queryClient.invalidateQueries({
        queryKey: [...COLLECTIONS_QUERY_KEYS.collectionDetail, collectionId],
      });
      queryClient.invalidateQueries({ queryKey: [...REX_QUERY_KEYS.discoverCollectionsFeed] });
      toastSuccess('Saved to your collections');
    },
    onError: mutationErrorToast('Failed to save collection'),
  });
};

export const useShareCollectionToFeed = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation(
    'Sharing collection to feed',
    CollectionsApi.shareCollectionToFeed,
  );

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...REX_QUERY_KEYS.discoverCollectionsFeed] });
    },
    onError: mutationErrorToast('Failed to share to feed'),
  });
};

export const useUnsaveCollection = () => {
  const queryClient = useQueryClient();
  const mutationFn = withOnlineMutation('Updating collections', CollectionsApi.unsaveCollection);

  return useMutation({
    mutationFn,
    onSuccess: (_, collectionId) => {
      queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.mySavedCollections] });
      queryClient.invalidateQueries({
        queryKey: [...COLLECTIONS_QUERY_KEYS.collectionDetail, collectionId],
      });
      queryClient.invalidateQueries({ queryKey: [...REX_QUERY_KEYS.discoverCollectionsFeed] });
    },
    onError: mutationErrorToast('Failed to unsave collection'),
  });
};
