import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-8 text-sm text-muted lg:flex-row lg:justify-between">
        <Logo />
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <span>direccion@functor.studio</span>
          <span className="hidden lg:inline text-line">|</span>
          <span>functor.studio</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-accent">LinkedIn</a>
          <a href="#" className="hover:text-accent">Instagram</a>
          <a href="#" className="hover:text-accent">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
