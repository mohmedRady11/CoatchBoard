import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="card">
      <h1 className="mb-2 text-xl font-semibold">Page not found</h1>
      <Link to="/" className="text-emerald-400">
        Return home
      </Link>
    </div>
  );
}
