import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Text, TouchableOpacity, View, SafeAreaView } from 'react-native'
import { back } from '@/Navigators/Root'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import TeacherLockTimeSlotStyle from './Styles/TeacherLockTimeSlotStyle'
import {
  fnAlert,
  fnAlertYesNo,
  formatDate,
  teacherCheckValidDateTime,
  dateAdd,
} from '@/Utils/common-utils'
import { setLoading } from '@/Store/Common/Common'
import HeaderScreen from '../../Components/HeaderScreen'
import DatePicker from 'react-native-date-picker'
import { API } from '@/Services/APICommon'
import { FlatList } from 'react-native-gesture-handler'

const TeacherLockTimeSlot = (route) => {
  const dispatch = useDispatch()
  const { navigation } = route
  const { t } = useTranslation()
  const { Layout, Fonts, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = TeacherLockTimeSlotStyle({ Layout, Fonts, colors })
  const [date, setDate] = useState(dateAdd(new Date(), 'days', 1))
  const [openDate, setOpenDate] = useState(false)
  const [listTimeSlot, setListTimeSlot] = useState([])

  const [listLock, setListLock] = useState([])
  const [listUnLock, setListUnLock] = useState([])
  const [isLockAll, setIsLockAll] = useState(false)

  // console.log(date.toString())

  useEffect(() => {
    getListTimeSlot()
    if (listUnLock.length > 0) {
      setListUnLock([])
    }
    if (listLock.length > 0) {
      setListLock([])
    }
  }, [date])

  useEffect(() => {
    // console.log('listLock: ', listLock)
  }, [listLock])
  useEffect(() => {
    // console.log('listUnLock: ', listUnLock)
  }, [listUnLock])

  useEffect(() => {
    checkSelectAll()
  }, [listTimeSlot])

  async function checkSelectAll() {
    var total = 0
    var lock = 0
    for (let i = 0; i < listTimeSlot.length; i++) {
      if (listTimeSlot[i].status != 1) {
        total += 1
        if (listTimeSlot[i].status == 2) {
          lock += 1
        }
      }
    }
    // console.log(total)

    if (lock == total) {
      setIsLockAll(true)
    } else {
      setIsLockAll(false)
    }
  }

  async function checkDateBooking(date) {
    let message = teacherCheckValidDateTime(date)

    if (message != '') {
      fnAlert(message)
    } else {
      setDate(date)
    }
  }

  async function selectAllDataLock() {
    var listLockTerm = []
    var listUnlockTerm = []
    var dataChange = [...listTimeSlot]
    if (isLockAll) {
      for (let i = 0; i < listTimeSlot.length; i++) {
        if (listTimeSlot[i].status != 1) {
          listUnlockTerm.push(listTimeSlot[i]._id)
          dataChange[i].status = 0
        }
      }
    } else {
      for (let i = 0; i < listTimeSlot.length; i++) {
        if (listTimeSlot[i].status != 1) {
          listLockTerm.push(listTimeSlot[i]._id)
          dataChange[i].status = 2
        }
      }
    }

    setIsLockAll(!isLockAll)
    setListLock(listLockTerm)
    setListUnLock(listUnlockTerm)
    setListTimeSlot(dataChange)
  }

  async function getListTimeSlot() {
    let params = {
      date: formatDate(date, 'YYYY-MM-DD'),
    }
    dispatch(setLoading.action({ isLoading: true }))

    await API.getTimeSlotTeacher(params)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data) {
          if (res.data.data) {
            // console.log(res.data.data)
            setListTimeSlot(res.data.data)
          } else {
            fnAlert(res.data.message)
          }
        } else {
          setListTimeSlot([])
        }
      })
      .catch((error) => {
        // console.log(error)
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(t('unknownError'))
      })
  }

  async function updateInfo() {
    let lock = await lockTimeSlot()
    let unlock = await unlockTimeSlot()

    if (lock && unlock) {
      fnAlert('Cập nhật thông tin thành công')
    }

    await getListTimeSlot()
  }

  async function lockTimeSlot() {
    var isSuccess = true
    let params = {
      date: formatDate(date, 'YYYY-MM-DD'),
      timeslot: listLock,
    }
    dispatch(setLoading.action({ isLoading: true }))

    await API.lockTimeSlot(params)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data) {
          if (!res.data.status) {
            isSuccess = false
            fnAlert(res.data.message)
          }
        }
      })
      .catch((error) => {
        // console.log(error)
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(t('unknownError'))
      })

    return isSuccess
  }

  async function unlockTimeSlot() {
    var isSuccess = true
    let params = {
      date: formatDate(date, 'YYYY-MM-DD'),
      timeslot: listUnLock,
    }
    dispatch(setLoading.action({ isLoading: true }))

    await API.unlockTimeSlot(params)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data) {
          if (!res.data.status) {
            isSuccess = false
            fnAlert(res.data.message)
          }
        }
      })
      .catch((error) => {
        // console.log(error)
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(t('unknownError'))
      })
    return isSuccess
  }

  async function setDataLock(item, index) {
    if (item.status != 1) {
      var dataChange = [...listTimeSlot]
      var tmpLock = [...listLock]
      var tmpUnlock = [...listUnLock]

      if (item.status == 0) {
        dataChange[index].status = 2
        tmpLock.push(item._id)
        setListLock(tmpLock)
        setListUnLock(tmpUnlock.filter((it) => it !== item._id))
      } else {
        dataChange[index].status = 0
        tmpUnlock.push(item._id)
        setListUnLock(tmpUnlock)
        setListLock(tmpLock.filter((it) => it !== item._id))
      }
      setListTimeSlot(dataChange)
    }
  }

  function getColorStatus(item) {
    if (item.status == 0) {
      return colors.darkGreen
    } else if (item.status == 1) {
      return colors.darkGray
    } else {
      return colors.red
    }
  }

  const renderItem = (item, index) => {
    return (
      <View>
        <TouchableOpacity
          style={styles.timeslotItemView}
          onPress={() => {
            setDataLock(item, index)
          }}
        >
          <View
            style={{
              width: 20,
              height: 20,
              borderWidth: 1,
              borderRadius: 5,
              marginRight: 10,
              backgroundColor: getColorStatus(item),
            }}
          ></View>
          <Text>
            {t('booking.timeslot') +
              ' ' +
              item.order +
              ': ' +
              t('booking.from') +
              ' ' +
              item.starttime +
              ' ' +
              t('booking.to') +
              ' ' +
              item.endtime}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <HeaderScreen
        isShowBack={true}
        textContent={t('unlock.title')}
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
          <View>
            <TouchableOpacity
              style={styles.timeslotItemView}
              onPress={() => {
                selectAllDataLock()
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderWidth: 1,
                  borderRadius: 5,
                  marginRight: 10,
                  backgroundColor: !isLockAll ? colors.darkGreen : colors.red,
                }}
              ></View>
              <Text>{'Chọn tất cả'}</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={listTimeSlot}
            keyExtractor={(item, index) => index.toString()}
            horizontal={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => renderItem(item, index)}
          />

          <TouchableOpacity
            style={styles.reservationButton}
            onPress={() => updateInfo()}
          >
            <Text style={styles.reservationButtonText}>
              {t('unlock.update')}
            </Text>
          </TouchableOpacity>

          <DatePicker
            modal
            open={openDate}
            date={date}
            mode="date"
            locale="vi-VN"
            title={t('booking.choose_date')}
            timeZoneOffsetInMinutes={7 * 60}
            onConfirm={(date) => {
              setOpenDate(false)
              checkDateBooking(date)
            }}
            onCancel={() => {
              setOpenDate(false)
            }}
            confirmText={t('booking.confirm_text')}
            cancelText={t('booking.close_text')}
          />
        </View>
      </SafeAreaView>
    </View>
  )
}

export default TeacherLockTimeSlot
