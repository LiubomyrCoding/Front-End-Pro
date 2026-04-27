import { useGetElementQuery } from "../../../Store/StoreApi/storeApi.js";
import './Brands.css'

const Brands = () => {
    const { data } = useGetElementQuery();

    return (
        <div className="brands-container">
            {data ? data.products.map((product, index) => (
                    <div key={index}>
                        <h1 className='brand'>{product.brand}</h1>
                    </div>
                )): null}
        </div>
    );
};

export default Brands;