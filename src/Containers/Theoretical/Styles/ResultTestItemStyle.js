import { StyleSheet } from 'react-native'

export default function ({ Fonts, Layout, colors }) {
  return StyleSheet.create({
    container: {
      width: '20%',
      height: undefined,
      aspectRatio: 1,
      padding: 5,
    },
    contentView: {
      ...Layout.center,
      ...Layout.fullSize,
      borderRadius: 8,
    },
  })
}
