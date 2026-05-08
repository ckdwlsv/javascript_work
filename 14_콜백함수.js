// 콜백(Callback) 함수 : 나중에 필요할 때 실행될 함수
// 특정 조건이 만족 된 후 실행되는 함수
function greet(name, callback) {
  console.log('안녕하세요, '+name+'님!');
  callback();
}

function afterGreeting(){
  console.log('오늘 하루도 좋은 하루 되세요!');
}

function beforeGreeting(){
  console.log('오늘 하루도 고생셨어요!');
}

greet('철수', afterGreeting); // 함수를 인자로 전달( 호출X, 참조만)
greet('철수', beforeGreeting);

console.log('--------------------------------');
// setTimeout 함수는 특정 시간 이후에 실행할 함수를 정의
let t_1 = setTimeout(function(){
  console.log('3초가 지났어요')
}, 3000);
console.log('--------------------------------');
// 함수의 참조를 전달
function sayHello(){
  console.log('안녕하세요!!!')
}
let t_2 = setTimeout(sayHello, 2000);

//타이머 취소하기
clearTimeout(t_1)
