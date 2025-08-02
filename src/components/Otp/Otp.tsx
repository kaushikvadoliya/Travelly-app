import React from 'react'
import { OtpInput } from 'react-native-otp-entry'

const Otp = () => {
  return (
     <OtpInput numberOfDigits={4} 
        placeholder='*' 
        type='numeric' 
        focusColor={'white'} 
        theme={{
          pinCodeTextStyle:{
            fontSize:30,
          },
          pinCodeContainerStyle:{
            backgroundColor:'white',
            width:'44%'
          },
          focusStickStyle:{
            borderBottomColor:'black',
            borderBottomWidth:30
          },
          containerStyle:{
            width:'30%',
            gap:10,
          }
        }}/>
  )
}

export default Otp