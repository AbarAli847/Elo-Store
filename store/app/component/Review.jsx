'use client'

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

const reviews = [
  {
    id: 1,
    name: 'M b.',
    title: 'Owsome',
    date: '05/05/25',
    rating: 5,
    review: "Finishing and fabric is unbelievable. And the price is matchless. That's why I purchased for my brothers too",
    image: '/p1.jpg',
    product: "Men's Bonified Minor Fault Sweat Shirt",
  },
  {
    id: 2,
    name: 'Umer J.',
    title: 'Comfortable and durable',
    date: '19/07/25',
    rating: 5,
    review: "The shirt is easy to wear in hot and humid weather. Highly recommended!!",
    image: '/p2.jpg',
    product: "LE Men's Short-Sleeve Tee - 100% BCI Combed Cotton Perfection",
  },
  {
    id: 3,
    name: 'Rida B.',
    title: 'Polo Shirt',
    date: '01/05/25',
    rating: 5,
    review: "The stuff was So soft and amazing. I am Satisfied with my product. I will order it again soon. Thank you elo for the good quality ...",
    image: '/p3.jpg',
    product: "Platic Men's Short Sleeve Minor Fault Polo Shirt",
  },
  {
    id: 4,
    name: 'Rida B.',
    title: 'Polo Shirt',
    date: '01/05/25',
    rating: 5,
    review: "The stuff was So soft and amazing. I am Satisfied with my product. I will order it again soon. Thank you elo for the good quality ...",
    image: '/p3.jpg',
    product: "Platic Men's Short Sleeve Minor Fault Polo Shirt",
  },
];

const Review = () => {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4 bg-gray-100">
      <h2 className="text-2xl font-bold mb-6">Real Reviews From Real Customers</h2>
                <div className='h-0.5 w-300 ml-5 bg-gray-300 mb-4'></div>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={3}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 6000, 
          disableOnInteraction: false
        }}
        loop={true}
      >
        {reviews.map((r) => (
          <SwiperSlide key={r.id} className="p-3">
            <div className="flex items-center mb-3">
              <div className="flex text-yellow-400 mr-2">
                {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
              </div>
              <span className="text-gray-500 ml-auto">{r.date}</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">{r.title}</h3>
            <div className="flex gap-3 mb-3">
              <div className="w-16 h-16 relative">
                <Image src={r.image} alt={r.title} fill className="object-cover rounded-md" />
              </div>
              <p className="text-gray-600 text-sm">{r.review}</p>
            </div>
            <p className="text-gray-400 text-xs">{r.product}</p>
            <p className="font-medium mt-2">{r.name}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Review;
