import {useTheme} from '@/Theme';
import {useDispatch, useSelector} from 'react-redux';
import React, {useEffect, useState, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  AppState,
  Image,
  Linking,
} from 'react-native';
import TeacherBookingManagementStyle from './Styles/TeacherBookingManagementStyle';
import {navigate} from '@/Navigators/Root';
import {
  fnAlert,
  fnAlertYesNo,
  formatDate,
  dateFromString,
  dateAdd,
  compareDate,
  compareTimeCurrent,
} from '@/Utils/common-utils';
import HistoryBookingModal from './Components/HistoryBookingModal';
import DatePicker from 'react-native-date-picker';
import {setLoading} from '@/Store/Common/Common';
import HeaderScreen from '../../Components/HeaderScreen';
import {API} from '@/Services/APICommon';
import {FlatList} from 'react-native-gesture-handler';

const TeacherBookingManagement = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {Layout, Fonts, Images, NavigationTheme} = useTheme();
  const {colors} = NavigationTheme;
  const userInfo = useSelector(state => state.user.info);
  const styles = TeacherBookingManagementStyle({Layout, Fonts, colors});
  const [dataBooking, setDataBooking] = useState();
  const [listBooking, setListBooking] = useState([]);
  const [dateFrom, setDateFrom] = useState(dateAdd(new Date(), 'days', -1));
  const [dateTo, setDateTo] = useState(dateAdd(new Date(), 'days', 2));
  const [openDate, setOpenDate] = useState(false);
  const [isFromDate, setIsFromdate] = useState(false);
  const appState = useRef(AppState.currentState);
  const [listCurrentHistory, setListCurrentHistory] = useState([]);
  const [isShowHistory, setShowHistory] = useState(false);

  const dateFromRef = React.useRef(dateFrom);
  const dateToRef = React.useRef(dateTo);

  useEffect(() => {
    getListBooking();
  }, [dateTo, dateFrom]);

  useEffect(() => {
    var subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  const handleAppStateChange = async nextAppState => {
    if (appState.current != nextAppState) {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // console.log('#######App has come to the foreground!########')
        await getListBooking();
      }
      appState.current = nextAppState;
    }
  };

  const setDateToRef = data => {
    dateToRef.current = data;
    setDateTo(data);
  };
  const setDateFromRef = data => {
    dateFromRef.current = data;
    setDateFrom(data);
  };

  useEffect(() => {
    if (dataBooking && dataBooking.items) {
      setListBooking(dataBooking.items.reverse());
    }
  }, [dataBooking]);

  function updateTimeSearch(date) {
    if (isFromDate) {
      if (!compareDate(date, dateTo)) {
        fnAlert('Ngày kết thúc không thể trước ngày bắt đầu');
        return;
      }
      setDateFromRef(date);
    } else {
      if (!compareDate(dateFrom, date)) {
        fnAlert('Ngày kết thúc không thể trước ngày bắt đầu');
        return;
      }
      setDateToRef(date);
    }
  }

  async function getListBooking() {
    dispatch(setLoading.action({isLoading: true}));

    await API.getListTeacherBooking({
      from: formatDate(dateFromRef.current, 'YYYY-MM-DD'),
      to: formatDate(dateToRef.current, 'YYYY-MM-DD'),
    })
      .then(res => {
        dispatch(setLoading.action({isLoading: false}));
        if (res && res.data) {
          if (res.data.data) {
            setDataBooking(res.data.data);
          } else {
            fnAlert(res.data.message);
          }
        } else {
          fnAlert(t('unknownError'));
        }
      })
      .catch(error => {
        // console.log(error)
        dispatch(setLoading.action({isLoading: false}));
        fnAlert(t('unknownError'));
      });
  }

  async function changeStatusBooking(item, status) {
    fnAlertYesNo(
      (status == 2 ? t('booking.confirm_cancel') : t('booking.confirm_order')) +
        ' \n' +
        t('booking.date') +
        ' ' +
        formatDate(item.date, 'DD/MM/YYYY') +
        ' \n' +
        t('booking.timeslot') +
        ' ' +
        item.timeslot[0].order +
        ': ' +
        t('booking.from') +
        ' ' +
        item.timeslot[0].starttime +
        ' ' +
        t('booking.to') +
        ' ' +
        item.timeslot[0].endtime,
      async () => {
        dispatch(setLoading.action({isLoading: true}));

        let params = {
          id: item._id,
          status: status,
        };

        await API.teacherBookingAction(params)
          .then(async res => {
            dispatch(setLoading.action({isLoading: false}));
            if (res && res.data) {
              if (res.data.status) {
                fnAlert(t('booking.action_success'));
                await getListBooking();
              } else {
                fnAlert(res.data.message);
              }
            } else {
              fnAlert(t('unknownError'));
            }
          })
          .catch(error => {
            // console.log(error)
            dispatch(setLoading.action({isLoading: false}));
            fnAlert(t('unknownError'));
          });
      },
    );
  }

  function getStatusName(status) {
    switch (status.toString()) {
      case '1':
        return 'Đang chờ';
      case '2':
        return 'Giáo viên đã huỷ';
      case '3':
        return 'Học viên đã huỷ';
      case '4':
        return 'Xác nhận';
      case '5':
        return 'Đã hoàn thành';
      default:
        return '';
    }
  }

  function getStatusColor(status) {
    switch (status.toString()) {
      case '1':
        return colors.darkGray;
      case '2':
      case '3':
        return colors.red;
      case '4':
      case '5':
        return colors.darkGreen;
      default:
        return colors.darkGray;
    }
  }

  function getDateWithFormat(dateStr) {
    let date = dateFromString(dateStr, 'YYYY-MM-DD');
    return formatDate(date, 'DD/MM/YYYY');
  }

  const renderItem = item => {
    return (
      <TouchableOpacity
        onPress={() => {
          setListCurrentHistory(item.history_booking);
          setShowHistory(true);
        }}
        style={styles.itemContainer}>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>{t('Học viên') + ':'}</Text>
          <Text style={styles.itemContentView}>{item.fullname}</Text>
        </View>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>{t('SDT') + ':'}</Text>
          <Text
            style={styles.itemContentView}
            onPress={() => {
              Linking.openURL('tel:' + item.phone);
            }}>
            {item.phone}
          </Text>
        </View>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>{t('Khóa học') + ':'}</Text>
          <Text style={styles.itemContentView}>{item.course}</Text>
        </View>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>{t('booking.date') + ':'}</Text>
          <Text style={styles.itemContentView}>
            {getDateWithFormat(item.date)}
          </Text>
        </View>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>
            {t('booking.timeFrame') + ':'}
          </Text>
          <Text style={styles.itemContentView}>
            {item.timeslot[0]
              ? t('booking.timeslot') +
                ' ' +
                item.timeslot[0].order +
                ': ' +
                t('booking.from') +
                ' ' +
                item.timeslot[0].starttime +
                ' ' +
                t('booking.to') +
                ' ' +
                item.timeslot[0].endtime
              : ''}
          </Text>
        </View>
        <View style={styles.itemTitleView}>
          <Text style={styles.itemTitleText}>{t('booking.status') + ':'}</Text>
          <Text
            style={[
              styles.itemContentView,
              {color: getStatusColor(item.status)},
            ]}>
            {getStatusName(item.status)}
          </Text>
        </View>
        <View style={styles.buttonView}>
          {item.status != 5 &&
            item.status != 2 &&
            item.status != 3 &&
            !compareTimeCurrent(
              item.date + ' ' + item.timeslot[0].starttime,
            ) && (
              <TouchableOpacity
                style={styles.cancelButtonView}
                onPress={() => {
                  changeStatusBooking(item, 2);
                }}>
                <Text style={styles.cancelButtonText}>{t('cancel')}</Text>
              </TouchableOpacity>
            )}
          {item.status == 1 &&
            !compareTimeCurrent(
              item.date + ' ' + item.timeslot[0].starttime,
            ) && (
              <TouchableOpacity
                style={styles.confirmButtonView}
                onPress={() => {
                  changeStatusBooking(item, 4);
                }}>
                <Text style={styles.cancelButtonText}>{t('confirm')}</Text>
              </TouchableOpacity>
            )}
        </View>
      </TouchableOpacity>
    );
  };

  const settingTimeSlot = () => {
    navigate('TeacherLockTimeSlot');
  };

  return (
    <View style={{flex: 1}}>
      <HeaderScreen
        isShowBack={true}
        textContent={t('booking.teacher_booking_management')}
        isShowRightIcon={true}
        actionRightIcon={settingTimeSlot}></HeaderScreen>
      <SafeAreaView style={styles.safeAreaView}>
        {dataBooking && (
          <View style={styles.mainContainer}>
            <View style={{...Layout.rowHCenter, marginBottom: 10}}>
              <Image style={styles.imageAccount} source={Images.userDefault} />
              <View style={{...Layout.column, marginLeft: 10}}>
                <View style={{...Layout.row}}>
                  <Text style={styles.itemTitleText}>
                    {t('booking.teacher')}
                  </Text>
                  <Text style={styles.itemContentHeader}>
                    {userInfo.fullname}
                  </Text>
                </View>
                <View style={{...Layout.row}}>
                  <Text style={styles.itemTitleText}>
                    {t('booking.phone_number')}
                  </Text>
                  <Text style={styles.itemContentHeader}>{userInfo.phone}</Text>
                </View>
                <View style={{...Layout.row}}>
                  <Text style={styles.itemTitleText}>{t('booking.grade')}</Text>
                  <Text style={styles.itemContentHeader}></Text>
                </View>
              </View>
            </View>
            {/* <Text style={styles.statusText}>
              {t('booking.pendding') +
                ': ' +
                dataBooking.booking.total_pending +
                ', ' +
                t('booking.done') +
                ': ' +
                dataBooking.booking.total_done}
            </Text> */}
            <View
              style={{
                ...Layout.row,
                height: 40,
                alignContent: 'stretch',
                borderBottomWidth: 1,
                marginBottom: 10,
              }}>
              <TouchableOpacity
                onPress={() => {
                  setIsFromdate(true);
                  setOpenDate(true);
                }}
                style={styles.chooseTimeView}>
                <Text style={{fontSize: 16}}>
                  {'Từ: ' + formatDate(dateFrom, 'DD/MM/YYYY')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setIsFromdate(false);
                  setOpenDate(true);
                }}
                style={styles.chooseTimeView}>
                <Text style={{fontSize: 16}}>
                  {'Đến: ' + formatDate(dateTo, 'DD/MM/YYYY')}
                </Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={listBooking}
              keyExtractor={(item, index) => index.toString()}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({item}) => renderItem(item)}
            />
          </View>
        )}
        <DatePicker
          modal
          open={openDate}
          date={isFromDate ? dateFrom : dateTo}
          mode="date"
          locale="vi"
          title={t('booking.choose_date')}
          timeZoneOffsetInMinutes={7 * 60}
          onConfirm={date => {
            setOpenDate(false);
            updateTimeSearch(date);
          }}
          onCancel={() => {
            setOpenDate(false);
          }}
          confirmText={t('booking.confirm_text')}
          cancelText={t('booking.close_text')}
        />
        {isShowHistory && (
          <HistoryBookingModal
            modalDisplay={isShowHistory}
            listData={listCurrentHistory}
            callbackClosedModal={() => {
              setShowHistory(false);
            }}></HistoryBookingModal>
        )}
      </SafeAreaView>
    </View>
  );
};

export default TeacherBookingManagement;
