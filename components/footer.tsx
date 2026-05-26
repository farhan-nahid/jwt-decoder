export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400 sm:text-left">
            <p>
              JWT Decoder © {currentYear}. Decode and analyze JWT tokens instantly.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
