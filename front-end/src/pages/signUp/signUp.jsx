import  './signUp.css';
import InputBox from '../../../components/input/input';
import Navbar from '../../../components/navbar/navbar';
import Button from '../../../components/button/button';

import nameImage from '../../assets/Profile_Image.svg'
import phoneImage from '../../assets/Phone_Image.svg'
import emailImage from '../../assets/Email_Image.svg'
import passwordImage from '../../assets/Password_Image.svg'

import { useState } from 'react';


export default function SignUpPage() {
  const [rememberName, setRememberName] = useState();
  const [rememberPhone, setRememberPhone] = useState();


  return (
    <div className='page-container'>
      <Navbar />
      <div className="signup-container">
        <div className="title-wrapper">Pregatit sa devii influencer IT?</div>
        
        <div className="inputs-wrapper">
          <InputBox text={'Full name'} image={nameImage} setter={setRememberName} />
          <InputBox text={'Telephone'} image={phoneImage} setter={setRememberPhone} />
          <InputBox text={'E-mail'} image={emailImage} />
          <InputBox text={'Password'} image={passwordImage} />
          <InputBox text={'Confirm Password'} image={passwordImage} />
          
          <Button text={'Press me'} styleType={'button-container'} />
        </div>
      </div>
    </div>
  )
}
