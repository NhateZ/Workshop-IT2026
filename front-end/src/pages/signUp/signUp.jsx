import  './signUp.css';
import InputBox from '../../../components/input/input';
import Navbar from '../../../components/navbar/navbar';

import nameImage from '../../assets/Profile_Image.svg'
import phoneImage from '../../assets/Phone_Image.svg'

import { useState } from 'react';


export default function SignUpPage() {
  const [rememberName, setRememberName] = useState();
  const [rememberPhone, setRememberPhone] = useState();


  return (
    <div className='page-container'>
      <Navbar />
      <div className="signup-container">
        
        <div className="inputs-wrapper">
          <InputBox text={'full name'} image={nameImage} setter={setRememberName} />
          <InputBox text={'phone number'} image={phoneImage} setter={setRememberPhone} />
        
        </div>
      </div>
    </div>
  )
}
