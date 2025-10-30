import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import {
  SignInContainer,
  SignUpContainer,
  ForgotPasswordContainer,
} from '@/Containers'

const Stack = createStackNavigator()

// @refresh reset
const NotAuthNavigator = () => {
  return (
    <Stack.Navigator headerMode={'none'}>
      <Stack.Screen name="SignIn" component={SignInContainer} />
      <Stack.Screen name="SignUp" component={SignUpContainer} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordContainer} />
    </Stack.Navigator>
  )
}

export default NotAuthNavigator
