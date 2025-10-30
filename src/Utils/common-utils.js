import { Platform, Dimensions, Alert } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import i18n from '../Translations'
import { navigateAndSimpleReset } from '@/Navigators/Root'
import moment from 'moment-timezone'
export const isAndroid = Platform.OS === 'android'
export const screenWidth = Dimensions.get('window').width
export const screenHeight = Dimensions.get('window').height

export const logger = (...content) => {
  if (__DEV__) {
    console.log(...content)
  }
}

export const getTokenFromRedux = () => {
  let objState = useSelector((state) => state)
  if (objState && objState.user && objState.user.token) {
    logger(objState.user.token)
    return objState.user.token
  } else {
    return ''
  }
}

export const fnAlert = (msg, onPress = () => {}) => {
  Alert.alert(
    '',
    msg,
    [
      {
        text: i18n.t('modalText.closed'),
        onPress: onPress,
      },
    ],
    { cancelable: false },
  )
}

export const fnAlertMultil = (msg, action) => {
  Alert.alert('', msg, action, { cancelable: false })
}

export const fnAlertYesNo = (
  msg,
  onPressYes = () => {},
  onPressNo = () => {},
) => {
  Alert.alert(
    '',
    msg,
    [
      {
        text: i18n.t('confirm'),
        onPress: onPressYes,
      },
      {
        text: i18n.t('cancel'),
        onPress: onPressNo,
      },
    ],
    { cancelable: false },
  )
}

export const formatDate = (date, format) => {
  return moment(date).format(format)
}

export const formatDateFromString = (date, oldFormat, newFormat) => {
  return moment(date, oldFormat).format(newFormat)
}

export const dateFromString = (dateStr, format) => {
  return moment(dateStr, format).toDate()
}

export const dateAddMonth = (dateStr, month) => {
  var time = moment(dateStr, 'DD-MM-YYYY')
  return time.add('months', month).toDate()
}

export const dateAddDay = (date, dayAdd) => {
  var time = moment(date)
  return time.add(dayAdd, 'days').toDate()
}

export const checkValidDateTime = (date) => {
  var time = moment(date)
  let startDay = moment().startOf('day')
  let endDay = moment().add(7, 'days').endOf('day')

  if (time.isBefore(startDay)) {
    return i18n.t('booking.time_before_current_date')
  } else if (time.isAfter(endDay)) {
    return i18n.t('booking.time_after_seven_date')
  }
  return ''
}

export const teacherCheckValidDateTime = (date) => {
  var time = moment(date)
  let startDay = moment().startOf('day')

  if (time.isBefore(startDay)) {
    return i18n.t('booking.time_before_current_date')
  }
  return ''
}

export const checkTimeOverHour = (hour) => {
  let timeCheck = moment(hour, 'HH:mm')
  let now = moment()
  if (timeCheck.diff(now, 'hours') >= 1) {
    return true
  } else {
    return false
  }
}

export const compareDate = (dateFrom, dateTo) => {
  var from = moment(dateFrom)
  var to = moment(dateTo)

  if (to.isBefore(from)) {
    return false
  }
  return true
}

export const isCurrentDate = (date) => {
  var time = moment(date).startOf('day')
  let startDay = moment().startOf('day')

  if (time.isSame(startDay)) {
    return true
  } else {
    return false
  }
}

export const compareTimeCurrent = (date) => {
  let time = moment(date).add(-1, 'hours')
  let current = moment()

  if (current.isAfter(time)) {
    return true
  } else {
    return false
  }
}

export const dateAdd = (date, type, number) => {
  var time = moment(date).tz('Asia/Ho_Chi_Minh')
  time.add(number, type)

  return time.toDate()
}

export const formatMoney = (
  amount,
  decimalCount = 0,
  decimal = '.',
  thousands = ',',
) => {
  try {
    decimalCount = Math.abs(decimalCount)
    decimalCount = isNaN(decimalCount) ? 2 : decimalCount

    const negativeSign = amount < 0 ? '-' : ''

    let i = parseInt(
      (amount = Math.abs(Number(amount) || 0).toFixed(decimalCount)),
    ).toString()
    let j = i.length > 3 ? i.length % 3 : 0

    return (
      negativeSign +
      (j ? i.substr(0, j) + thousands : '') +
      i.substr(j).replace(/(\d{3})(?=\d)/g, '$1' + thousands) +
      (decimalCount
        ? decimal +
          Math.abs(amount - i)
            .toFixed(decimalCount)
            .slice(2)
        : '')
    )
  } catch (e) {
    logger(e)
  }
}

export const mobilevalidate = (text) => {
  return /(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/.test(text)
}

export const randomCommentNeed = (commentNeed) => {
  let arrayComments = JSON.parse(commentNeed)
  return arrayComments[Math.floor(Math.random() * arrayComments.length)]
}
