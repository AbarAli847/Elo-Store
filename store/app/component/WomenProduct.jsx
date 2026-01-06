'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules'
import Link from 'next/link'

const products = [
  { id: 1, title: "Women's High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/wo1.jpg' },
  { id: 2, title: "Women's Be Happy High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/wo2.jpg' },
  { id: 3, title: "Women's Be Happy High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/p3.jpg' },
  { id: 4, title: "Women's Be Happy High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/wo3.jpg' },
  { id: 5, title: "Women's Be Happy High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/wo3.jpg' },
  { id: 6, title: "Women's Be Happy High Low Hem Sweatshirt", price: 'Rs 1,499.00', image: '/wo2.jpg' },
]

export default function ProductSlider() {
  return (
    <>
    <div className="max-w-7xl mx-auto px-6 py-10">      
      <h1 className="text-4xl text-center mb-10">
        Latest in Women's Fashion</h1>
         <Swiper
          modules={[Navigation]}
          navigation
          grabCursor={true} 
          spaceBetween={10}
          breakpoints={{
          0: { slidesPerView: 1 },
           640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
         }}>
        {products.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="group bg-gray-100 border  border-gray-200">              
              {/* Image */}
              <div className="relative w-full h-[496px] overflow-hidden ">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              {/* Content */}
              <h3 className="mt-4 text-lg ml-6 hover:underline">
                {item.title}
              </h3>
              <p className="mt-2 ml-6 text-lg text-gray-500">{item.price}</p>
              <button className="w-60 mt-2 mb-4 ml-8 border border-black py-2 hover:bg-black hover:text-white transition">
                Quick View
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
           <div className="flex justify-center text-center mt-8">
              <Link href="/" className="bg-black text-white px-4 py-2
                 transition-all duration-300 hover:scale-105 hover:shadow-lg
                 cursor-pointer inline-block">View All</Link>
             </div>
    </div>
    </>
  )
}
