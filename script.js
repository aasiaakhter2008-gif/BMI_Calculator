function calculate(){
    let weight = document.getElementById('weight').value;
    let height = document.getElementById('height').value;
    let first = document.getElementById('first');
    let second = document.getElementById('second');

    let total = weight / ((height / 100)**2);

    let round = total.toFixed(2);

    first.innerText = `Your total BMI is = ${round} 📊`;

    if(total <= 25){
        second.innerText = "You are underweight 🦴"
    }else if(total <= 29){
        second.innerText = "You are healthyweight 💪✨"
    }else if(total >= 29){
        second.innerText = "You are overweight 🍔"
    }
}

// 🌙 / ☀️ Theme Switcher Logic
function toggleTheme() {
    let body = document.body;
    let themeBtn = document.getElementById("theme-toggle");
    
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
        themeBtn.innerText = "☀️";
    } else {
        themeBtn.innerText = "🌙";
    }
}