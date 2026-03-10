
import axios from 'axios';
import { Header } from '../../components/Header'
import './HomePage.css'
import { useEffect, useState } from 'react';
import { formatMoney } from "../../utills/money"
import { Product } from './Product';


export   function HomePage({cart,loadCart}) {

const [products, setProducts]=useState ([]);

 


   useEffect(() => {
     axios.get('/api/products')
    .then((response) => {
      setProducts(response.data);
    })
    
  
  }, [])
  

  return ( 
  <>
      <title>ecommerse page</title>
      <Header cart={cart}/>

     <div className="home-page">
       
     <div className="products-grid">
                 {products.map((product)=>{
                  
                     
                   return(
                      <Product key={product.id} loadCart={loadCart} product={product} />
                    
                   )
         
                 })}
         
         
         
               </div>
    
   
       
      


    </div>
    </>
     )
}
