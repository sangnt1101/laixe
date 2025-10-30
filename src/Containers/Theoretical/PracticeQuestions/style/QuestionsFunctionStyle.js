import { StyleSheet } from 'react-native'

export default function ({ colors, width }) {
  return StyleSheet.create({
    touchableOpacity: {
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      paddingLeft: 16,
      paddingRight: 16,
      borderBottomColor: colors.grey,
      borderBottomWidth: 1,
      backgroundColor: colors.white,
      paddingTop: 10,
      paddingBottom: 10,
    },
    text: { flex: 1, fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
    textDes: {
      flex: 1,
      fontSize: 15,
      color: colors.darkGray,
      marginTop: 5,
      marginLeft: 10,
    },
  })
}
