let numberOfContainer = document.querySelector(".numberOfContainer")
let circle=document.querySelector(".circle")
let targetValue=document.querySelector(".targetValue")
let timerValue=document.querySelector(".timerValue")
let ScoreValue=document.querySelector(".ScoreValue")
let timer=60;
setInterval(()=>{
    if(timer>=0){
        timerValue.innerText=timer
    }
    else if(timer==-1){
        numberOfContainer.innerHTML=``
        let div=document.createElement("div")
        div.innerHTML=`
        
        <p style="background-color: floralwhite; border: 1px solid black; border-radius: 12px ; padding: 10px; box-shadow: 3px 3px 5px rgb(195, 195, 248); font-size:40px;">Game Over</p><br>
      <p style="background-color: floralwhite; border: 1px solid black; border-radius: 12px ; padding: 10px; box-shadow: 3px 3px 5px rgba(136, 208, 244, 1);">  Your Score is:-${ScoreValue.innerText} </p><br>
       <p style="background-color: floralwhite; border: 1px solid black; border-radius: 12px ; padding: 7px; box-shadow: 3px 3px 5px rgba(69, 69, 243, 1);">Refresh Page for Play again..</p>
        `
        numberOfContainer.append(div)
        

    }
timer--
},1000)
 let target;
function generateTarger(){
target=Math.ceil(Math.random()*10)
targetValue.innerText=target

}
generateTarger()
let noOfCircles=55;
for(let i=0;i<noOfCircles;i++){
    let circl=document.createElement("div")
    circl.classList.add("circle")
    let number=Math.ceil(Math.random()*10)
    circl.innerText=number
    numberOfContainer.append(circl)
}
numberOfContainer.addEventListener('click', function(e){
if(e.target.className==='circle'){

let number=Number(e.target.innerText)
if(target===number){
    let sv=Number(ScoreValue.innerText)
    sv=sv+10
    ScoreValue.innerText=sv
}   
generateTarger()

}

})
