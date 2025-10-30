import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import {
  HomeContainer,
  UserInfoContainer,
  TheoreticalContainer,
  StudentBooking,
  PracticeQuestionsContainer,
  ListExamQuestion,
  LessonAndTest,
  WebViewPage,
  TrafficSigns,
  StudentBookingManagement,
  TeacherBookingManagement,
  CarPractice,
  SearchColdPenalty,
  StudentManagement,
  SignInContainer,
  SignUpContainer,
  ForgotPasswordContainer,
  ResultTestScreen,
  TeacherLockTimeSlot,
  NotificationManager,
} from '@/Containers'
const Stack = createStackNavigator()

// @refresh reset
const MainNavigator = () => {
  return (
    <Stack.Navigator
      headerMode={'none'}
      screenOptions={{ gestureEnabled: false }}
    >
      <Stack.Screen name="Home" component={HomeContainer} />
      <Stack.Screen name="UserInfo" component={UserInfoContainer} />
      <Stack.Screen name="Theoretical" component={TheoreticalContainer} />
      <Stack.Screen name="StudentBooking" component={StudentBooking} />
      <Stack.Screen
        name="StudentBookingManagement"
        component={StudentBookingManagement}
      />
      <Stack.Screen
        name="TeacherBookingManagement"
        component={TeacherBookingManagement}
      />
      <Stack.Screen
        name="PracticeQuestions"
        component={PracticeQuestionsContainer}
      />
      <Stack.Screen name="ListExamQuestion" component={ListExamQuestion} />
      <Stack.Screen name="LessonAndTest" component={LessonAndTest} />
      <Stack.Screen name="WebViewPage" component={WebViewPage} />
      <Stack.Screen name="TrafficSigns" component={TrafficSigns} />
      <Stack.Screen name="CarPractice" component={CarPractice} />
      <Stack.Screen name="SearchColdPenalty" component={SearchColdPenalty} />
      <Stack.Screen name="StudentManagement" component={StudentManagement} />
      <Stack.Screen name="SignIn" component={SignInContainer} />
      <Stack.Screen name="SignUp" component={SignUpContainer} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordContainer} />
      <Stack.Screen name="ResultTestScreen" component={ResultTestScreen} />
      <Stack.Screen
        name="NotificationManager"
        component={NotificationManager}
      />
      <Stack.Screen
        name="TeacherLockTimeSlot"
        component={TeacherLockTimeSlot}
      />
    </Stack.Navigator>
  )
}

export default MainNavigator
