import {useTheme} from '@/Theme';
import {useDispatch, useSelector} from 'react-redux';
import React, {useEffect, useState, useCallback, useMemo, useRef} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  Image,
  FlatList,
  Dimensions,
  BackHandler,
  AppState,
  Linking,
} from 'react-native';
import {SliderBox} from 'react-native-image-slider-box';
import FastImage from 'react-native-fast-image';
import {FunctionButton} from './Components';
import i18n from '../../Translations';
import {navigateAndSimpleReset, navigate} from '@/Navigators/Root';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeStyle from './Styles/HomeStyle';
import fs from 'react-native-fs';
import XLSX from 'xlsx';
import {isAndroid, fnAlert, fnAlertYesNo} from '@/Utils/common-utils';
import DbService from '../../Utils/DbService';
import Config from '../../Config/index.prod';
import {setLoading} from '@/Store/Common/Common';
import {setFcmToken, clearNotificationUnread} from '@/Store/Setting/Setting';
import {API} from '@/Services/APICommon';
import CarPracticeSelectedModal from './Components/CarPracticeSelectedModal';
import InformationLookupModal from './Components/InformationLookupModal';
import ReviewModal from './Components/ReviewModal';
import moment from 'moment';
import messaging from '@react-native-firebase/messaging';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useIsFocused, useFocusEffect} from '@react-navigation/native';
import RNExitApp from 'react-native-exit-app';
import Constant from '../../Utils/Constant';

