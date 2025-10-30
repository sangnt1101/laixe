import { View, Dimensions } from 'react-native'
import React from 'react'
import * as Progress from 'react-native-progress'
import { useTheme } from '@/Theme'

const FullSpinner = ({ isLoading = false }) => {
  const { NavigationTheme } = useTheme()
  const { colors } = NavigationTheme

  if (isLoading) {
    return (
      <View
        style={{
          width: '100%',
          height: Dimensions.get('window').height,
          position: 'absolute',
          zIndex: 100,
          backgroundColor: colors.inputBackground,
          opacity: 0.5,
          flex: 1,
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'space-around',
          padding: 10,
        }}
      >
        {/* <ActivityIndicator size="large" color="grey" /> */}
        <Progress.CircleSnail
          color={[colors.darkGray, colors.green, 'red']}
          spinDuration={800}
          size={70}
          thickness={4}
        />
      </View>
    )
  } else {
    return <View />
  }
}

export default FullSpinner
