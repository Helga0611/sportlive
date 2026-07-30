import Header from "./Header";
import Footer from "./Footer";

export default function PageShell({
  active,
  title,
  subtitle,
  children,
}: {
  active: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header active={active} />
      <main className="mx-auto min-h-[60vh] max-w-7xl px-4 pb-12">
        <div className="pt-8">
          <h1 className="text-2xl font-black md:text-3xl">{title}</h1>
          {subtitle ? (
            <p className="mt-2 max-w-2xl text-sm text-muted">{subtitle}</p>
          ) : null}
        </div>
        <div className="pt-6">{children}</div>
      </main>
      <Footer />
    </>
  );
}
