// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useState } from 'react';
import type { VerificationReport } from '../../models/verification';
import type { VerificationGateway } from '../../services/VerificationGateway';
import { VerificationMatrix } from './VerificationMatrix';

type VerificationStatus = 'idle' | 'loading' | 'success' | 'error';

export function CrudVerificationPanel(props: { gateway: VerificationGateway }): JSX.Element {
  throw new Error('TODO(reto): CrudVerificationPanel');
}