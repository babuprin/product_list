import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-20">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold">
              PL
            </div>
            <span className="font-semibold text-lg text-gray-800">
              ProductList
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="text-lg font-medium text-gray-600">Prince</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="w-9 h-9 rounded-full border"
            />
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/40"
                alt="User"
                className="w-9 h-9 rounded-full border"
              />
              <span className="text-lg font-medium text-gray-600">Prince</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
