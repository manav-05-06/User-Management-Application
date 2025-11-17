import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="mt-20 text-center flex flex-col items-center">
      <h1 className="text-2xl font-semibold text-white tracking-wide">
        User Manager
      </h1>
      <div className="w-14 h-[2px] bg-blue-500 mt-2 mb-4" />
      <p className="text-gray-300 text-sm max-w-md leading-relaxed">
        Manage users effortlessly—create, update, view, and delete users
        using the JSONPlaceholder API.
      </p>

      <Link
        to="/users"
        className="mt-6 px-5 py-2 text-sm border border-blue-500 rounded-md
                   hover:bg-blue-500 hover:text-white transition-colors"
      >
        Get Started
      </Link>
    </div>
  );
}
