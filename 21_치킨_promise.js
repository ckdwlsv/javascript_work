const 주문 = function(){
  return new Promise(function(resolve, reject){
    setTimeout(()=>{
      resolve('치킨주문완료')
    },2000)
  })
}

const 배달 = function(){
  return new Promise(function(resolve, reject){
    setTimeout(()=>{
      resolve('배달완료')
    },2000)
  })
}

const 먹기 = function(){
  return new Promise(function(resolve, reject){
    setTimeout(()=>{
      resolve('맛있게 먹기')
    },2000)
  })
}

//실행
주문()
// 주문이 잘 실행 되면 결과를 then의 result로 전달
  .then((result)=>{
    console.log(result);
    return 배달();
  })
  .then((result)=>{
    console.log(result)
    return 먹기();
  })
  .then((result)=>{
    console.log(result)
  })
