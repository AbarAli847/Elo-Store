'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import Image from 'next/image'

const HeroSection = () => {
  return (
    <div className="mt-6">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        autoplay={{ delay: '7000' }}
        pagination={{ clickable: true }}
        navigation
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-[450px]">
            <Image
              src="/swiper1.png"
              alt="slide"
              fill
              className="object-cover"
            />
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-[450px]">
            <Image
              src="/swiper2.png"
              alt="slide"
              fill
              className="object-cover"
            />
          </div>
        </SwiperSlide>
              {/* slide 3 */}
              <SwiperSlide>
          <div className="relative w-full h-[450px]">
            <Image
              src="/swiper3.png"
              alt="slide"
              fill
              className="object-cover"
            />
          </div>
        </SwiperSlide>
          {/* slide 4 */}
              <SwiperSlide>
          <div className="relative w-full h-[450px]">
            <Image
              src="/swiper4.png"
              alt="slide"
              fill
              className="object-cover"
            />
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  )
}

export default HeroSection
