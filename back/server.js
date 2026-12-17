const express = require('express');
const cors = require('cors');
const path = require('path');
// const oracledb = require('oracledb');
const db = require("./db");

const app = express();
app.use(cors());

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로

let connetction;

// 
app.get('/student', async (req, res) => {
  const { } = req.query;
  try {
    
    const result = await connection.execute(`SELECT * FROM STUDENT`);
    //console.log(result.rows);
    const columnNames = result.metaData.map(column => column.name);
    //console.log(columnNames);
    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    //console.log(rows); 
    res.json({
        result : "success",
        list : rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.get('/student/:stuNo', async (req, res) => {
  const { stuNo } = req.params;
  try {
    let query = `SELECT * FROM STUDENT WHERE STU_NO = '${stuNo}'`

    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);

    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj; 
    });
    res.json({
        result: "success",
        info: rows[0] // {}
    }); // [{}]
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.delete('/student/:stuNo', async (req, res) => {
  const { stuNo } = req.params;

  try {
    await connection.execute(
      `DELETE FROM STUDENT WHERE STU_NO = :stuNo`, // 문자열이든 숫자든 :stuNo 같이 :로 자동변환해줌.
      [stuNo],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});



// 서버 시작
async function startServer() {
    await db.init(); // await은 이 작업이 끝날 때까지 기다리겠다는 의미. 그래서 다음 코드 실행하는 비동기 제어해줌.
    // await 쓸거면 함수 이름 앞에 async도 짝꿍으로 같이 써줘야 함.
    connection = await db.getConnection();
    app.listen(3000, () => {
    console.log('Server is running on port 3000');
    });
}

startServer();


