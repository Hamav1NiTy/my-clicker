const dangerBtn = document.getElementById("danger-button");
const mainTitle = document.getElementById('main-title');
const screamerBox = document.getElementById("screamer-box");
const screamerSound = document.getElementById("screamer-sound");
const clickCountSpan = document.getElementById("click-count");

let clicks = 0;

dangerBtn.addEventListener('click', () => {
    clicks = clicks + 1; 
    clickCountSpan.innerText = clicks; 

   
    if (clicks === 1) {
        mainTitle.innerText = "Продолжай кликать";
        mainTitle.style.color = "green";
    } 
    else if (clicks === 2) {
        mainTitle.innerText = "Продолжай кликать";
        mainTitle.style.color = "green";
    } 
    else if (clicks === 3) {
        mainTitle.innerText = "Продолжай кликать";
        mainTitle.style.color = "green";
    } 
    else if (clicks === 4) {
        mainTitle.innerText = "Остановись";
        mainTitle.style.color = "orange"; 
    } 
   
    else if (clicks >= 5) {
        mainTitle.innerText = "Не нажимай эту кнопку!";
        mainTitle.style.color = "crimson";
        mainTitle.style.fontSize = "70px";
        dangerBtn.style.display = "none"; 

        
        setTimeout(() => {
            mainTitle.innerText = "SYSTEM ERROR: CRITICAL FAILURE...";
            
            const blinkTimer = setInterval(() => {
                if (document.body.style.backgroundColor === "black") {
                    document.body.style.backgroundColor = "crimson";
                    mainTitle.style.color = "black";
                } else {
                    document.body.style.backgroundColor = "black";
                    mainTitle.style.color = "crimson";
                }
            }, 100);

          
            setTimeout(() => {
                clearInterval(blinkTimer); 
                document.body.style.backgroundColor = "black";
                mainTitle.innerText = ""; 
                screamerBox.style.display = "block"; 
                screamerSound.volume = 1.0; 
                screamerSound.play(); 
            }, 1500);

            
            setTimeout(() => {
                window.location.replace("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
            }, 4500);
            
        }, 600);
    }
});
