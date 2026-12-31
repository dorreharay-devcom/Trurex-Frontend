export function isOnlineState(state: { isConnected: boolean | null }): boolean {
  return state.isConnected !== false;
}
