import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import { createHandoff } from '~/shared/lib/navigation/handoff';

export const createPrefillHandoff = createHandoff<AddYourOwnRecSource>();
