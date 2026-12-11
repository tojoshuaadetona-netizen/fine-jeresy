import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-muted-foreground">This jersey or page was not found.</p>
      <Link href="/" className="mt-8 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
        Back to Home
      </Link>
    </div>
  );
}