/** Shown on the monitor when there is no screenshot or recording yet (or the file is missing). */
export function ScreenPlaceholder({
  name,
  label = "Screen recording coming soon",
}: {
  name: string;
  label?: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>
      <div className="grid flex-1 place-items-center p-6 text-center">
        <div>
          <p className="font-display text-2xl font-bold sm:text-3xl">{name}</p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">{label}</p>
        </div>
      </div>
    </div>
  );
}
