import React, {useEffect, useState} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {StartupScreen} from '@/Containers';
import {useDispatch, useSelector} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {navigationRef} from '@/Navigators/Root';
import {StatusBar, View} from 'react-native';
import {useTheme} from '../Theme';
import FullSpinner from '../Components/FullSpinner';
import SQLite from 'react-native-sqlite-storage';
import messaging from '@react-native-firebase/messaging';
import {fnAlert} from '@/Utils/common-utils';
import {LocaleConfig} from 'react-native-calendars';
import {increaseNotificationUnread} from '@/Store/Setting/Setting';

SQLite.enablePromise(true);

const Stack = createStackNavigator();

let MainNavigator;
let NotAuthNavigator;

//calendar
LocaleConfig.locales.vi = {
  // formatAccessibilityLabel: "dddd d 'of' MMMM 'of' yyyy",
  monthNames: [
    'Tháng 1',
    'Tháng 2',
    'Tháng 3',
    'Tháng 4',
    'Tháng 5',
    'Tháng 6',
    'Tháng 7',
    'Tháng 8',
    'Tháng 9',
    'Tháng 10',
    'Tháng 11',
    'Tháng 12',
  ],
  monthNamesShort: [
    'Th. 1',
    'Th. 2',
    'Th. 3',
    'Th. 4',
    'Th. 5',
    'Th. 6',
    'Th. 7',
    'Th. 8',
    'Th. 9',
    'Th. 10',
    'Th. 11',
    'Th. 12',
  ],
  dayNames: ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'],
  dayNamesShort: ['C.N', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'],
};
LocaleConfig.defaultLocale = 'vi';

// @refresh reset
const ApplicationNavigator = () => {
  const {Layout, darkMode, NavigationTheme} = useTheme();
  const {colors} = NavigationTheme;
  const [isApplicationLoaded, setIsApplicationLoaded] = useState(false);
  const applicationIsLoading = useSelector(state => state.loading);
  const userInfo = useSelector(state => state.user.item);
  const isLoading = useSelector(state => state.common.isLoading);

  const dispatch = useDispatch();

  useEffect(() => {
    if (!applicationIsLoading) {
      MainNavigator = require('@/Navigators/Main').default;
      NotAuthNavigator = require('@/Navigators/NotAuth').default;
      setIsApplicationLoaded(true);
    }
  }, [applicationIsLoading, userInfo]);

  // on destroy needed to be able to reset when app close in background (Android)
  useEffect(
    () => () => {
      setIsApplicationLoaded(false);
      MainNavigator = null;
    },
    [],
  );

  useEffect(() => {
    requestUserPermission();
  }, []);

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      if (
        remoteMessage &&
        remoteMessage.notification &&
        remoteMessage.notification.body
      ) {
        dispatch(increaseNotificationUnread.action());
        fnAlert(remoteMessage.notification.body);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    messaging()
      .getInitialNotification()
      .then(notificationOpen => {
        if (notificationOpen) {
          dispatch(increaseNotificationUnread.action());
        }
      });
  }, [dispatch]);

  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      // console.log('Authorization status:', authStatus)
    }

    messaging().setBackgroundMessageHandler(async remoteMessage => {
      // console.log('Message handled in the background!', remoteMessage)
    });
  }

  return (
    <View style={[Layout.fill, {backgroundColor: colors.card}]}>
      <NavigationContainer theme={NavigationTheme} ref={navigationRef}>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle={'light-content'}
        />
        <Stack.Navigator headerMode={'none'}>
          <Stack.Screen name="Startup" component={StartupScreen} />
          {isApplicationLoaded && MainNavigator != null && (
            <Stack.Screen
              name="Main"
              component={MainNavigator}
              options={{
                animationEnabled: true,
              }}
            />
          )}
          {isApplicationLoaded && NotAuthNavigator != null && (
            <Stack.Screen
              name="NotAuth"
              component={NotAuthNavigator}
              options={{
                animationEnabled: true,
              }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <FullSpinner isLoading={isLoading} />
    </View>
  );
};

export default ApplicationNavigator;
