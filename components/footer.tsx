export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="h-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm text-slate-600 dark:text-slate-400 sm:text-left">
          <p>
            JWT Decoder © {currentYear}. Decode and analyze JWT tokens instantly.
          </p>
        </div>
      </div>
    </footer>
  );
}
