type RecoveryEnvironment = {
  online: boolean;
  pathname: string;
  version: string;
  storage: Pick<Storage, 'getItem' | 'setItem'>;
  reload: () => void;
};

export function installChunkRecovery(target: Pick<Window, 'addEventListener'>,
  environment: () => RecoveryEnvironment) {
  target.addEventListener('vite:preloadError', () => {
    try { recoverRetiredChunk(environment()); }
    catch { /* sessionStorage access may be denied; preserve the import error. */ }
  });
}

/** Keep Vite's rejection intact so React never receives an undefined lazy module.
 * Reload at most once per product release and route; never touch player data.
 */
export function recoverRetiredChunk(environment: RecoveryEnvironment): boolean {
  const {online, pathname, version, storage, reload} = environment;
  if (!online) return false;
  const key = `lendarios:chunk-retry:${version}:${pathname}`;
  try {
    if (storage.getItem(key) === '1') return false;
    storage.setItem(key, '1');
    reload();
    return true;
  } catch {
    // No reliable loop guard: let the original import error reach the boundary.
    return false;
  }
}
