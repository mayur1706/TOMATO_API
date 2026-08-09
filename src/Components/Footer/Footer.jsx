import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        
      <div className="footer-content-left">
        <img src={assets.logo} alt="" />
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla sapiente doloremque laudantium esse consequatur quasi fugiat ex doloribus excepturi reprehenderit id quaerat consequuntur aut quod, officia numquam tempore perspiciatis deleniti.</p>
        <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
        </div>
      </div>
      <div className="footer-content-center">
        <h2>COMPANY</h2>
        <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
        </ul>
      </div>
      <div className="footer-content-right">
        <h2>Get in Touch</h2>
        <ul>
            <li>+91 7804999536</li>
            <li>mayurra854@gmail.com</li>
        </ul>
      </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2024 @ Tomato.com - All right Reserved.
      </p>
    </div>
  )
}

export default Footer
