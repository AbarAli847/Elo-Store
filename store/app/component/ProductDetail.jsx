'use client'
import Image from 'next/image'
import { useState } from 'react'
import { RiShare2Line } from "react-icons/ri";


const ProductDetail = () => {
  const [size, setSize] = useState('S')
  const [qty, setQty] = useState(1)

  return (
    <>
    <div className='flex flex-col justify-center text-center mt-10'>
           <h1 className='font-bold text-4xl mb-4'>Crazy Deal</h1>
          <p className='text-1xl font-formal text-gray-500 mb-5'>Grab our Crazy Deal now! Super low prices on special items just for you. It’s our big thank<br/> you and a way to make room for new stuff</p>
    </div>
    <div className="max-w-7xl mx-auto  px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT: IMAGE */}
        <div className="relative w-full h-[800px] bg-gray-100 rounded-xl overflow-hidden">
          <Image
            src="/cart.jpg"
            alt="Product"
            fill
            className="object-cover"
          />
        </div>

        {/* RIGHT: DETAILS */}
        <div className="space-y-6 mt-6">         
          <h1 className="text-3xl font-medium">
            Unisex Thermal Base Layer Set
          </h1>          
          <div className="flex items-center gap-2">
            <span className="text-yellow-500">★★★★★</span>
            <span className="text-gray-500 text-sm">(417 reviews)</span>
          </div>          
          <div className="flex items-center gap-4">
            <span className="line-through text-gray-400 text-lg">
              Rs 2,399.00
            </span>
            <span className="text-3xl font-semibold">
              Rs 1,799.00
            </span>
            <span className="bg-orange-500 text-white text-sm px-3 py-1 rounded-full">
              Save 25%
            </span>
          </div>           
          <div>
            <p className="font-medium mb-2">
              Color: <span className="font-semibold">Navy</span>
            </p>

            <div className="flex gap-2">
              {[1,2,3,4,5].map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-gray-300 cursor-pointer overflow-hidden"
                >
                  <Image src="/p1.jpg" alt="" width={40} height={40} />
                </div>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <p className="font-light mb-2">
              Size: <span className="font-semibold">{size}</span>
            </p>

            <div className="flex gap-3">
              {['S','M','L','XL'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-9 py-1 border transition
                    ${size === s
                      ? 'border-black bg-gray-200 text-black'
                      : 'border-gray-400 hover:border-black'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
           
          <div>
            <p className="font-light mb-2">Quantity</p>
            <div className="flex items-center mt-4 border flex-1 ">
              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="w-10 h-10 text-xl"
              >
                −
              </button>
              <span className="flex-1 text-center">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-10 h-10 text-xl"
              >
                +
              </button>
            </div>
          </div>
        
          <div className="flex flex-col gap-4 pt-4">
             <button className="flex-1 bg-black text-white py-3 hover:bg-gray-900 transition">
              Add to Cart
             </button>          
           </div>
                 <div className="flex justify-between items-center mt-4">   
                   <a href="#" className="flex items-center gap-2 text-black hover:underline">
                      <RiShare2Line />
                          Share
                     </a>  
                         <a href="#" className="text-gray-500 hover:underline">
                           View full details →
                          </a>
                         </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default ProductDetail
