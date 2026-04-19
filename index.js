let clickCounter = 0;

const increaseBtn = document.querySelector('#increase');
const decreaseBtn = document.querySelector('#decrease');
const resetBtn = document.querySelector('#resetBtn');

const displayCounter = document.querySelector('#counterDisplay');

increaseBtn.addEventListener('click', () => {
    clickCounter++;
    displayCounter.innerHTML = clickCounter;
});
decreaseBtn.addEventListener('click', () => {
    clickCounter--;
    displayCounter.innerHTML = clickCounter;
});
resetBtn.addEventListener('click', () => {
    clickCounter = 0;
    displayCounter.innerHTML = clickCounter;
});