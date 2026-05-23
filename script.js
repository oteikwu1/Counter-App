const counterDisplay = document.querySelector('.counter-display');
const incrementBtn = document.querySelector('.increment-btn');
const decrementBtn = document.querySelector('.decrement-btn');
const resettBtn = document.querySelector('.reset-btn');
const incrmentClicks = document.querySelector('.increment-click');
const decrementClick = document.querySelector('.decrement-click');

let count = 0;
let totalIncementClicks = 0;
let totalDecementClicks = 0;

 function incrmentCount(){
  count >= 15 ? count = 0 :  count++;
  counterDisplay.textContent = count;
  totalIncementClicks++
   incrmentClicks.textContent = totalIncementClicks;
}

function decrementCount(){
      count > 0 ? count-- :  count;
      counterDisplay.textContent = count;
      totalDecementClicks++
      decrementClick.textContent = totalDecementClicks;
}

function resetCount(){
  count = 0;
  counterDisplay.textContent = count;
   totalIncementClicks = 0;
   incrmentClicks.textContent = totalIncementClicks;
    totalDecementClicks = 0;
    decrementClick.textContent = totalDecementClicks;
}
 incrementBtn.addEventListener('click', incrmentCount);
 decrementBtn.addEventListener('click', decrementCount);
 resettBtn.addEventListener('click', resetCount);
