import { useGetProductsCategoryQuery } from "../../../Store/StoreApi/storeApi.js";
import './TypeSection.css'

const TypeSection = () => {
    const { data: type } = useGetProductsCategoryQuery();

    return (
        <div>
            <div className='type-container'>
                <h1 className='type-title'>BROWSE BY DRESS STYLE</h1>

                {type ?  type.products.map((item, index) => (
                        <div className='type-category-container' key={index}>
                            <h1 className='type-category'>{item.category}</h1>
                            <img className='type-category-image' src={item.thumbnail} alt={item.title} />
                        </div>
                    )) : null}
            </div>
        </div>
    );
};

export default TypeSection;