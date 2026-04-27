import React from 'react';
import './Footer.css'
import Badge from './Images/Badge.png';
import Badge2 from './Images/Badge-2.png';
import Badge3 from './Images/Badge-3.png';
import Badge4 from './Images/Badge-4.png';
import Badge5 from './Images/Badge-5.png';

const Footer = () => {
    return (
        <div className="footer-container">
            <div className="sub-footer-container">

                <div className='first-half-footer'>
                    <div className='footer-items'>
                        <h1 className='footer-title'>SHOP.CO</h1>
                        <p className='footer-title-description'>We have clothes that suits your style and <br/> which you’re proud to wear. From <br/> women to men.</p>

                        <div className='footer-apps'>
                            <span>1</span>
                            <span>2</span>
                            <span>3</span>
                            <span>4</span>
                        </div>
                    </div>

                    <div className='footer-items'>
                        <h1 className='footer-title'>Company</h1>

                        <ul className='footer-items-container'>
                            <li className='items'>About</li>
                            <li className='items'>Features</li>
                            <li className='items'>Works</li>
                            <li className='items'>Career</li>
                        </ul>
                    </div>

                    <div className='footer-items'>
                        <h1  className='footer-title'>Help</h1>

                        <ul className='footer-items-container'>
                            <li className='items'>Customer Support</li>
                            <li className='items'>Delivery Details</li>
                            <li className='items'>Terms & Conditions</li>
                            <li className='items'>Privacy Policy</li>
                        </ul>
                    </div>

                    <div className='footer-items'>
                        <h1  className='footer-title'>FAQ</h1>

                        <ul className='footer-items-container'>
                            <li className='items'>Account</li>
                            <li className='items'>Manage Deliveries</li>
                            <li className='items'>Orders</li>
                            <li className='items'>Payments</li>
                        </ul>
                    </div>

                    <div className='footer-items'>
                        <h1  className='footer-title'>Resources</h1>

                        <ul className='footer-items-container'>
                            <li className='items'>Free eBooks</li>
                            <li className='items'>Development Tutorial</li>
                            <li className='items'>How to - Blog</li>
                            <li className='items'>Youtube Playlist</li>
                        </ul>
                    </div>
                </div>

                <div className='second-half-footer'>
                    <div className='footer-link-container'>
                        <h2 className='footer-link'>Shop.co © 2000-2023, All Rights Reserved</h2>
                    </div>

                    <div className='footer-pay-method'>
                        <img src={Badge} alt='Shop'/>
                        <img src={Badge2} alt='Shop'/>
                        <img src={Badge3} alt='Shop'/>
                        <img src={Badge4} alt='Shop'/>
                        <img src={Badge5} alt='Shop'/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;