import '../NewSellingProducts.css'
import Button from "@mui/material/Button";
import { useGetProductsQuery } from '../../../../Store/StoreApi/storeApi.js'

const NewArrivalsSection = () => {
    const { data: products } = useGetProductsQuery();

    return (
       <>
           <div className="title-container">
               <h1 className='title'>NEW ARRIVALS</h1>
           </div>
           <div className="NewArrivalsSection-container">
               {products ? products.products.map((product, index) => (
                       <div className='new-arrival-container' key={index}>
                           <div className='new-arrival-image-container'>
                               <img className='new-arrival-image' src={product.images} alt={product.id} />
                           </div>

                           <div className='new-arrival-info-container'>
                               <h2 className='new-arrival-product-title'>{product.title}</h2>
                               <p className='new-arrival-product-rating'>{product.rating}/5</p>
                           </div>

                           <div className='new-arrival-price-container'>
                               <h1 className='new-arrival-product-price'>${product.price}</h1>
                               <h1 className='new-arrival-product-discountPercentage'>-{product.discountPercentage}%</h1>
                           </div>
                       </div>
                   )) : null}
           </div>

           <div className="new-arrivals-button-container">
               <Button variant="outlined">View All</Button>
           </div>

           <hr/>
       </>
    );
};

export default NewArrivalsSection;