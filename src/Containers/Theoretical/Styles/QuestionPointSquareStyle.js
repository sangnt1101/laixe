import { StyleSheet } from 'react-native'

export default function ({ Fonts, Layout, colors }) {
  return StyleSheet.create({
    container: {
      width: 9,
      height: undefined,
      aspectRatio: 1,
      borderWidth: 0.5,
      borderColor: colors.white,
      margin: 1,
    },
    contentView: {
      ...Layout.center,
      ...Layout.fullSize,
    },
  })
}
