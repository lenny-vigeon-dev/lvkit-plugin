export function StateBadge({ state }: { state: string }) {
  return <span className={`pill pill--${state}`}>{state.toUpperCase()}</span>;
}
