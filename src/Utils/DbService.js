import SQLite from 'react-native-sqlite-storage';
import Constant from './Constant';
import {Config} from '@/Config/index.prod';

async function getDBConnection() {
  var db = null;
  await SQLite.openDatabase({name: 'drivingtest', location: 'default'})
    .then(res => {
      db = res;
    })
    .catch(error => {
      // console.log(error)
    });
  return db;
}

async function executeQuery(db, sql, params = []) {
  //   db = await getDBConnection()
  return new Promise(async (resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        sql,
        params,
        (tx, results) => {
          resolve(results);
        },
        error => {
          reject(error);
        },
      );
    });
  });
}

async function createTableVersion(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS Versions (id INTEGER PRIMARY KEY AUTOINCREMENT, version TEXT);';

  return await executeQuery(db, query);
}

async function updateVersion(db) {
  return await executeQuery(db, 'INSERT INTO Versions (version) VALUES (?)', [
    Config.VERSION,
  ]);
}

async function createTableQuestion(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS ' +
    'Questions ' +
    '(id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
    'type INTEGER, ' +
    'A1 TEXT, ' +
    'A2 TEXT, ' +
    'A34 TEXT, ' +
    'B1 TEXT, ' +
    'B2 TEXT, ' +
    'C TEXT, ' +
    'DEF TEXT, ' +
    'important TEXT, ' +
    'content TEXT, ' +
    'image1 TEXT, ' +
    'selection1 TEXT, ' +
    'selection2 TEXT, ' +
    'selection3 TEXT, ' +
    'selection4 TEXT, ' +
    'answer1 TEXT, ' +
    'answer2 TEXT, ' +
    'explain TEXT, ' +
    'user_answer_A1 TEXT, ' +
    'user_answer_A2 TEXT, ' +
    'user_answer_A34 TEXT, ' +
    'user_answer_B1 TEXT, ' +
    'user_answer_B2 TEXT, ' +
    'user_answer_C TEXT, ' +
    'user_answer_DEF TEXT' +
    ');';
  return await executeQuery(db, query);
}

async function createTableExamHistory(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS ' +
    'ExamHistorys ' +
    '(id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
    'type TEXT, ' +
    'course INTEGER, ' +
    'total INTEGER, ' +
    'total_correct INTEGER, ' +
    'total_false INTEGER, ' +
    'time_second INTEGER,' +
    'user_answer TEXT, ' +
    'is_pass BOOLEAN,' +
    'is_done BOOLEAN' +
    ');';

  return await executeQuery(db, query);
}

async function createTableQuestionType(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS ' +
    'QuestionTypes ' +
    '(id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
    'type INTEGER, ' +
    'name TEXT, ' +
    'A1 INTEGER, ' +
    'A234 INTEGER, ' +
    'B1 INTEGER, ' +
    'B2 INTEGER, ' +
    'C INTEGER, ' +
    'DEF INTEGER' +
    ');';

  return await executeQuery(db, query);
}

async function createTableTrafficGroup(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS ' +
    'TrafficGroups ' +
    '(id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
    'group_id INTEGER, ' +
    'name TEXT, ' +
    'info TEXT' +
    ');';

  return await executeQuery(db, query);
}

async function createTableTrafficSign(db) {
  let query =
    'CREATE TABLE IF NOT EXISTS ' +
    'TrafficSigns ' +
    '(id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
    'image_code TEXT, ' +
    'traffic_sign_code TEXT, ' +
    'name TEXT, ' +
    'content TEXT, ' +
    'group_id INTEGER' +
    ');';

  return await executeQuery(db, query);
}

async function getVersion(db) {
  var version = null;
  try {
    let selectQuery = await executeQuery(
      db,
      `SELECT max(version) as Version
             FROM Versions`,
    );
    var rows = selectQuery.rows;
    if (rows.length > 0) {
      version = rows.item(0).Version;
    }
  } catch (error) {
    // console.log(error)
  }

  return version;
}

async function getAllQuestions(db) {
  let query = 'SELECT * FROM Questions';
  let selectQuery = await executeQuery(db, query);

  var rows = selectQuery.rows;

  for (let i = 0; i < rows.length; i++) {
    let item = rows.item(i);
    // console.log(item)
  }
}

