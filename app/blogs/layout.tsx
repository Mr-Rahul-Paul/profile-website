// Blogs pages sit on pure black, behind the site's own top and bottom bars.
export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-black" />
      {children}
    </>
  );
}
