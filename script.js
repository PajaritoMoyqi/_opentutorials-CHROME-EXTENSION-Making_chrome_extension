//script.js는 팝업창에서 실행이 되므로 실행환경을 컨텐츠로 옮겨줘야 함!!!
// var bodyText = document.querySelector('body').innerText;
// var bodyNum = bodyText.split(' ').length;
// bodyText.match(new RegExp('(\\b(the|is|was|of)\\b', 'gi'))
// myNum+'/'+bodyNum +'('+ (myNum/bodyNum*100)+'%)';

function matching(user){
  chrome.tabs.executeScript({
    
    code:'document.querySelector("body").innerText;'
    //문자가 들어와야 하는데 만약에 코드에 '가 있으면 에러가 나니까 "를 써준다.
  
  }, function(result){ //execute this callback function with result that is same to code result
    
    var bodyText = result[0];
    var bodyNum = bodyText.split(' ').length;
    var myNum = bodyText.match(new RegExp('\\b('+user+')\\b', 'gi')).length;
    var per = myNum/bodyNum*100;

    document.querySelector('#result').innerText = myNum+'/'+bodyNum +'('+ (per.toFixed(2))+'%)';
  });
}

chrome.storage.sync.get(function(data){
  document.querySelector('#user').value = data.userWords;
  matching(data.userWords);
});

document.querySelector('#user').addEventListener('change', function(){

  var user = document.querySelector('#user').value;

  //크롬 스토리지에 입력값을 저장한다.
  chrome.storage.sync.set({
    "userWords": user
  });

  matching(user);
})