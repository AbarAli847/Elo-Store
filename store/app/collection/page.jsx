'use client'
import React from 'react'
import Product from '../data/Product'
import Image from 'next/image'

const page = () => {
  const newArrivals = Product.filter(p => p.isNew)

  return (
    <>
     <div className='flex justify-center mt-16 items-center font-bold'>
       <h2 className='text-4xl'>New Product</h2>
     </div>
    <div className='mt-16 grid mb-10 px-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
      {newArrivals.map((item) => (
        <div key={item.id} className='group bg-gray-100 border border-gray-200'>
          <div className='relative w-full h-[496px] overflow-hidden'>
            <Image 
              src={item.image}
              alt={item.title}   
              fill
              className='object-cover'
            />
          </div>
          <h3 className="mt-4 text-lg ml-6 hover:underline">{item.title}</h3>
          <p className="mt-2 ml-6 text-lg text-gray-500">{item.price}</p>
          <button className="w-60 mt-2 mb-4 ml-8 border border-black py-2 hover:bg-black hover:text-white transition">
            Quick View
          </button>
        </div>
      ))}
    </div>
    </>
  )
}

export default page
