import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 mt-30 border-t">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm ">
        
        {/* Left: Copyright */}
        <div className="mb-2 md:mb-0 text-center md:text-left">
          &copy; {new Date().getFullYear()} Game Hub. All rights reserved.
        </div>
        
        {/* Center: Navigation */}
        <div className="flex gap-4 mb-2 md:mb-0">
          <Link to="/" className="hover:underline">Home</Link>
        </div>
        
        {/* Right: Contact or GitHub */}
        <div className="text-center md:text-right">
          Developed by <a href="https://github.com/GoodNightMare" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Nonthee Panatuek</a>
        </div>
      </div>
    </footer>
  );
}
