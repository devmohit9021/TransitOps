export function AppFooter() {
  return (
    <footer className="border-t bg-background/70 px-4 py-3 text-xs text-muted-foreground sm:px-6">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2">
        <div>© {new Date().getFullYear()} TransitOps Systems — Smart Transport Operations</div>
        <div className="flex items-center gap-4">
          <a className="hover:text-foreground" href="#">Privacy</a>
          <a className="hover:text-foreground" href="#">Terms</a>
          <a className="hover:text-foreground" href="#">Support</a>
          <span className="hidden sm:inline">v2.6.0 · All systems normal</span>
        </div>
      </div>
    </footer>
  );
}