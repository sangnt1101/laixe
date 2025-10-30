import { ActivityIndicator, StyleSheet, View, Dimensions } from 'react-native'
import React, { Component } from 'react'
import * as Progress from 'react-native-progress'
import Colors from '../Theme/Colors'

export default class SmallSpinner extends Component {
  render() {
    const { color, size, isLoading, style } = this.props
    if (isLoading) {
      return (
        <View style={[styles.container, style]}>
          <Progress.CircleSnail
            color={color || ['green', Colors.b200, 'red']}
            spinDuration={800}
            size={size || 35}
            thickness={2}
          />
        </View>
      )
    } else {
      return <View />
    }
  }
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
})
