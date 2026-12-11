import React from 'react';
import { useCircleForm } from '~/features/circles/hooks/useCircleForm';
import { useCreateCircle } from '~/features/circles/hooks/useCreateCircle';
import CircleFormModal from '~/features/circles/ui/form/CircleFormModal';

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: (circleId: string) => void;
};

const CreateCircleModal = ({ open, onClose, onCreated }: Props) => {
  const form = useCircleForm();
  const create = useCreateCircle({
    onCreated: (circle) => {
      form.reset();
      onClose();
      onCreated?.(circle.id);
    },
  });

  const submit = () => {
    if (!form.canSubmit || create.isPending) return;
    create.mutate({ name: form.name, description: form.description, color: form.color });
  };

  return (
    <CircleFormModal
      open={open}
      title="New circle"
      submitLabel="Create"
      form={form}
      pending={create.isPending}
      onClose={onClose}
      onSubmit={submit}
    />
  );
};

export default CreateCircleModal;
