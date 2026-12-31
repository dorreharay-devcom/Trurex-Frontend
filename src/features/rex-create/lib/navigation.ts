import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import { createPrefillHandoff } from '~/features/rex-create/lib/createPrefillHandoff';
import { toCreateRoute } from '~/shared/config/routes';
import type { PushRouter } from '~/shared/lib/navigation/router';

export function openCreateRex(
  router: PushRouter,
  options?: { editRexId?: string; prefill?: AddYourOwnRecSource },
): void {
  if (options?.prefill) createPrefillHandoff.set(options.prefill);
  router.push(toCreateRoute({ editRexId: options?.editRexId }));
}
