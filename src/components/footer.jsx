import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div className="space-y-4 text-center md:text-left">
          <h1 className="text-2xl font-bold text-red-500">King_Mo</h1>
          <p className="text-sm">
            A tribute project showcasing the journey, stats, and legacy of
            Mohamed Salah.
          </p>
        </div>

        {/* Navigation */}
        <div className="text-center md:text-left">
          <h2 className="text-white font-semibold mb-4">Navigation</h2>

          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-red-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/career" className="hover:text-red-400">
                Career
              </Link>
            </li>
            <li>
              <Link to="/stats" className="hover:text-red-400">
                Stats
              </Link>
            </li>
          </ul>
        </div>

        {/* Social / GitHub */}
        <div className="text-center md:text-left">
          <h2 className="text-white font-semibold mb-4">Connect</h2>

          <a
            href="https://github.com/geraldkcee"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center md:justify-start gap-2 hover:text-red-400"
          >
            {/* GitHub Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.43 7.86 10.96..." />
            </svg>
            Star this project on GitHub
          </a>
        </div>
      </div>

      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} built by Kelechi Gerald for KIng Mo.
      </div>
    </footer>
  );
}

export default Footer;
