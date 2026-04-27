import './EmailSubscription.css'
import { useForm } from "react-hook-form";

const EmailSubscription = () => {
    const { register, handleSubmit } = useForm()
    const onSubmit = (data) => console.log(data)

    return (
        <div className="email-subscription-container">
            <div className='sub-container-email-subscription'>
                <div className='title-container-email-subscription'>
                    <h1 className='title-email-subscription'>STAY UPTO DATE ABOUT<br/> OUR LATEST OFFERS</h1>
                </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='container-email'>
                            <input className='subscription-email-input' {...register("Email")} placeholder='Enter your email address' />
                            <input className='subscription-button' type="submit" value="Subscribe to Newsletter" />
                        </div>
                    </form>
            </div>
        </div>
    );
};

export default EmailSubscription;