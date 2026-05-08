fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
  .then((response) => {
    // JSON 타입으로 받은 데이터를 자바스크립트의 ㅒㅠㅓㄷㅊㅅfh qusghks
    // json()
    // return response.text();
    return response.json();
  })
  .then((data)=>{
    console.log(data)
  })
  .catch((err)=>{
    console.log('Error!!')
  })
console.log('데이터를 다 박도 실행하고 싶어요.')