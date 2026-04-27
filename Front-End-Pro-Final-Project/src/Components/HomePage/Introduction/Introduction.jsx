import { BASE_URL} from "../../../Api/api.js";
import './Introduction.css'
import Button from "@mui/material/Button";

const Introduction = () => {
    return (
        <div className="Introduction-container">
            <img className='image' src={`${BASE_URL}/image/1000x500/F2F0F1/F2F0F1?text=Image`}/>

            <div className='image-info'>
                <div className='info-text'>
                    <h1 className='title'>FIND CLOTHES<br/> THAT MATCHES<br/> YOUR STYLE</h1>

                    <p className='description'>
                        Browse through our diverse range of meticulously crafted garments,
                        designed<br/> to bring out your individuality and cater to your sense of style.
                    </p>

                    <Button variant="contained">Shop Now</Button>
                </div>

                <div className='image-extra-info'>
                    <div>
                        <h2 className='image-extra-info-title'>200+</h2>
                        <p className='image-extra-info-description'>International Brands</p>
                    </div>

                    <div>
                        <h2 className='image-extra-info-title'>2,000+</h2>
                        <p className='image-extra-info-description'>High-Quality Products</p>
                    </div>

                    <div>
                        <h2 className='image-extra-info-title'>30,000+</h2>
                        <p className='image-extra-info-description'>Happy Customers</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Introduction;