const COURSE = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'C', 'D', 'E', 'F']

const COLUMN_COURSE_QUESTION = {
  A1: 'A1',
  A2: 'A2',
  A3: 'A34',
  A4: 'A34',
  B1: 'B1',
  B2: 'B2',
  C: 'C',
  D: 'DEF',
  E: 'DEF',
  F: 'DEF',
}

const STATIC_TEXT = {
  TRIAL_USER: 'Học viên dùng thử',
  STUDENT_USER: 'Học viên chính thức',
  TEACHER: 'Giáo viên',
  //card practice
  CAR_PRACTICE_TEXT_1:
    'Phần thi thực hành trên sa hình là phần thi khó nhất trong 3 phần thi cấp bằng lái xe Ô tô các hạng B1, B2, C (3 phần gồm “thi lý thuyết”, “thi thực hành”, thi đường trường). Ở phần thi này, học viên sẽ trải qua 14 bài thi theo thứ tự và 1 bài thi ngẫu nhiên (xuất hiện bất ngờ trong bài thi) cụ thể gồm:',
  CAR_PRACTICE_TEXT_2: '14 bài thi sa hình bằng lái xe Ô tô theo thứ tự',
  CAR_PRACTICE_TEXT_3: `1. Xuất phát
2. Dừng xe nhường đường cho người đi bộ
3. Dừng xe và khởi hành ngang dốc
4. Đi qua vệt bánh xe và vào đường vuông góc
5. Qua ngã tư có tín hiệu đèn giao thông
6. Đi qua đường vòng quanh co
7. Qua ngã tư rẽ trái có tín hiệu đèn giao thông
8. Ghép dọc
9.  Qua ngã tư rẽ trái
10. Dừng xe trước đường tàu
11. Tăng giảm số trên đường bằng
12. Ghép ngang
13. Qua ngã tư rẽ phải có tín hiệu đèn giao thông
14. Kết thúc`,
  CAR_PRACTICE_TEXT_4: 'Bài thi ngẫu nhiên:',
  CAR_PRACTICE_TEXT_5: `Dừng xe khẩn khấp: Bài thi có thể xuất hiện tại một trong 4 thời điểm bao gồm trước bài 4 “Đi qua vệt bánh xe và vào đường vuông góc”, trước bài 6 “Đi qua đường vòng quanh co”, trước bài 8 “Ghép dọc”, trước khi vào bài 10 “Dừng xe trước đường tàu”.`,
  BIKE_PRACTICE_TEXT_1: 'Thi sa hình bằng xe máy hạng A1',
  BIKE_PRACTICE_TEXT_2:
    'Thi sa hình bằng lái xe máy là một trong 2 bài thi bắt buộc bạn phải trải qua nếu muốn có bằng lái xe máy (đối với cả bằng hạng A1 và A2). Ở phần thi này các bạn cần trải qua 4 phần thi với thứ tự được liệt kê dưới đây:',
  BIKE_PRACTICE_TEXT_3: `1. Đi đường vòng hình số 8
2. Đi trên đường hẹp (tiết diện ngang 70cm)
3. Tránh chướng ngại vật
4. Đi trên đường mấp mô`,
  BIKE_PRACTICE_TEXT_4:
    'Những lưu ý khi tập 4 bài thi sa hình bằng lái xe máy hạng A1',
  BIKE_PRACTICE_TEXT_5: `Bài thi sa hình cần được thực lần lượt, tuyệt đối không bỏ bài hoặc đi sai thứ tự các bài thi, chỉ cần các bạn đi ra ngoài không đúng hình hoặc đi sai thứ tự các hình là bị đánh trượt ngay. Đối với các lỗi chống chân chạm vạch, mỗi lần thí sinh sẽ bị trừ 5 điểm, tổng điểm đỗ là 80/100 vì vậy đừng để mất điểm bạn nhé. Dưới đây là hướng dẫn chi tiết và các lưu ý riêng của từng bài thi, các bạn tham khảo nhé.`,
  BIKE_PRACTICE_TEXT_6: `- Bài đầu tiên đi hình vòng số 8 là bài thi khó nhất, có tỷ lệ trượt cao nhất trong 4 bài thi sa hình bằng lái xe máy hạng A1. Thí sinh chú ý cần đi đủ vòng, giữ nguyên tốc độ đều ở mức dưới 10km/h ở số 3, tuyệt đối không đi nhanh và không chuyển số. Thí sinh đi theo thứ tự “vào 8 ra 3”, sau khi đi hết 1 vòng số 8 sẽ thoát ra theo hình số 3. Thông thường học viên trượt do các nguyên nhân gồm “đi sai hình”, đi nhanh hoặc chậm quá khiến việc giữu thăng bằng không tốt dẫn đến “đè vạch, chạm vạch” nhiều lần hoặc “chạm đồng thời cả 2 bánh xe vào vạch”, đi 1 hoặc 2 bánh xe ra khỏi hình.
- Bài thứ 2 đi trên đường hẹp là bài dễ nhất trong 4 bài thi sa hình bằng lái xe máy hạng A1. Đối với bài này, thí sinh chỉ cần giữ thẳng đầu xe, bình tĩnh đi tốc độ từ 10-15km/h là có thể qua bài dễ dàng. Đây là bài thi gần như không có ai trượt nên đối với bài này bạn cứ tự tin đi thôi 🙂
- Bài thứ 3 trong 4 bài thi sa hình bằng lái xe máy hạng A1 là bài tránh chướng ngại vật, đây là bài cũng khá dễ, học viên chỉ cần đánh lái nhẹ tránh đè lên các vạch ngang trên đường là có thể qua được bài thi.
- Bài cuối cùng “Đi trên đường mấp mô” đây có thể coi là bài khó thứ 2 sau bài 1 trong 4 bài thi sa hình bằng lái xe máy hạng A1. Đối với bài này, điều khiến thí sinh dễ trượt nhất là đi nhanh, xe qua các đoạn mấp mô bị rung xe nên mất bình tĩnh khiến việc điều tiết tốc độ không được chính xác. Đi nhanh quá khiến xe bị “sóc” và nhanh hơn sẽ bị “nhảy chồm” khiến tay lái không vững và bị đổ xe. Tốc độ chậm quá sẽ khiến xe yếu và việc giữ thăng bằng không được chính xác cũng là nguyên nhân khiến học viên bị trượt ở bài này. Tốc độ bài thi tối ưu trong bài thi này là từ 5-8km/h`,
}