async function getNumberTests(db, nameCourse) {
  var data = [];

  try {
    const query =
      'SELECT * FROM ExamHistorys WHERE type = "' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      '"';

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function getAllQuestionType(db) {
  var data = [];
  try {
    const query = 'SELECT * FROM QuestionTypes';

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function getAllExam(db, nameCourse) {
  var data = [];
  try {
    const query =
      'SELECT DISTINCT ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' as name FROM Questions' +
      ' WHERE ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' NOT LIKE "%,%" AND ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' != 0';
    // console.log(query)
    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }
  // console.log(data)

  return data;
}

async function getQuestionsByCourse(db, nameCourse, number) {
  var data = [];
  try {
    const query =
      'SELECT * FROM Questions' +
      ' WHERE ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' LIKE "' +
      number +
      ',%"' +
      ' OR ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' LIKE "%, ' +
      number +
      '" OR ' +
      Constant.COLUMN_COURSE_QUESTION[nameCourse] +
      ' = ' +
      number;

    // console.log(query)

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function getQuestionByType(db, type, course) {
  var data = [];
  var query = '';
  try {
    if (course) {
      query =
        'SELECT * FROM Questions WHERE type = ' +
        type +
        ' AND ' +
        Constant.COLUMN_COURSE_QUESTION[course] +
        ' != 0';
      if (type == 8) {
        query =
          'SELECT * FROM Questions WHERE important = 1' +
          ' AND ' +
          Constant.COLUMN_COURSE_QUESTION[course] +
          ' != 0';
      } else if (type == 0) {
        query =
          'SELECT * FROM Questions WHERE ' +
          Constant.COLUMN_COURSE_QUESTION[course] +
          ' != 0';
      }
    } else {
      query = 'SELECT * FROM Questions WHERE type = ' + type;
      if (type == 8) {
        query = 'SELECT * FROM Questions WHERE important = 1';
      }
    }

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function getQuestionRandomByType(db, type, quantity, course) {
  var data = [];
  try {
    let query =
      type != 8
        ? 'SELECT DISTINCT * FROM Questions WHERE (type = ' +
          type +
          ' AND ' +
          Constant.COLUMN_COURSE_QUESTION[course] +
          ' != 0' +
          ' AND important = 0) ORDER BY RANDOM() LIMIT ' +
          quantity
        : 'SELECT DISTINCT * FROM Questions WHERE important = 1 ' +
          ' AND ' +
          Constant.COLUMN_COURSE_QUESTION[course] +
          ' != 0' +
          ' ORDER BY RANDOM() LIMIT ' +
          quantity;

    // console.log(query)
    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function insertDataQuestions(db, data) {
  const insertQuery = `INSERT INTO Questions(type, A1, A2, A34, B1, B2, C, DEF,
                                               important, content, image1, selection1, selection2, selection3,
                                               selection4,
                                               answer1, answer2, explain, user_answer_A1, user_answer_A2,
                                               user_answer_A34, user_answer_B1,
                                               user_answer_B2, user_answer_C, user_answer_DEF)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  return await executeQuery(db, insertQuery, [
    data['Loại'],
    `${data.A1}`,
    `${data.A2}`,
    `${data['A3, A4']}`,
    `${data.B1}`,
    `${data.B2}`,
    `${data.C}`,
    `${data['D, E, F']}`,
    `${data['Câu liệt']}`,
    data['Câu hỏi'],
    data['Ảnh 1'],
    data['Trả lời 1'],
    data['Trả lời 2'],
    data['Trả lời 3'],
    data['Trả lời 4'],
    `${data['Đáp án 1']}`,
    `${data['Đáp án 2']}`,
    data['Giải thích'],
    '',
    '',
    '',
    '',
    '',
    '',
    '',
  ]);
}

async function insertDataQuestionType(db, data) {
  const insertQuery = `INSERT INTO QuestionTypes(type, name, A1, A234, B1, B2, C, DEF)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  return await executeQuery(db, insertQuery, [
    data['Loại'],
    data['Chương'],
    data.A1,
    data['A2, A3, A4'],
    data.B1,
    data.B2,
    data.C,
    data['D, E, F'],
  ]);
}

async function insertDataExam(db, data) {
  const insertQuery = `INSERT INTO ExamHistorys(type, course, total, total_correct, total_false, time_second,
                                                  user_answer, is_pass, is_done)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  return await executeQuery(db, insertQuery, [
    data.type,
    data.course,
    data.total,
    data.total_correct,
    data.total_false,
    data.time_second,
    data.user_answer,
    data.is_pass,
    data.is_done,
  ]);
}

async function insertDataTrafficGroup(db, data) {
  const insertQuery = `INSERT INTO TrafficGroups(group_id, name, info)
                         VALUES (?, ?, ?)`;

  return await executeQuery(db, insertQuery, [
    data['Mã số'],
    data['Tên nhóm'],
    data['Thông tin'],
  ]);
}

async function insertDataTrafficSign(db, data) {
  const insertQuery = `INSERT INTO TrafficSigns(image_code, traffic_sign_code, name, content, group_id)
                         VALUES (?, ?, ?, ?, ?)`;

  return await executeQuery(db, insertQuery, [
    data['Mã ảnh'],
    data['Số hiệu biển'],
    data['Tên biển'],
    data['Ý nghĩa'],
    data['Nhóm'],
  ]);
}

async function updateDataExam(db, data) {
  const updateQuery =
    `UPDATE ExamHistorys
         SET total_correct = ?,
             total_false   = ?,
             time_second   = ?,` +
    ' user_answer = ?, is_pass = ?, is_done = ? WHERE type = ? AND course = ?';

  // console.log(updateQuery)
  return await executeQuery(db, updateQuery, [
    data.total_correct,
    data.total_false,
    data.time_second,
    data.user_answer,
    data.is_pass,
    data.is_done,
    data.type,
    data.course,
  ]);
}

async function updateAllDataExam(db, type) {
  const updateQuery = `UPDATE ExamHistorys
                         SET total_correct = 0,
                             total_false   = 0,
                             time_second   = 0,
                             user_answer   = "",
                             is_pass       = false,
                             is_done       = false
                         WHERE type = ?`;
  // console.log(updateQuery)
  return await executeQuery(db, updateQuery, [type]);
}

async function deleteAllData(db) {
  var isDeleted = true;
  await executeQuery(db, 'DROP TABLE Questions').catch(error => {
    isDeleted = false;
  });
  await executeQuery(db, 'DROP TABLE QuestionTypes').catch(error => {
    isDeleted = false;
  });
  await executeQuery(db, 'DROP TABLE TrafficGroups').catch(error => {
    isDeleted = false;
  });
  await executeQuery(db, 'DROP TABLE TrafficSigns').catch(error => {
    isDeleted = false;
  });

  await executeQuery(db, 'DROP TABLE ExamHistorys').catch(error => {
    isDeleted = false;
  });

  return isDeleted;
}

async function getAllTrafficGroups(db) {
  var data = [];
  try {
    const query = 'SELECT * FROM TrafficGroups';

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function getAllTrafficSigns(db) {
  var data = [];
  try {
    const query = 'SELECT * FROM TrafficSigns';

    let selectQuery = await executeQuery(db, query);

    var rows = selectQuery.rows;

    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }

  return data;
}

async function get50Question(db) {
  var data = [];
  try {
    let query = 'SELECT * FROM Questions ORDER BY id ASC LIMIT 50';
    let selectQuery = await executeQuery(db, query);
    var rows = selectQuery.rows;
    for (let i = 0; i < rows.length; i++) {
      let item = rows.item(i);
      data.push(item);
    }
  } catch (error) {
    // console.log(error)
  }
  return data;
}

export default {
  getDBConnection,
  createTableVersion,
  createTableQuestion,
  createTableQuestionType,
  createTableTrafficGroup,
  createTableTrafficSign,
  getAllQuestions,
  getVersion,
  insertDataQuestions,
  insertDataQuestionType,
  insertDataTrafficGroup,
  insertDataTrafficSign,
  deleteAllData,
  getNumberTests,
  getAllQuestionType,
  getAllExam,
  getQuestionsByCourse,
  getQuestionByType,
  getAllTrafficGroups,
  getAllTrafficSigns,
  get50Question,
  getQuestionRandomByType,
  createTableExamHistory,
  updateVersion,
  insertDataExam,
  updateDataExam,
  updateAllDataExam,
};