const Home = route => {
  const dispatch = useDispatch();
  const {navigation} = route;
  const {width, height} = Dimensions.get('window');
  const {Layout, Images, NavigationTheme} = useTheme();
  const {colors} = NavigationTheme;
  const styles = HomeStyle({Layout, colors, width, height});
  const [isLogin, setIsLogin] = useState(true);
  const [uriAvatar, setUriAvatar] = useState('');
  const userInfo = useSelector(state => state.user.info);
  const typeUser = useSelector(state => state.setting.typeUser);
  const fcmToken = useSelector(state => state.setting.fcmToken);
  const notificationUnread = useSelector(
    state => state.setting.notificationUnread,
  );
  const [isLastestVersion, setIsLastestVersion] = useState(true);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [db, setDb] = useState(null);
  const [listImage, setListImage] = useState([]);
  const [listImageSlider, setListImageSlider] = useState([]);
  const [showPractice, setShowPractice] = useState(false);
  const [showSearchInfo, setShowSearchInfo] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [listBookingDone, setListBookingDone] = useState([]);
  const [listBookingWait, setListBookingWait] = useState([]);
  const isFocused = useIsFocused();
  const appState = useRef(AppState.currentState);

  const onClearNotification = useCallback(() => {
    if (notificationUnread && notificationUnread > 0) {
      dispatch(clearNotificationUnread.action());
    }
  }, [dispatch, notificationUnread]);

  const dataItem = [
    {
      title: i18n.t('home.label_theory'),
      nameIcon: 'book-open-variant',
      color: colors.primary,
      numberNoti: 0,
      functionClick: () => navigate('Theoretical'),
    },
    {
      title: i18n.t('home.label_practice'),
      nameIcon: 'car-sports',
      color: colors.primary,
      functionClick: () => {
        setShowPractice(true);
      },
    },
    {
      title: i18n.t('home.label_news'),
      nameIcon: 'newspaper-variant-multiple-outline',
      color: colors.primary,
      functionClick: () => {
        navigate('WebViewPage', {
          title: i18n.t('home.label_news'),
          link: 'https://hoclaixehaan.com/',
        });
      },
    },
    {
      title: i18n.t('home.label_notifcation'),
      nameIcon: 'bell-outline',
      color: colors.primary,
      functionClick: () => {
        onClearNotification();
        navigate('NotificationManager');
      },
    },
    typeUser == 1
      ? {
          title: i18n.t('home.label_book_a_class_schedule'),
          nameIcon: 'calendar-month-outline',
          color: colors.primary,
          functionClick: () => checkUserAndNavigate('StudentBooking', true),
        }
      : {
          title: i18n.t('home.label_manage_student'),
          nameIcon: 'account-multiple-outline',
          color: colors.primary,
          functionClick: () => checkUserAndNavigate('StudentManagement', true),
        },
    {
      title: i18n.t('home.label_manage_class_schedule'),
      nameIcon: 'calendar-text-outline',
      color: colors.primary,
      functionClick: () => {
        if (typeUser == 1) {
          checkUserAndNavigate('StudentBookingManagement', true);
        } else {
          checkUserAndNavigate('TeacherBookingManagement', false);
        }
      },
    },
    {
      title: i18n.t('home.label_search_info'),
      nameIcon: 'magnify',
      color: colors.primary,
      functionClick: () => {
        setShowSearchInfo(true);
      },
    },
    {
      title: i18n.t('home.label_personal_information'),
      nameIcon: 'account-outline',
      color: colors.primary,
      functionClick: () => checkUserAndNavigate('UserInfo'),
    },
    {
      title: i18n.t('home.label_center'),
      nameIcon: 'home-city',
      color: colors.primary,
      functionClick: () => {
        navigate('WebViewPage', {
          title: i18n.t('home.label_center_title'),
          link: 'https://hoclaixehaan.com/',
        });
      },
    },
  ];

  /**
   * UseEffect and function
   */

  useEffect(() => {
    getDBConnection();
  }, []);

  useEffect(() => {
    // console.log('isFocused:', isFocused)
    var subscription = null;
    if (isFocused) {
      if (typeUser == 1) {
        getListBooking();
      } else {
        getListTeacherBooking();
      }
      subscription = AppState.addEventListener('change', handleAppStateChange);
    } else {
      if (subscription) {
        subscription.remove();
      }
    }
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [isFocused]);

  const handleAppStateChange = nextAppState => {
    if (appState.current != nextAppState) {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // console.log('#######App has come to the foreground!')
        if (userInfo && userInfo._id) {
          if (typeUser == 1) {
            getListBooking();
          } else {
            getListTeacherBooking();
          }
        }
      }
      appState.current = nextAppState;
    }
  };

  useEffect(() => {
    if (db) {
      checkVersionDB();
    }
  }, [db]);

  useEffect(() => {
    if (userInfo && userInfo._id) {
      setIsLogin(false);
      setUriAvatar(userInfo.avatar);
    }
  }, [userInfo]);

  useEffect(() => {
    if (!isLastestVersion) {
      readFileExcel();
    }
  }, [isLastestVersion]);

  useEffect(() => {
    getSlideImages();
  }, [isDataLoaded]);

  useEffect(() => {
    requestUserPermission();
  }, [isLogin]);

  const requestUserPermission = async () => {
    // console.log('requestUserPermission')
    if (!isLogin && isFocused) {
      const authStatus = await messaging().requestPermission();
      if (authStatus === messaging.AuthorizationStatus.AUTHORIZED) {
        // console.log('User has notification permissions enabled.')
        messaging()
          .getToken()
          .then(async token => {
            if (token) {
              console.log('fcmtoken: ', token);

              await setToken(token);
            }
          });
      } else if (authStatus === messaging.AuthorizationStatus.PROVISIONAL) {
        // console.log('User has provisional notification permissions.')
      } else {
        // console.log('User has notification permissions disabled')
      }
    }
  };

  const setToken = async token => {
    if (!fcmToken || fcmToken == '' || fcmToken != token) {
      const params = new FormData();
      params.append('token', token);

      if (typeUser == 1) {
        await API.setTokenStudent(params)
          .then(res => {
            // console.log(res.data)
            if (res && res.data && res.data.status) {
              dispatch(setFcmToken.action({fcmToken: token}));
            }
          })
          .catch(error => {
            // console.log(error)
          });
      } else {
        await API.setTokenTeacher(params)
          .then(res => {
            // console.log(res.data)
            if (res && res.data && res.data.status) {
              dispatch(setFcmToken.action({fcmToken: token}));
            }
          })
          .catch(error => {
            // console.log(error)
          });
      }
    }
  };

  async function getDBConnection() {
    let database = await DbService.getDBConnection();
    setDb(database);
  }

  const checkVersionDB = async () => {
    if (db) {
      var version = null;
      await DbService.getVersion(db).then(res => {
        version = res;
      });

      console.log(version);

      if (!version || version != Config.VERSION) {
        if (version) {
          let isDeleted = await DbService.deleteAllData(db);
          // console.log('delete: ' + isDeleted)
        }
        console.log('update db');
        await DbService.createTableVersion(db);
        await DbService.createTableQuestion(db);
        await DbService.createTableQuestionType(db);
        await DbService.createTableTrafficGroup(db);
        await DbService.createTableTrafficSign(db);
        await DbService.createTableExamHistory(db);
        setIsLastestVersion(false);
      } else {
        setIsDataLoaded(true);
      }
    } else {
      //TODO: đã có lỗi xảy ra, vui lòng thử lại sau. exit app
      fnAlert('Đã có lỗi khi khởi tạo dữ liệu, vui lòng thử lại.', () => {
        RNExitApp.exitApp();
      });
    }
  };

  const readFileExcel = async () => {
    setLoadingAction(true);
    var workbook = null;
    var addDataSuccess = true;
    if (isAndroid) {
      await fs
        .readFileAssets('files/data.xlsx', 'ascii')
        .then(res => {
          workbook = XLSX.read(res, {type: 'binary'});
        })
        .catch(console.error);
    } else {
      await fs
        .readFile(fs.MainBundlePath + '/data.xlsx', 'ascii')
        .then(res => {
          workbook = XLSX.read(res, {type: 'binary'});
        })
        .catch(console.error);
    }

    if (workbook) {
      let worksheet0 = workbook.Sheets[workbook.SheetNames[0]];
      let dataQuestion = XLSX.utils.sheet_to_json(worksheet0, {
        header: 0,
      });

      if (dataQuestion) {
        await Promise.all(
          dataQuestion.map(async item => {
            if (item['STT']) {
              await DbService.insertDataQuestions(db, item)
                .then(res => {
                  // console.log(res)
                })
                .catch(error => {
                  // console.log(error)
                  addDataSuccess = false;
                });
            }
          }),
        );
      }

      let worksheet1 = workbook.Sheets[workbook.SheetNames[1]];
      let dataQuestionType = XLSX.utils.sheet_to_json(worksheet1, {
        header: 0,
      });

      if (dataQuestionType) {
        await Promise.all(
          dataQuestionType.map(async item => {
            if (item['Loại']) {
              await DbService.insertDataQuestionType(db, item)
                .then(res => {
                  // console.log(res)
                })
                .catch(error => {
                  // console.log(error)
                  addDataSuccess = false;
                });
            }
          }),
        );
      }

      let worksheet2 = workbook.Sheets[workbook.SheetNames[2]];
      let dataGroupTraffic = XLSX.utils.sheet_to_json(worksheet2, {
        header: 0,
      });

      if (dataGroupTraffic) {
        await Promise.all(
          dataGroupTraffic.map(async item => {
            if (item['Mã số']) {
              await DbService.insertDataTrafficGroup(db, item)
                .then(res => {
                  // console.log(res)
                })
                .catch(error => {
                  // console.log(error)
                  addDataSuccess = false;
                });
            }
          }),
        );
      }

      let worksheet4 = workbook.Sheets[workbook.SheetNames[4]];
      let dataTrafficSign = XLSX.utils.sheet_to_json(worksheet4, {
        header: 0,
      });

      if (dataTrafficSign) {
        await Promise.all(
          dataTrafficSign.map(async item => {
            if (item['Mã ảnh']) {
              await DbService.insertDataTrafficSign(db, item)
                .then(res => {
                  // console.log(res)
                })
                .catch(error => {
                  // console.log(error)
                  addDataSuccess = false;
                });
            }
          }),
        );
      }

      await Promise.all(
        Constant.NUMBER_COURSE_EXAM.map(async item => {
          for (let i = 0; i < item.total; i++) {
            let data = {
              type: item.type,
              course: i + 1,
              total: item.sum,
              total_correct: 0,
              total_false: 0,
              time_second: 0,
              user_answer: '',
              is_pass: false,
              is_done: false,
            };
            await DbService.insertDataExam(db, data)
              .then(res => {
                // console.log(res)
              })
              .catch(error => {
                // console.log(error)
                addDataSuccess = false;
              });
          }
        }),
      );
    } else {
      addDataSuccess = false;
    }

    if (!addDataSuccess) {
      fnAlert('Đã có lỗi khi khởi tạo dữ liệu, vui lòng thử lại.', () => {
        RNExitApp.exitApp();
      });
    } else {
      await DbService.updateVersion(db)
        .then(res => {
          // console.log(res)
        })
        .catch(error => {
          // console.log(error)
        });

      setIsDataLoaded(true);
    }
  };

  function checkUserAndNavigate(screen, checkOfficial = false) {
    if (userInfo && userInfo._id) {
      if (userInfo.status == '2' || !checkOfficial || typeUser == 2) {
        navigate(screen);
      } else {
        fnAlert(i18n.t('home.need_official'));
      }
    } else {
      fnAlert(i18n.t('home.needLogin'));
    }
  }

  async function getSlideImages() {
    setLoadingAction(true);
    // console.log('getSlideImages')
    await API.getSlides()
      .then(res => {
        if (res && res.data && res.data.data) {
          setListImage(res.data.data);
          let imageSlider = res.data.data.map(item => {
            return Config.SLIDE_URL + item.avatar;
          });
          setListImageSlider(imageSlider);
        }
      })
      .catch(error => {
        // console.log(error)
      });

    setLoadingAction(false);
  }

  const gotoSignIn = () => {
    navigate('SignIn');
  };

  const gotoSignUp = () => {
    navigate('SignUp');
  };

  const setLoadingAction = isLoading => {
    dispatch(setLoading.action({isLoading}));
  };

  async function getListBooking() {
    setLoadingAction(true);
    // console.log('getListStudentBooking')
    await API.getListStudentBooking({status: 0})
      .then(res => {
        setLoadingAction(false);
        if (res && res.data) {
          if (res.data.data) {
            var listBookingReview = [];
            res.data.data.items.map(item => {
              console.log('item: ', item);
              let timeEnd = moment(
                item.date + ' ' + item.timeslot[0].endtime,
                'YYYY-MM-DD HH:mm',
              );

              if (item.status == 4 && timeEnd.isBefore(moment())) {
                listBookingReview.push(item);
              }
            });

            setListBookingDone(listBookingReview);
            if (listBookingReview.length > 0) {
              setShowReview(true);
            }
          }
        }
      })
      .catch(error => {
        // console.log(error)
        setLoadingAction(false);
      });
  }

  async function getListTeacherBooking() {
    // console.log('getListTeacherBooking')
    dispatch(setLoading.action({isLoading: true}));

    await API.getListTeacherBooking()
      .then(res => {
        setLoadingAction(false);
        if (res && res.data) {
          if (res.data.data) {
            var listBookingWait = [];
            res.data.data.items.map(item => {
              if (item.status == 1) {
                listBookingWait.push(item);
              }
            });

            setListBookingWait(listBookingWait);
          }
        }
      })
      .catch(error => {
        // console.log(error)
        setLoadingAction(false);
      });
  }

  async function sendReview(review) {
    setLoadingAction(true);
    // console.log('sendReview')

    await Promise.all(
      listBookingDone.map(async item => {
        var params = {
          id: item._id,
          point: review.star,
          comment: review.comment,
        };

        await API.reviewBooking(params)
          .then(res => {
            // console.log(res.data)
            if (res && res.data && res.data.data) {
              fnAlert(res.data.data);
            } else {
              if (res.data.message) {
                fnAlert(res.data.message);
              } else {
                fnAlert(i18n.t('unknownError'));
              }
            }
          })
          .catch(error => {
            fnAlert(i18n.t('unknownError'));
          });

        params = {
          id: item._id,
          status: 5,
        };

        await API.studentBookingAction(params)
          .then(async res => {
            if (res && res.data) {
            } else {
              fnAlert(i18n.t('unknownError'));
            }
          })
          .catch(error => {
            fnAlert(i18n.t('unknownError'));
          });
      }),
    );

    setLoadingAction(false);
    fnAlert(i18n.t('home.thanks'));
  }

  /**
   * render item
   */

  const menuRenderItem = (item, index) => {
    return (
      <FunctionButton
        title={item.title}
        nameIcon={item.nameIcon}
        color={item.color}
        functionClick={item.functionClick}
        numberNoti={
          index === 5
            ? listBookingWait.length
            : index === 3
            ? notificationUnread || 0
            : 0
        }
      />
    );
  };

  const memoSlide = useMemo(() => FastImage);

  return (
    <View style={{flex: 1}}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={'light-content'}></StatusBar>
      <View style={styles.ViewHeaders}>
        <Image source={Images.imageBackground} style={styles.HeaderImage} />
        {isLogin ? (
          <View style={styles.TextViewAppName}>
            <Text style={styles.TextAppName}>{i18n.t('app_name')}</Text>
          </View>
        ) : (
          <View style={styles.ViewAccount}>
            <View style={{flex: 1}}>
              <Text style={styles.TextHello} numberOfLines={1}>
                {i18n.t('home.label_hello')}
                <Text style={styles.TextName}>{userInfo.fullname}</Text>
              </Text>
              <Text style={styles.TextStatus}>
                {typeUser == 1
                  ? userInfo.status == 2
                    ? i18n.t('home.user_status_2')
                    : i18n.t('home.user_status_1')
                  : i18n.t('home.teacher_status')}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                checkUserAndNavigate('UserInfo');
              }}>
              <Image
                style={styles.ImageAccount}
                source={
                  uriAvatar
                    ? {
                        uri: Config.BASE_URL + uriAvatar,
                      }
                    : Images.userDefault
                }
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.ViewBackground}>
        <FlatList
          data={dataItem}
          keyExtractor={(item, index) => index.toString()}
          horizontal={false}
          bounces={false}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => menuRenderItem(item, index)}
          contentContainerStyle={{
            paddingBottom: 60,
            paddingTop: (width - 40) / 4 - 20,
          }}></FlatList>
        <TouchableOpacity
          style={[styles.hotlineButton, {bottom: isLogin ? 80 : 30}]}
          onPress={() => {
            Linking.openURL('tel:02422400111');
          }}>
          <Icons
            name={'phone-in-talk-outline'}
            size={30}
            style={{margin: 5}}
            color={colors.white}
          />
        </TouchableOpacity>
        {isLogin && (
          <View style={styles.BottomView}>
            <View style={styles.BottomSafeAreaView}>
              <TouchableOpacity
                style={styles.BottomButtonView}
                onPress={() => {
                  gotoSignIn();
                }}>
                <Text style={styles.BottomButtonText}>
                  {i18n.t('home.label_login')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.BottomButtonView,
                  {backgroundColor: colors.darkGreen},
                ]}
                onPress={() => {
                  gotoSignUp();
                }}>
                <Text style={styles.BottomButtonText}>
                  {i18n.t('home.label_register')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        <View style={{height: 20}}></View>
      </View>
      <View style={styles.ViewImagePosition}>
        {isFocused && (
          <SliderBox
            ImageComponent={memoSlide}
            images={listImageSlider}
            activeOpacity={1}
            parentWidth={width - 40}
            ImageComponentStyle={styles.StyleSliderBox}
            autoplay={true}
            circleLoop={true}
            resizeMethod={'resize'}
            resizeMode={FastImage.resizeMode.cover}
            onCurrentImagePressed={index => {
              // console.log(listImage[index])
              if (listImage && listImage[index] && listImage[index].link) {
                navigate('WebViewPage', {
                  title: listImage[index].title,
                  link: listImage[index].link,
                });
              }
            }}
          />
        )}
      </View>
      <CarPracticeSelectedModal
        modalDisplay={showPractice}
        callbackClosedModal={index => {
          setShowPractice(false);
          if (index) {
            navigate('CarPractice', {type: index});
          }
        }}></CarPracticeSelectedModal>

      <InformationLookupModal
        modalDisplay={showSearchInfo}
        callbackClosedModal={index => {
          setShowSearchInfo(false);
          if (index == 1) {
            // navigate('CarPractice', { type: index })
            // navigate('SearchColdPenalty')
            navigate('WebViewPage', {
              title: i18n.t('searchColdPenalty.titleColdPenalty'),
              link: 'https://www.csgt.vn/m/tra-cuu-phuong-tien-vi-pham.html',
            });
          } else if (index == 2) {
            navigate('WebViewPage', {
              title: i18n.t('searchColdPenalty.titleDriverLicence'),
              link: 'https://gplx.gov.vn/',
            });
          }
        }}
      />

      <ReviewModal
        modalDisplay={showReview}
        numberOfLines={4}
        callbackClosedModal={review => {
          setShowReview(false);
          sendReview(review);
        }}></ReviewModal>
    </View>
  );
};

export default Home;
