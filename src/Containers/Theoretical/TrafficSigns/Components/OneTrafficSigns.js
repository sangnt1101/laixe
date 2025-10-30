import React from 'react'
import { Text, View, Image, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import OneTrafficSignsStyle from '../Style/OneTrafficSignsStyle'

const OneTrafficSigns = ({ nameImage, titleImage, content }) => {
  const { width, height } = Dimensions.get('window')
  const { NavigationTheme, Images, Layout } = useTheme()
  const { colors } = NavigationTheme
  const styles = OneTrafficSignsStyle({ colors, Layout })
  return (
    <View>
      <View style={styles.viewOneTrafficSigns}>
        <Image
          style={styles.image}
          resizeMode="contain"
          source={Images[`img_${nameImage}`]}
        ></Image>
        <View style={{ flex: 7, marginLeft: 10 }}>
          <Text style={styles.textNameImage}>
            {nameImage.replace(/_/g, '.')}
          </Text>
          <Text style={styles.textTitle}>{titleImage}</Text>
          <Text style={styles.textContent}>{content}</Text>
        </View>
      </View>
    </View>
  )
}

export default OneTrafficSigns