const A1 = {
  time: 19,
  mark: 21,
  total: 25,
}

const A2 = {
  time: 19,
  mark: 23,
  total: 25,
}

const A3 = {
  time: 19,
  mark: 23,
  total: 25,
}

const A4 = {
  time: 19,
  mark: 23,
  total: 25,
}

const B1 = {
  time: 20,
  mark: 27,
  total: 30,
}

const B2 = {
  time: 22,
  mark: 32,
  total: 35,
}

const C = {
  time: 24,
  mark: 36,
  total: 40,
}

const D = {
  time: 26,
  mark: 41,
  total: 45,
}

const E = {
  time: 26,
  mark: 41,
  total: 45,
}

const F = {
  time: 26,
  mark: 41,
  total: 45,
}

const NUMBER_COURSE_EXAM = [
  {
    type: 'A1',
    total: 8,
    sum: 25,
  },
  {
    type: 'A2',
    total: 18,
    sum: 25,
  },
  {
    type: 'A34',
    total: 20,
    sum: 25,
  },
  {
    type: 'B1',
    total: 20,
    sum: 30,
  },
  {
    type: 'B2',
    total: 18,
    sum: 35,
  },
  {
    type: 'C',
    total: 15,
    sum: 40,
  },
  {
    type: 'DEF',
    total: 14,
    sum: 45,
  },
]

export default {
  COURSE,
  COLUMN_COURSE_QUESTION,
  NUMBER_COURSE_EXAM,
  STATIC_TEXT,
  A1,
  A2,
  A3,
  A4,
  B1,
  B2,
  C,
  D,
  E,
  F,
}
