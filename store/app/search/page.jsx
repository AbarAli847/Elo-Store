'use client'
import { useState } from 'react'
import { Search, X } from 'lucide-react'

const SearchPage = () => {
  const [show, setShow] = useState(true)

  if (!show) return null

  return (
    <div className=" inset-0 bg-white z-50 flex items-start justify-center pt-10 sm:pt-15">
      
      {/* Responsive wrapper */}
      <div className="flex flex-col sm:flex-row items-center gap-1 w-full max-w-5xl px-4 sm:px-6">
        
        {/* Search Box */}
        <div className="flex items-center ml-25  w-200 border-1 border-black px-2 py-1 sm:px-3 sm:py-2">
          <input
            type="text"
            placeholder="Search"
            className="w-full outline-none text-base sm:text-lg"
          />
          <Search size={22} />
        </div>

        {/* Close Button */}
        <button onClick={() => setShow(false)}>
          <X size={26} />
      </button>

      </div>

    </div>
  )
}

export default SearchPage
