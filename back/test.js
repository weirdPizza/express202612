// npm 
// node_modules는 깃에 못올림 파일 수 너무 많아서 업로드 힘들어서.
// 그래서 패키지.json을 보고 다운 명령어 입력하면 복원 가능!

const figlet = require('figlet');

figlet.text(
  "Boo!",
  {
    font: "Crazy",
    horizontalLayout: "default",
    verticalLayout: "default",
    width: 80,
    whitespaceBreak: true,
  },
  function (err, data) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
    //console.log(figlet.fontsSync());
  }
);