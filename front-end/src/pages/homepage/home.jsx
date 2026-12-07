import  './home.css';
import Navbar from '../../../components/navbar/navbar';

import BackgroundIMG from '../../assets/background-image.svg'

import { useState } from 'react';


export default function SignUpPage() {
  const [rememberName, setRememberName] = useState();
  const [rememberPhone, setRememberPhone] = useState();


  return (
    <div className='page-container'>
        <Navbar />

            <img src={BackgroundIMG} className="imagebk" />

        <div className="title-wrapper">Bine ai venit la platforma de vloguri a<br /> departamentului de IT!</div>
        
    </div>
  )
}
