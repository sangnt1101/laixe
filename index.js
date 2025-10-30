/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';
import codePush from 'react-native-code-push';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {});

const codePushOptions = {
  checkFrequency: codePush.CheckFrequency.ON_APP_RESUME,
  installMode: codePush.InstallMode.IMMEDIATE,
};

codePush.sync(codePushOptions);

AppRegistry.registerComponent(appName, () => codePush(codePushOptions)(App));
