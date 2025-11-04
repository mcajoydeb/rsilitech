import {useState} from "react";
import { Link, NavLink } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Header(){
    const [open, setOpen] = useState(false);
    const nav = [
        {name : "Home", to :"/"},
        {name : "Services", to :"/#services"},
        {name : "Products", to :"/#products"},
        {name : "Pricing", to :"/#pricing"},
        {name : "About", to :"/#about"},
        {name : "Contact", to :"/#contact"}
    ];
    return(
        <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-rsiblue-500 to-rsiblue-700 flex items-center justify-center shadow-md">
                  {/* Placeholder logo text or SVG */}
                  <span className="text-white font-bold">RS</span>
                </div>
                <span className="font-semibold text-gray-800">RSilitech</span>
              </Link>
            </div>
  
            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {nav.map((n) => (
                <NavLink
                  key={n.name}
                  to={n.to}
                  className={({isActive}) => 
                    "text-gray-700 hover:text-rsiblue-500 " + (isActive ? "font-semibold" : "font-medium")
                  }
                >
                  {n.name}
                </NavLink>
              ))}
  
              <Link
                to="/contact"
                className="ml-4 inline-flex items-center px-4 py-2 rounded-full bg-rsiblue-500 text-white font-semibold hover:bg-rsiblue-700 transition"
              >
                Get Quote
              </Link>
            </nav>
  
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setOpen(!open)}
                aria-label="Open menu"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900"
              >
                {open ? <XMarkIcon className="w-6 h-6"/> : <Bars3Icon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
  
        {/* Mobile menu panel */}
        {open && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 flex flex-col gap-2">
              {nav.map((n) => (
                <NavLink key={n.name} to={n.to} onClick={() => setOpen(false)} className="py-2 text-gray-700">
                  {n.name}
                </NavLink>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 px-4 py-2 rounded-full bg-rsiblue-500 text-white text-center">
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </header>
    );
}