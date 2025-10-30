import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  AppState,
} from 'react-native'
import { navigate } from '@/Navigators/Root'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import StudentBookingStyle from './Styles/StudentBookingStyle'
import SelectDateModal from './Components/SelectDateModal'
import {
  fnAlert,
  fnAlertYesNo,
  formatDate,
  checkValidDateTime,
  checkTimeOverHour,
  isCurrentDate,
  dateAddDay,
} from '@/Utils/common-utils'
import { setLoading } from '@/Store/Common/Common'
import HeaderScreen from '../../Components/HeaderScreen'
import TimeSlotModal from './Components/TimeSlotModal'
import { API } from '@/Services/APICommon'
import i18n from '../../Translations'

const StudentBooking = (route) => {
  const dispatch = useDispatch()
  const { navigation } = route
  const { t } = useTranslation()
  const { Layout, Fonts, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const userInfo = useSelector((state) => state.user.info)
  const styles = StudentBookingStyle({ Layout, Fonts, colors })
  const [date, setDate] = useState(new Date())
  const [openDate, setOpenDate] = useState(false)
  const [markedDates, setMarkedDates] = useState()
  const [openTimeSlot, setOpenTimtSlot] = useState(false)
  const [listTimeSlot, setListTimeSlot] = useState([])
  const [selectedTimeslot, setSelectedTimeslot] = useState(null)
  const appState = useRef(AppState.currentState)

  const myStateRef = React.useRef(date)

  const setCurentDateRef = (data) => {
    myStateRef.current = data
    setDate(data)
  }

  useEffect(() => {
    getListTimeSlot()
  }, [date])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      await getListTimeSlot()
    })

    return unsubscribe
  }, [date])

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        getListTimeSlot()
      }

      appState.current = nextAppState
    })

    return subscription
  }, [])

  async function checkDateBooking(date) {
    let message = checkValidDateTime(date)

    if (message != '') {
      fnAlert(message)
    } else {
      setCurentDateRef(date)
    }
  }

  async function filterTimeSlot(listTime) {
    var listTimeFilter = listTime

    var list = isCurrentDate(myStateRef.current) ? [] : listTimeFilter

    listTimeFilter.map((item) => {
      if (
        checkTimeOverHour(item.starttime) &&
        isCurrentDate(myStateRef.current)
      ) {
        console.log('item: ', item)
        list.push(item)
      }
    })

    setListTimeSlot(list)
  }

  async function getListTimeSlot() {
    let params = {
      date: formatDate(myStateRef.current, 'YYYY-MM-DD'),
    }
    dispatch(setLoading.action({ isLoading: true }))

    await API.getTimeSlot(params)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data) {
          if (res.data.data) {
            filterTimeSlot(res.data.data)
          } else {
            fnAlert(res.data.message)
          }
        } else {
          setListTimeSlot([])
        }
        setSelectedTimeslot(null)
      })
      .catch((error) => {
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(t('unknownError'))
      })
  }

  async function bookingTimeSlot() {
    if (selectedTimeslot) {
      fnAlertYesNo(
        t('booking.confirm_booking') +
          ' \n' +
          t('booking.date') +
          ' ' +
          formatDate(date, 'DD/MM/YYYY') +
          ' \n' +
          t('booking.timeslot') +
          ' ' +
          selectedTimeslot.order +
          ': ' +
          t('booking.from') +
          ' ' +
          selectedTimeslot.starttime +
          ' ' +
          t('booking.to') +
          ' ' +
          selectedTimeslot.endtime,
        async () => {
          let params = {
            timeslot: selectedTimeslot._id,
            date: formatDate(date, 'YYYY-MM-DD'),
          }
          dispatch(setLoading.action({ isLoading: true }))
          await API.studentBooking(params)
            .then((res) => {
              dispatch(setLoading.action({ isLoading: false }))
              if (res && res.data) {
                if (res.data.status) {
                  getListTimeSlot()
                  navigate('StudentBookingManagement')
                } else {
                  fnAlert(res.data.message)
                }
              } else {
                fnAlert(t('unknownError'))
              }
            })
            .catch((error) => {
              dispatch(setLoading.action({ isLoading: false }))
              fnAlert(t('unknownError'))
            })
        },
      )
    } else {
      fnAlert(t('booking.please_choose_all_data'))
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <HeaderScreen
        isShowBack={true}
        textContent={t('booking.title')}
      ></HeaderScreen>
      <SafeAreaView style={styles.safeAreaView}>
        <View style={styles.mainContainer}>
          <View style={styles.labelView}>
            <Icons name={'chevron-triple-down'} size={28} color={colors.red} />
            <Text style={styles.labelText}>{t('booking.choose_date')}</Text>
          </View>
          <TouchableOpacity
            style={styles.chooseDateButton}
            onPress={() => setOpenDate(true)}
          >
            <Text>
              {t('booking.date') + ' ' + formatDate(date, 'DD/MM/YYYY')}
            </Text>
          </TouchableOpacity>
          <View style={styles.labelView}>
            <Icons name={'chevron-triple-down'} size={28} color={colors.red} />
            <Text style={styles.labelText}>{t('booking.choose_timeslot')}</Text>
          </View>
          <TouchableOpacity
            style={styles.chooseDateButton}
            onPress={() => setOpenTimtSlot(true)}
          >
            <Text>
              {selectedTimeslot
                ? t('booking.timeslot') +
                  ' ' +
                  selectedTimeslot.order +
                  ': ' +
                  t('booking.from') +
                  ' ' +
                  selectedTimeslot.starttime +
                  ' ' +
                  t('booking.to') +
                  ' ' +
                  selectedTimeslot.endtime
                : t('booking.choose_timeslot_des')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.reservationButton}
            onPress={() => bookingTimeSlot()}
          >
            <Text style={styles.reservationButtonText}>
              {t('booking.reservations')}
            </Text>
          </TouchableOpacity>

          {openDate && (
            <SelectDateModal
              currentDate={date}
              minDate={new Date()}
              maxDate={dateAddDay(new Date(), 7)}
              callbackClosedModal={(selectedItem) => {
                setOpenDate(false)
                if (selectedItem) {
                  checkDateBooking(selectedItem)
                }
              }}
            />
          )}

          <TimeSlotModal
            modalDisplay={openTimeSlot}
            listData={listTimeSlot}
            callbackClosedModal={(selectedItem) => {
              setOpenTimtSlot(false)
              if (selectedItem) {
                setSelectedTimeslot(selectedItem)
              }
            }}
          />
        </View>
      </SafeAreaView>
    </View>
  )
}

export default StudentBooking
