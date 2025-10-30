import { StyleSheet } from 'react-native'

export default function ({ colors, Layout }) {
  return StyleSheet.create({
    viewOneTrafficSigns: {
      width: '100%',
      ...Layout.rowHCenter,
      padding: 10,
    },
    image: {
      width: '30%',
      height: undefined,
      aspectRatio: 1,
    },
    textNameImage: {
      fontSize: 18,
      color: colors.primary,
      fontWeight: 'bold',
    },
    textTitle: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    textContent: {
      fontSize: 15,
    },
  })
}
