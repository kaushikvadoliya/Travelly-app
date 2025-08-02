import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import MainStask from './MainStask'

const AppNavigator = () => {
  return (
    <NavigationContainer>
        <MainStask/>
    </NavigationContainer>
  )
}

export default AppNavigator