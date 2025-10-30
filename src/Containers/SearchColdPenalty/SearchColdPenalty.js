import React, { useState, useEffect } from 'react'
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native'
import HeaderScreen from '../../Components/HeaderScreen'
import { useTheme } from '@/Theme'
import DropDownPicker from 'react-native-dropdown-picker'
import SearchColdPenaltyStyle from './style/SearchColdPenaltyStyle'
import { API } from '../../Services/APICommon'
import ShowSearchColdPenalty from './Components/ShowSearchColdPenalty'
import { fnAlert } from '../../Utils/common-utils'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import i18n from '../../Translations'
import { back } from '@/Navigators/Root'
import { setLoading } from '@/Store/Common/Common'
import { useDispatch } from 'react-redux'

const SearchColdPenalty = () => {
  const { Files, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const dispatch = useDispatch()
  const styles = SearchColdPenaltyStyle({ colors })
  const [base64Image, setBase64Image] = useState('')
  const [cookie, setCookie] = useState('')
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('1')
  const [items, setItems] = useState([
    { label: 'Ô tô', value: '1' },
    { label: 'Xe máy', value: '2' },
    { label: 'Xe đạp điện', value: '3' },
  ])
  const [vehicleRegistrationPlate, setVehicleRegistrationPlate] = useState('')
  const [showSearchColdPenalty, setShowSearchColdPenalty] = useState(false)
  const [dataColdPenalty, setDataColdPenalty] = useState([])
  const [captcha, setCaptcha] = useState('')

  useEffect(() => {
    getCaptcha()
  }, [])

  const getCaptcha = async () => {
    await API.getCaptcha()
      .then((res) => {
        if (res && res.data && res.data.img && res.data.cookie) {
          setCookie(res.data.cookie)
          setBase64Image(res.data.img)
        } else {
          fnAlert(i18n.t('unknownError'), () => {
            back()
          })
        }
      })
      .catch((error) => {
        fnAlert(i18n.t('unknownError'), () => {
          back()
        })
      })
  }

  const searchColdPenalty = async () => {
    if (captcha.length < 6) {
      fnAlert(i18n.t('searchColdPenalty.captcha_error'))
      return
    }
    if (!vehicleRegistrationPlate) {
      fnAlert(i18n.t('searchColdPenalty.not_blank_vehicle_registration_plate'))
      return
    }
    dispatch(setLoading.action({ isLoading: true }))
    const body = new FormData()
    body.append('BienKS', vehicleRegistrationPlate.replace(/(\s|\.|-|,)/g, ''))
    body.append('Xe', value)
    body.append('captcha', captcha.toLowerCase())
    body.append('cookie_captcha', cookie)
    await API.searchColdPenalty(body)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data && res.data.items && res.data.items.length > 0) {
          setDataColdPenalty(res.data.items)
          setShowSearchColdPenalty(true)
        } else if (res && res.data && res.data.message) {
          fnAlert(res.data.message)
        } else {
          fnAlert(i18n.t('searchColdPenalty.captcha_error'))
        }
      })
      .catch((error) => {
        // console.log(error)
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(i18n.t('unknownError'))
      })

    await getCaptcha()
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.opaleScent}}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('searchColdPenalty.titleColdPenalty')}
      />
      <View style={{ alignItems: 'center', marginTop: 30 }}>
        {showSearchColdPenalty && (
          <ShowSearchColdPenalty
            items={dataColdPenalty}
            setShowSearchColdPenalty={setShowSearchColdPenalty}
          />
        )}

        <View style={styles.marginElement}>
          <Text style={styles.text}>
            {i18n.t('searchColdPenalty.type_vehicle')}
          </Text>
          <DropDownPicker
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            style={styles.dropDown}
            containerStyle={{
              height: 40,
            }}
          />
        </View>
        <View style={styles.marginElement}>
          <Text style={styles.text}>
            {i18n.t('searchColdPenalty.input_vehicle_registration_plate')}
          </Text>
          <TextInput
            value={vehicleRegistrationPlate}
            onChangeText={(text) => {
              setVehicleRegistrationPlate(text)
            }}
            style={styles.vehicleRegistrationPlate}
            placeholder={i18n.t(
              'searchColdPenalty.placeholder_vehicle_registration_plate',
            )}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            ...styles.marginElement,
          }}
        >
          {base64Image ? (
            <Image style={styles.imageCaptcha} source={{ uri: base64Image }} />
          ) : (
            <Icons
              name="sync"
              size={30}
              style={styles.imageCaptcha}
              color={colors.grey}
            />
          )}
          <TextInput
            value={captcha}
            onChangeText={(text) => {
              setCaptcha(text)
            }}
            style={styles.textInputCaptcha}
            placeholder={i18n.t('searchColdPenalty.placeholder_input_captcha')}
          ></TextInput>
        </View>
        <TouchableOpacity style={styles.search} onPress={searchColdPenalty}>
          <Text style={styles.textSearch}>
            {i18n.t('searchColdPenalty.search')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default SearchColdPenalty
