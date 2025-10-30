import {useTheme} from '@/Theme';
import {useDispatch, useSelector} from 'react-redux';
import React, {useEffect, useState, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import Dialog from 'react-native-dialog';
import {
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  AppState,
  Image,
  TextInput,
} from 'react-native';
import SelectStatusModal from './Components/SelectStatusModal';
import StudentBookingManagementStyle from './Styles/StudentBookingManagementStyle';
import {
  fnAlert,
  formatDate,
  dateFromString,
  compareTimeCurrent,
} from '@/Utils/common-utils';
import {setLoading} from '@/Store/Common/Common';
import HeaderScreen from '../../Components/HeaderScreen';
import {API} from '@/Services/APICommon';
import {FlatList} from 'react-native-gesture-handler';
import HistoryBookingModal from './Components/HistoryBookingModal';

const StudentBookingManagement = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {Layout, Fonts, Images, NavigationTheme} = useTheme();
  const {colors} = NavigationTheme;
  const userInfo = useSelector(state => state.user.info);
  const styles = StudentBookingManagementStyle({Layout, Fonts, colors});
  const [dataBooking, setDataBooking] = useState();
  const [listBooking, setListBooking] = useState([]);
  const appState = useRef(AppState.currentState);
  const [currentStatus, setCurrentStatus] = useState(0);
  const [isShowSelectModal, setIsShowSelectModal] = useState(false);
  const [listCurrentHistory, setListCurrentHistory] = useState([]);
  const [isShowHistory, setShowHistory] = useState(false);
  const [description, setDescription] = useState('');
  const [itemSelect, setItemSelect] = useState();
  const [openDialog, setOpenDialog] = useState(false);
  const [reason, setReason] = useState('');

  const myStateRef = React.useRef(currentStatus);

  const listStatus = [
    {key: 0, value: 'Tất cả'},
    {key: 1, value: 'Đang chờ'},
    {key: 2, value: 'Giáo viên hủy'},
    {key: 3, value: 'Học viên hủy'},
    {key: 4, value: 'Xác nhận'},
    {key: 5, value: 'Hoàn thành'},
  ];

  useEffect(() => {
    getListBooking();
  }, [currentStatus]);

  const setCurrentStatusRef = data => {
    myStateRef.current = data;
    setCurrentStatus(data);
  };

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
        await getListBooking();
      }
      appState.current = nextAppState;
    }
  };

  useEffect(() => {
    if (dataBooking && dataBooking.items) {
      setListBooking(dataBooking.items.reverse());
    }
  }, [dataBooking]);

  async function getListBooking() {
    dispatch(setLoading.action({isLoading: true}));

    await API.getListStudentBooking({status: myStateRef.current})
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

  function pressCancel(item) {
    setItemSelect(item);
    setDescription(
      t('booking.confirm_cancel') +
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
    );
    setOpenDialog(true);
  }

  function cancel() {
    setItemSelect();
    setDescription('');
    setReason('');
    setOpenDialog(false);
  }

  async function cancelBooking() {
    setOpenDialog(false);
    dispatch(setLoading.action({isLoading: true}));

    let params = {
      id: itemSelect._id,
      status: 3,
      reason,
    };

    await API.studentBookingAction(params)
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
    cancel();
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
        {item.status != 5 &&
          item.status != 2 &&
          item.status != 3 &&
          !compareTimeCurrent(item.date + ' ' + item.timeslot[0].starttime) && (
            <TouchableOpacity
              style={styles.cancelButtonView}
              onPress={() => {
                pressCancel(item);
              }}>
              <Text style={styles.cancelButtonText}>{t('cancel')}</Text>
            </TouchableOpacity>
          )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1}}>
      <HeaderScreen
        isShowBack={true}
        textContent={t('booking.student_booking_management')}
      />
      <Dialog.Container visible={description !== '' && openDialog}>
        <Dialog.Description>{description}</Dialog.Description>
        <Text
          style={{
            marginHorizontal: 14,
            marginBottom: 10,
          }}>
          {'Lý do:'}
        </Text>
        <TextInput
          placeholder="Nhập lý do huỷ"
          value={reason}
          onChangeText={setReason}
          style={{
            height: 30,
            marginHorizontal: 14,
            paddingHorizontal: 14,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#808080',
            marginBottom: 10,
          }}
        />
        <Dialog.Button label="Huỷ" onPress={cancel} />
        <Dialog.Button
          disabled={!reason || reason === ''}
          label="Xác nhận"
          onPress={cancelBooking}
        />
      </Dialog.Container>
      <SafeAreaView style={styles.safeAreaView}>
        {dataBooking && (
          <View style={styles.mainContainer}>
            <View style={{...Layout.rowHCenter, marginBottom: 10}}>
              <Image style={styles.imageAccount} source={Images.userDefault} />
              <View style={{...Layout.column, marginLeft: 10}}>
                <View style={{...Layout.row}}>
                  <Text style={styles.itemTitleText}>
                    {t('booking.student')}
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
                  <Text style={styles.itemTitleText}>{t('booking.class')}</Text>
                  <Text style={styles.itemContentHeader}>
                    {userInfo.course && userInfo.course.code
                      ? userInfo.course.code
                      : 'N/A'}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={{
                borderWidth: 1,
                height: 40,
                borderRadius: 20,
                marginBottom: 20,
              }}>
              <TouchableOpacity
                style={{
                  ...Layout.center,
                  flex: 1,
                }}
                onPress={() => {
                  setIsShowSelectModal(true);
                }}>
                <Text style={{fontSize: 16, fontWeight: 'bold'}}>
                  {'Trạng thái: ' + listStatus[currentStatus].value}
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.statusText}>
              {t('booking.pendding') +
                ': ' +
                dataBooking.booking.total_pending +
                ', ' +
                t('booking.done') +
                ': ' +
                dataBooking.booking.total_done}
            </Text>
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
        {isShowSelectModal && (
          <SelectStatusModal
            listData={listStatus}
            callbackClosedModal={index => {
              setIsShowSelectModal(false);
              if (index != null) {
                setCurrentStatusRef(index);
              }
            }}
          />
        )}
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

export default StudentBookingManagement;
