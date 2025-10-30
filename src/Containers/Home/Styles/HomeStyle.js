import { StyleSheet } from 'react-native'

export default function ({ Layout, colors, width, height }) {
  return StyleSheet.create({
    ViewHeaders: {
      width: width,
      height: 240,
      position: 'relative',
      backgroundColor: colors.opaleScent,
    },
    ViewAccount: {
      position: 'absolute',
      top: 50,
      left: 20,
      right: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    TextHello: {
      color: colors.white,
      fontSize: 21,
    },
    TextName: {
      fontSize: 25,
      fontWeight: 'bold',
    },
    TextStatus: {
      marginTop: 5,
      fontSize: 16,
      color: colors.white,
    },
    ImageAccount: {
      width: 60,
      height: 60,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: colors.black,
      backgroundColor: colors.white,
    },

    HeaderImage: {
      width: width + 80,
      marginLeft: -40,
      height: 240,
      borderBottomLeftRadius: 120,
      borderBottomRightRadius: 120,
    },
    TextAppName: {
      fontSize: 24,
      color: colors.white,
      fontWeight: 'bold',
    },
    TextViewAppName: {
      position: 'absolute',
      alignItems: 'center',
      top: 60,
      left: 20,
      right: 20,
    },
    ViewBackground: {
      backgroundColor: colors.opaleScent,
      paddingLeft: 10,
      paddingRight: 10,
      flex: 1,
    },
    ViewImagePosition: {
      top: 120,
      left: 20,
      right: 20,
      position: 'absolute',
      width: width - 40,
      aspectRatio: 2,
      borderRadius: 10,
      backgroundColor: colors.white,
      shadowColor: colors.black,
      shadowOffset: {
        width: -3,
        height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 10,
    },

    hotlineButton: {
      flexDirection: 'row',
      ...Layout.center,
      position: 'absolute',
      width: 60,
      height: 60,
      right: 20,
      backgroundColor: colors.red,
      borderRadius: 30,
      shadowColor: colors.darkGray,
      shadowOffset: {
        width: -1,
        height: 3,
      },
      shadowOpacity: 0.6,
      shadowRadius: 3,
      elevation: 2,
    },
    StyleSliderBox: {
      width: '100%',
      height: '100%',
      // resizeMode: 'contain',
      borderRadius: 10,
    },
    BottomView: {
      marginLeft: 10,
      marginRight: 10,
      marginTop: 20,
    },
    BottomSafeAreaView: {
      ...Layout.rowHCenter,
      ...Layout.justifyContentBetween,
      // padding: 10,
    },
    BottomButtonView: {
      height: 40,
      width: '45%',
      backgroundColor: colors.red,
      borderRadius: 20,
      ...Layout.center,
    },
    BottomButtonText: {
      color: colors.white,
      fontWeight: 'bold',
    },
  })
}
