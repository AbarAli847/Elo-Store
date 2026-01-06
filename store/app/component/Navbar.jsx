"use client"
import React from "react"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { ChevronDown, Search, User, ShoppingBag, Router } from "lucide-react"

const Navbar = () => {
  const router = useRouter()
  return (
    <nav className="fixed top-10 left-0 w-full bg-white z-60 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href={'/'} className="text-7xl font-bold mb-2 tracking-tight ml-14">
            elo
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

            <Link href={'/collection'} className="hover:text-black">
              New Arrivals
            </Link>

            {/* Men */}
            <div className="relative group">
              <Link href={'/'} className="flex items-center gap-1 hover:text-black">
                Men <ChevronDown size={16} />
              </Link>
              <div className="absolute top-full left-0 mt-2 w-40 bg-gray-100 shadow-md rounded-md
                opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link href="#" className="block px-4 py-1 hover:bg-gray-100">Shirts</Link>
                <Link href="#" className="block px-4 py-1 hover:bg-gray-100">Pants</Link>
                <Link href="#" className="block px-4 py-2 hover:bg-gray-100">TShirt</Link>

              </div>
            </div>

            {/* Women */}
            <div className="relative group">
              <Link href={'/'} className="flex items-center gap-1 hover:text-black">
                Women <ChevronDown size={16} />
              </Link>
              <div className="absolute top-full left-0 mt-2 w-40 bg-gray-100 shadow-md rounded-md
                opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link href="#" className="block px-6 py-1 hover:bg-gray-100">Dresses</Link>
                <Link href="#" className="block px-6 py-1 hover:bg-gray-100">Tops</Link>
                <Link href="#" className="block px-6 py-2 hover:bg-gray-100">Skirts</Link>

              </div>
            </div>

            {/* Kids */}
            <div className="relative group">
              <Link href={'/'} className="flex items-center gap-1 hover:text-black">
                Kids <ChevronDown size={16} />
              </Link>
              <div className="absolute top-full left-0 mt-2 w-40 bg-gray-100  shadow-md rounded-md
                opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link href="#" className="block px-4 py-1 hover:bg-gray-100">Boys</Link>
                <Link href="#" className="block px-4 py-1 hover:bg-gray-100">Girls</Link>
                <Link href="#" className="block px-4  py-2 hover:bg-gray-100">New Arrival</Link>

              </div>
            </div>

            {/* Clearance */}
            <Link href={'/clearence'} className="text-red-500 hover:text-red-600">
              Clearance
            </Link>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex mr-14 items-center gap-5 text-gray-700">
            <Link href={'/search'}    className="hover:text-black">
              <Search size={25} />
            </Link>
            <button className="hover:text-black">
              <User size={25} />
            </button>
            <button className="hover:text-black relative">
              <ShoppingBag size={25 } />
              {/* Cart count */}
              <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
