"use client";
import Link from "next/link";
import Image from "next/image";
import { 
  FaFacebookF,FaInstagram,FaYoutube,FaTiktok,FaTwitter,FaPinterestP} from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200 px-6 py-12 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {/* Contact Us */}
        <div>
          <h3 className="text-white font-semibold mb-2">Contact Us</h3>
          <ul className="space-y-1">
            <li><Link href="/" className="hover:underline">Contact Us</Link></li>
            <li><Link href="/" className="hover:underline">elo Works</Link></li>
            <li><Link href="/" className="hover:underline">Selling at elo</Link></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-white font-semibold mb-2">Help</h3>
          <ul className="space-y-1">
            <li><Link href="/" className="hover:underline">How To Order</Link></li>
            <li><Link href="/" className="hover:underline">How To Use Gift Card</Link></li>
            <li><Link href="/" className="hover:underline">Returns & Exchanges</Link></li>
            <li><Link href="/" className="hover:underline">Shipping Details</Link></li>
            <li><Link href="/" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/" className="hover:underline">FAQs</Link></li>
          </ul>
        </div>

        {/* What's New */}
        <div>
          <h3 className="text-white font-semibold mb-2">What's New</h3>
          <ul className="space-y-1">
            <li><Link href="/store-locator">Store Locator</Link></li>
            <li><Link href="/why-we-do">Why we do what we do</Link></li>
            <li><Link href="/reviews">Customer Reviews</Link></li>
            <li><Link href="/news">Company News</Link></li>
            <li><Link href="/who-made">Who Made Your Clothes?</Link></li>
          </ul>
        </div>

        {/* Mailing Address */}
        <div>
          <h3 className="text-white font-semibold mb-2">Mailing Address</h3>
          <address className="not-italic leading-relaxed">
            <strong className="text-white">elo</strong><br />
            11 KM Satiana Road<br />
            Faisalabad, Pakistan<br />
            042-3256-0356<br />
            <span className="text-neutral-400 text-xs">(09:00 AM to 6:00 PM<br />Monday - Saturday)</span>
          </address>

           
        </div>

        {/* QR Code */}
        <div>
          <h3 className="text-white font-semibold mb-2">Download Our App</h3>
          <div className="flex  ml-3 rounded-lg ">
            <Image
              src="/QR.png"
              alt="QR Code"
              width={100}
              height={100}
              className="rounded bg-neutral-700"
            />        
          </div>
        </div>
      </div>
          {/* Social Icons */}                 
          <div className="flex gap-6 text-xl items-center justify-center mt-22  mb-5 text-white">
               <Link href="#" className="hover:text-blue-600 transition"><FaFacebookF/></Link>
                <Link href="#" className="hover:text-pink-500 transition"><FaInstagram/></Link>
               <Link href="#" className="hover:text-red-600 transition"><FaYoutube/></Link>
               <Link href="#" className="hover:text-black transition"><FaTiktok/></Link>
               <Link href="#" className="hover:text-sky-500 transition"><FaTwitter/></Link>
               <Link href="#" className="hover:text-red-500 transition"><FaPinterestP/></Link>
            </div>
      {/* Divider */}
      <hr className="my-6 border-neutral-700" />
      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-neutral-400">
          <span>© 2025, elo</span>
          <span>·</span>
          <Link href="/refund-policy">Refund policy</Link>
          <span>·</span>
          <Link href="/privacy">Privacy policy</Link>
          <span>·</span>
          <Link href="/terms">Terms of service</Link>
          <span>·</span>
          <Link href="/shipping">Shipping policy</Link>
        </div>                  
        <div className="flex items-center gap-4">
          {/* Payment Icons */}
          <div className="flex gap-2">
            <span className="bg-white text-black px-2 py-1 rounded text-[10px] font-bold">VISA</span>
            <span className="bg-white text-black px-2 py-1 rounded text-[10px] font-bold">MasterCard</span>
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold">EasyPaisa</span>
            <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-[10px] font-bold">JazzCash</span>
          </div>        

        </div>
      </div>
    </footer>
  );
}
