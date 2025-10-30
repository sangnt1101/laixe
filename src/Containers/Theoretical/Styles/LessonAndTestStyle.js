import { StyleSheet } from 'react-native'
import { RFValue } from 'react-native-responsive-fontsize'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },

    pagerView: {
      flex: 1,
    },

    minimapView: {
      backgroundColor: colors.primary,
      // borderTopColor: colors.black,
      // borderTopWidth: 0.5,
      flexDirection: 'row',
      padding: 5,
    },

    countDownContentView: {
      ...Layout.rowHCenter,
      ...Layout.justifyContentBetween,
      ...Layout.fill,
      marginLeft: 10,
    },

    countDownTxt: {
      fontSize: RFValue(16, 800),
      fontWeight: 'bold',
      color: colors.black,
      alignSelf: 'center',
    },

    countDownView: {
      paddingLeft: 10,
    },

    bottomView: {
      height: 60,
      backgroundColor: colors.primary,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    iconBottom: {
      width: '20%',
      alignItems: 'center',
      justifyContent: 'center',
      height: 60,
    },
    contentCenterBottomView: {
      // width: '66%',
      height: 60,
      alignItems: 'center',
      justifyContent: 'center',
    },

    textBottomView: {
      fontSize: 16,
      ...Fonts.textBold,
      color: colors.white,
    },
  })
}
