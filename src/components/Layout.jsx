import { Link } from "react-router-dom";

// the same header and footer on every page; the page itself goes in {children}
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl px-4 py-4">
          {/* clicking the site name always goes back to the post list */}
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Blog
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>

      <footer className="py-6 text-center text-sm text-gray-500">
        Built with React and Django
      </footer>
    </div>
  );
}
