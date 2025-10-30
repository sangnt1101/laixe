import { StyleSheet } from 'react-native'

export default function ({ colors }) {
  return StyleSheet.create({
    strikeThrough: {
      backgroundColor: colors.greyish,
      height: 1,
      width: '100%',
      marginLeft: '7%',
    },
  })
}
