import React from 'react'

const Head = () => {
  return (
    <div>
      {/*Fixed Top Bar */}
      <div className="fixed top-0 left-0 w-full bg-black z-50">
        <p className="text-white text-xs sm:text-sm md:text-base text-center py-2 px-2">
          Get free shipping when you order over{" "}
          <span className="text-amber-500 font-medium">Rs.2999</span>
        </p>
      </div>
       
      <div className="h-3 sm:h-8 md:h-10"></div>
                    {/* second bar */}
      <div className="bg-black px-1  sm:py-3">
        <p className="text-white text-xs sm:text-sm md:text-base text-center">
          Get Additional 10% Discount on all prepaid orders
        </p>
      </div>
    </div>
  )
}

export default Head
