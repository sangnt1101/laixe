import React from 'react'
import {
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { useDispatch, useSelector } from 'react-redux'
import { back } from '@/Navigators/Root'
import CountDown from 'react-native-countdown-component'
import { ifIphoneX, getStatusBarHeight } from './IphoneXHelper'
import { RFValue } from 'react-native-responsive-fontsize'

const HeaderScreen = ({
  isShowBack = true,
  textContent = 'Title',
  isShowRightIcon = false,
  isCustomBack = false,
  rightIcon = 'cog',
  isShowCountDown = false,
  timeCountDown = 0,
  isRunCountDown = true,
  actionRightIcon = () => {},
  actionBack = () => {},
  actionFinishCountDown = () => {},
}) => {
  const { Common, Fonts, Gutters, Layout, darkMode, NavigationTheme } =
    useTheme()
  const { colors } = NavigationTheme
  const MyStatusBar = ({ backgroundColor, ...props }) => (
    <View style={{ height: getStatusBarHeight(true), backgroundColor }}>
      <StatusBar
        translucent
        backgroundColor={backgroundColor}
        barStyle={'light-content'}
      />
    </View>
  )
  const handleBack = () => {
    back()
  }
  const styles = StyleSheet.create({
    box: {
      shadowColor: colors.text,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.4,
      shadowRadius: 0,
      elevation: 1,
    },
    mainContainer: {
      paddingLeft: 0,
      paddingRight: 0,
      height: ifIphoneX() ? 20 : 50,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      flexDirection: 'row',
      backgroundColor: colors.primary,
    },
    statusBar: {
      height: getStatusBarHeight(true),
      backgroundColor: colors.primary,
    },
    backContent: {
      flexDirection: 'row',
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 50,
    },
    iconArrowBack: {
      marginLeft: 5,
      alignSelf: 'center',
      width: 30,
    },
    titleTxt: {
      fontSize: RFValue(20, 800),
      fontWeight: 'bold',
      paddingLeft: 10,
      color: colors.white,
      alignSelf: 'center',
    },
    functionicons: {
      flexDirection: 'row',
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: 50,
    },
  })

  return (
    <View style={styles.box}>
      {Platform.OS === 'ios' ? (
        <SafeAreaView backgroundColor={colors.primary} />
      ) : (
        <MyStatusBar
          backgroundColor={colors.primary}
          barStyle={darkMode ? 'dark-content' : 'light-content'}
        />
      )}
      <SafeAreaView>
        <View style={styles.mainContainer}>
          {isShowCountDown ? (
            <CountDown
              style={styles.titleTxt}
              until={timeCountDown}
              running={isRunCountDown}
              size={14}
              onFinish={() => {
                actionFinishCountDown()
              }}
              timeToShow={['M', 'S']}
              timeLabels={{ m: '', s: '' }}
            />
          ) : (
            <Text style={styles.titleTxt}>{textContent}</Text>
          )}

          {isShowBack && (
            <TouchableOpacity
              style={styles.backContent}
              onPress={() => {
                isCustomBack ? actionBack() : handleBack()
              }}
            >
              <Icons
                name={'chevron-left'}
                size={40}
                color={colors.white}
                style={styles.iconArrowBack}
              />
            </TouchableOpacity>
          )}
          {isShowRightIcon && (
            <TouchableOpacity
              style={styles.functionicons}
              onPress={() => actionRightIcon()}
            >
              <Icons
                name={rightIcon}
                size={28}
                color={colors.white}
                style={styles.iconArrowBack}
              />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </View>
  )
}

export default HeaderScreen
