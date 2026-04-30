const codeTest = '코드테스트';
const ive = "'아이브' 장원영";

console.log(ive)
// Escape Character
console.log("아이브 \n 안유진") // \n->개행(줄바꿈)
console.log("아이브 \t 안유진") // \t->탭(4칸)
console.log("아이브 \" 안유진")

// 중요~~~ 백틱(`)
// Template Literal
console.log('--------------------------------')
const groupNamve = '아이브';
//기본 방법
console.log(groupNamve + ': 장원영');
// 백틱 안에 변수를 사용하려면
// ${변수명} ---> 이런 형식 사용
console.log(`${groupNamve} : 장원영
${groupNamve} : 안유진
${groupNamve} : 가을
  `)