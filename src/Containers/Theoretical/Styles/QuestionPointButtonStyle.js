import { StyleSheet } from 'react-native'

export default function ({ Fonts, Layout, colors, itemWidth }) {
  return StyleSheet.create({
    container: {
      width: itemWidth,
      height: itemWidth,
      padding: 10,
    },
    contentView: {
      borderRadius: (itemWidth - 20) / 2,
      ...Layout.center,
      ...Layout.fullSize,
    },
    numberText: {
      ...Fonts.textBold,
      color: colors.white,
      fontSize: 16,
    },
  })
}
