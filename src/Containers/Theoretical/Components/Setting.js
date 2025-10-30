import React, { useState } from 'react'
import { Modal, Text, View, TouchableOpacity, Dimensions } from 'react-native'
import SettingStyle from '../Styles/SettingStyle'
import { useTheme } from '@/Theme'
import RadioForm, {
  RadioButton,
  RadioButtonInput,
  RadioButtonLabel,
} from 'react-native-simple-radio-button'
import i18n from '../../../Translations'

const Setting = ({ setDataRank, indexSelected, dataRadioButton }) => {
  const { width, height } = Dimensions.get('window')
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const [selectedItem, setSelectedItem] = useState(indexSelected)
  const { colors } = NavigationTheme
  const styles = SettingStyle({ colors, width, height })

  return (
    <Modal animationType="fade" transparent={true} visible={true}>
      <View style={styles.ViewModalFullScreen}>
        <View style={styles.SettingTopics}>
          <Text style={styles.Title}>
            {i18n.t('theoretical.setting.title')}
          </Text>
          <RadioForm animation={true} style={styles.RadioForm}>
            {dataRadioButton.map((obj, i) => (
              <RadioButton
                labelHorizontal={true}
                key={i}
                wrapStyle={styles.RadioButton}
              >
                <RadioButtonInput
                  obj={obj}
                  index={i}
                  isSelected={selectedItem === i}
                  borderWidth={1}
                  buttonInnerColor={colors.red}
                  buttonInnerColor={colors.red}
                  buttonOuterColor={colors.darkGray}
                  buttonStyle={styles.RadioButtonInput}
                  buttonSize={20}
                  buttonOuterSize={20}
                  onPress={() => {
                    setSelectedItem(i)
                  }}
                />
                <RadioButtonLabel
                  obj={obj}
                  index={i}
                  labelHorizontal={true}
                  labelStyle={[
                    styles.RadioButtonLabel,
                    {
                      color: selectedItem === i ? colors.red : colors.darkGray,
                    },
                  ]}
                  onPress={() => {
                    setSelectedItem(i)
                  }}
                />
              </RadioButton>
            ))}
          </RadioForm>
          <TouchableOpacity
            style={styles.TouchableOpacity}
            onPress={() => {
              setDataRank(selectedItem)
            }}
          >
            <Text style={styles.Text}>
              {i18n.t('theoretical.setting.confirm')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export default Setting
