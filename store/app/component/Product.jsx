import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const products = [
  {
    id: 1,
    title: 'Mens Ultra-Soft Sweatshirt',
    price: '$120',
    rating: 4.5,
    image: '/p1.jpg',
  },
  {
    id: 2,
    title: 'Mens Ultra-Soft Jacket',
    price: '$90',
    rating: 4.2,
    image: '/p2.jpg',
  },
  {
    id: 3,
    title: 'Womens beatifull white shirt',
    price: '$45',
    rating: 4.7,
    image: '/p3.jpg',
  },
  {
    id: 4,
    title: 'Boys Two-Tone Hoodie',
    price: '$60',
    rating: 4.3,
    image: '/p4.jpg',
  },
]

const Product = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      
      <div className="flex justify-center text-center mt-18 mb-12">
        <p className="text-4xl font-normal text-black">
          Top Picks of the Season
        </p>
      </div>

      {/* Grid */}
      <Link href={'/'} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-gray-100 shadow-md hover:shadow-xl  group overflow-hidden">            
            <div className="relative w-full h-120 overflow-hidden ">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>            
            <div className="p-4 space-y-1">              
                <h3 className="relative mb-2 inline-block font-semibold text-lg
                             after:content-[''] after:absolute after:left-0 after:-bottom-1
                             after:w-0 after:h-[1.5px] after:bg-black
                             after:transition-all after:duration-300
                             group-hover:after:w-full">
                  {item.title}
                </h3>           
 
              <p className="text-yellow-500 text-sm">
                ⭐⭐⭐⭐ {item.rating}</p>              
              <p className="font-sans text-lg text-gray-800">
                {item.price}.00</p>
            </div>
          </div>
        ))}
      </Link>
            {/* Buttion */}
            <div className="flex justify-center text-center mt-8">
                <Link href="/" className="bg-black text-white px-4 py-2
               transition-all duration-300 hover:scale-105 hover:shadow-lg
               cursor-pointer inline-block">View All</Link>
             </div>
    </div>
  )
}

export default Product
