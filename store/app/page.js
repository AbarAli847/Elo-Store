 import React from 'react' 
import HeroSection from './Swipper/HeroSection'
import Product from './component/Product'
import ProductDetail from './component/ProductDetail'
import MensProduct from './component/MensProduct'
import WomenProduct from './component/WomenProduct'
import KidProduct from './component/KidProduct'

import Review from './component/Review'


 
 
 const page = () => {
   return (
     
    <main> 
        <HeroSection/>   
        <Product/>
        <ProductDetail/>
        <MensProduct/>
         <WomenProduct/>
         <KidProduct/>
         <Review/>
    </main>
    
     
    
 
   )
 }
 
 export default page