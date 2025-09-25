const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const autobtn1 = document.getElementById('autobtn1');
const autobtn2 = document.getElementById('autobtn2');
const stopbtn = document.getElementById('stop');
const gobtn = document.getElementById('gobtn');
const slidenumberinput = document.getElementById('slideNumber');
const error = document.getElementById('error');

const rawr = new Audio()
rawr.src = 'wpn_moveselect.mp3'
function say (){
    rawr.play()
}
btn1.addEventListener('mouseover', say)
btn2.addEventListener('mouseover', say)
autobtn1.addEventListener('mouseover', say);
autobtn2.addEventListener('mouseover', say);
gobtn.addEventListener('mouseover', say);
stopbtn.addEventListener('mouseover', say);




let a = 0;
function slideprav () {
        if (a >= 0) {
        a++;
        a %= 5;
        document.documentElement.style.setProperty('--position', `${-520 * a}px`); 
    } else {
        a = 5
    }
} 


btn1.addEventListener('click', slideprav, say)

function slidlev () {
    if (a >= 1) {
        a--;
        a %= 5;
        document.documentElement.style.setProperty('--position', `${-520 * a}px`); 
    } else {
        a = 5
    }
} 

btn2.addEventListener('click', slidlev)

let autoInterval; 

function autoprav() {
    if (autoInterval) {
        clearInterval(autoInterval);
    }
    autoInterval = setInterval(() => {
        if (a >= 1) {
            a++;
            a %= 5;
        } else {
            a = 1; 
        }
        document.documentElement.style.setProperty('--position', `${-520 * a}px`);
    }, 2000);
}

autobtn1.addEventListener('click', autoprav);

function autolef() {
    if (autoInterval) {
        clearInterval(autoInterval);
    }
    autoInterval = setInterval(() => {
        if (a > 0) {
            a--;
            a %= 5;
        } else {
            a = 4;
        }
        document.documentElement.style.setProperty('--position', `${-520 * a}px`);
    }, 2000); 
}

autobtn2.addEventListener('click', autolef);

function stopauto() {
    clearInterval(autoInterval);
}

stopbtn.addEventListener('click', stopauto);

function vvodpolz(){
    error.textContent = ''
    const num = (slidenumberinput.value)
    if (num >= 1 && num <= 5){
        a = num - 1
        document.documentElement.style.setProperty('--position', `${-520 * a}px`);
    } else {
        error.textContent = 'введите число от 1 до 5'
    }
}

gobtn.addEventListener('click', vvodpolz);