import React from 'react';
import type { EditCircleState } from '~/features/circles/hooks/detail/useEditCircle';
import CircleFormModal from '~/features/circles/ui/form/CircleFormModal';

type Props = { edit: EditCircleState };

const EditCircleModal = ({ edit }: Props) => (
  <CircleFormModal
    open={edit.open}
    title="Edit circle"
    submitLabel="Save"
    form={edit.form}
    pending={edit.saving}
    onClose={edit.close}
    onSubmit={edit.save}
  />
);

export default EditCircleModal;
