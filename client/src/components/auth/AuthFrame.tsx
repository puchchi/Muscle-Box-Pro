import Link from "next/link";

export const authFieldClass =
  "bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/15 transition-colors h-11 rounded-xl";

export const authPrimaryClass =
  "w-full h-11 bg-primary-fill text-primary-foreground font-bold text-sm hover:bg-primary-fill/90 transition-colors rounded-xl cursor-pointer shadow-md shadow-primary/20";

export function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="theme-console flex min-h-screen flex-col items-center justify-center bg-secondary/40 px-4 py-12 sm:px-6">
      <div className="hero-rise w-full max-w-md">
        <Link href="/" className="mb-8 block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <img src="/assets/logo.png" alt="MuscleBoxPro home" className="mx-auto h-10 w-auto" />
        </Link>
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <h1 className="mb-1 font-display text-2xl font-black uppercase tracking-tight text-foreground">{title}</h1>
          <p className="mb-8 text-sm text-muted-foreground">{subtitle}</p>
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="font-semibold text-foreground hover:text-primary-ink">
            Back to website
          </Link>
          <span aria-hidden="true"> · </span>
          <a href="mailto:contact@muscleboxpro.com" className="hover:text-foreground">
            contact@muscleboxpro.com
          </a>
        </p>
      </div>
    </main>
  );
}

export function AuthLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-foreground">
      {children}
    </label>
  );
}

export function FieldMessage({ id, message }: { id: string; message: string | null }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-destructive" role="alert">
      {message}
    </p>
  );
}
