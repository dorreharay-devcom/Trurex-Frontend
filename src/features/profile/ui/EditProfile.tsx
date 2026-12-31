import React from 'react';
import { useEditableProfile } from '~/features/profile/hooks/edit/useEditableProfile';
import EditProfileForm from '~/features/profile/ui/edit/EditProfileForm';
import EditProfileSkeleton from '~/features/profile/ui/edit/EditProfileSkeleton';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';

type Props = {
  onClose: () => void;
};

const EditProfile = ({ onClose }: Props) => {
  const { data: profile, isError, refetch } = useEditableProfile();

  if (profile) return <EditProfileForm profile={profile} onClose={onClose} />;

  return (
    <>
      <DetailTopBar onBack={onClose} title="Edit profile" />
      {isError ? (
        <QueryErrorState title="Couldn't load your profile" onRetry={() => void refetch()} />
      ) : (
        <EditProfileSkeleton />
      )}
    </>
  );
};

export default EditProfile;
