import request from './request'
import qs from 'qs'

const API = {
  login: (params) => request.post('/api/login', params),
  register: (params) => request.post('/api/student/register', params),
  studentDetail: () => get('/api/student/detail'),
  teacherDetail: () => get('/api/teacher/detail'),
  getTimeSlot: (params) => get('/api/student/getTimeslot', params),
  getTimeSlotTeacher: (params) => get('/api/teacher/getTimeslot', params),
  getSlides: () => get('/api/slide'),
  studentBooking: (params) => request.post('/api/student/booking', params),
  getListStudentBooking: (params) => get('/api/student/getListBooking', params),
  getListTeacherBooking: (params) => get('/api/teacher/getListBooking', params),
  getListCourse: () => get('/api/teacher/getListCourse'),
  getListStudentNotification: () => get('/api/student/notification'),
  getListTeacherNotification: () => get('/api/teacher/notification'),
  studentBookingAction: (params) =>
    request.post('/api/student/actionStatus', params),
  teacherBookingAction: (params) =>
    request.post('/api/teacher/actionStatus', params),
  reviewBooking: (params) => request.post('/api/student/comment', params),
  getCaptcha: () => request.get('/api/imageCaptCha'),
  searchColdPenalty: (params) => request.post('/api/tracuu', params),
  getListStudent: (params) => get('/api/teacher/getListStudent', params),
  changePasswordStudent: (params) =>
    request.post('/api/student/change_password', params),
  changePasswordTeacher: (params) =>
    request.post('/api/teacher/change_password', params),
  setTokenStudent: (params) => request.post('/api/student/setToken', params),
  setTokenTeacher: (params) => request.post('/api/teacher/setToken', params),
  logoutStudent: (params) => request.post('/api/student/logout', params),
  logoutTeacher: (params) => request.post('/api/teacher/logout', params),
  deleteStudent: (params) => request.post('/api/student/delete', params),
  deleteTeacher: (params) => request.post('/api/teacher/delete', params),
  lockTimeSlot: (params) => request.post('/api/teacher/lockTimeSlot', params),
  unlockTimeSlot: (params) =>
    request.post('/api/teacher/unlockTimeSlot', params),
  updateCoupon: (params) => request.post('/api/student/updateCoupon', params),
}

const get = (uri, params) => {
  var url = uri
  if (params) {
    url = getLinkApiWithParams(uri, params)
  }

  // console.log(url)

  return request.get(url)
}

const getLinkApiWithParams = (uri, params) => {
  let url = (url = `${uri}?${qs.stringify(params)}`)
  return url
}

export { API }
