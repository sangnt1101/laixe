import React from 'react'
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import QuestionsFunctionStyle from '../style/QuestionsFunctionStyle'

const QuestionsFunction = ({ data, functionClick }) => {
  const { NavigationTheme } = useTheme()
  const { width } = Dimensions.get('window')
  const { colors } = NavigationTheme
  const styles = QuestionsFunctionStyle({ colors, width })
  const handleClick = () => {
    functionClick(data.type)
  }
  return (
    <View>
      <TouchableOpacity style={styles.touchableOpacity} onPress={handleClick}>
        <Icons
          name={data.nameIcon}
          size={data.size ? data.size : 36}
          color={data.color}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.text}>{data.title}</Text>
          <Text style={styles.textDes}>
            {'Gồm ' +
              data.data.length +
              ' câu hỏi' +
              (data.des ? ' về ' + data.des.toLowerCase() : '')}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default QuestionsFunction
