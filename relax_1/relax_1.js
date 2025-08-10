const btn = document.querySelector("#btn");
const timer= 2;
let amountTime = timer * 60;
btn.addEventListener("click", startPlaing);
function startPlaing(){
  btn.style.display = "none";
  document.querySelector("#player").play();
  document.querySelector("#myVideo").play();
  document.querySelector("#par").style.display = "block";
  calculateTime()
}

function calculateTime(){
  const countdown = document.querySelector("#par");
  let minutes = Math.floor(amountTime/60);
  let seconds = amountTime%60;
    if (seconds<10){
      seconds = "0" + seconds;
    }
  countdown.textContent = `${minutes} : ${seconds}`;
  amountTime--;
    if(amountTime<0){
      amountTime = 0;
      stopTimer();
      document.querySelector("#player").pause();
      document.querySelector("#myVideo").pause();
    }
    
  }

let timerId = setInterval(calculateTime, 1000);

function stopTimer(){
  clearInterval(timerId);
}

