import React from 'react';
import { OtpInput } from 'react-native-otp-entry';
import { color } from '../../utils/color';

const Otp = () => {
  return (
    <OtpInput
      numberOfDigits={4}
      placeholder="*"
      type="numeric"
      focusColor={color.white}
      theme={{
        pinCodeTextStyle: {
          fontSize: 30,
        },
        pinCodeContainerStyle: {
          backgroundColor: color.white,
          width: '44%',
        },
        focusStickStyle: {
          borderBottomColor: color.black,
          borderBottomWidth: 30,
        },
        containerStyle: {
          width: '30%',
          gap: 10,
        },
      }}
    />
  );
};

export default Otp;
