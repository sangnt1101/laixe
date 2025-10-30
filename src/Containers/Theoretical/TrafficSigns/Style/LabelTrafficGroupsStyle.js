import { StyleSheet } from 'react-native'

export default function ({ colors }) {
  return StyleSheet.create({
    viewLabel: {
      backgroundColor: colors.grey,
      height: 35,
      width: '100%',
      justifyContent: 'center',
      padding: 10,
      top: -1,
    },
    title: { fontSize: 17, fontWeight: 'bold' },
  })
}
