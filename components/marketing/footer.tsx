export function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display-font text-lg font-semibold tracking-tight text-foreground">
            StudyBloom
          </p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
            Verified access, native study rooms, and a calmer system for
            staying academically consistent.
          </p>
        </div>
        <div className="text-sm text-muted">
          Landing page rebuilt around a stronger visual direction.
        </div>
      </div>
    </footer>
  );
}
