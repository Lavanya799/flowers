import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';
const Home = () => {
  const navigate=useNavigate();
  const navigateToShop = () => {
 navigate('/gallery')
  }
  return(
  <>
 <div className='home_container'>
  <h1>welcome to <i>Flower</i> Shop</h1>
  <p>Discover the beauty of flowers with our premium selection.</p>
  <button onClick={()=>navigateToShop('./gallery')}>Shop Now</button>
 </div>
 </>
  )
};

export default Home
