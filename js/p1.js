// -------- TASK 1 --------
let time1 = 20;

let timer1 = setInterval(function () {
    time1 = time1 - 1;
    document.getElementById("time1").innerText = time1;

    if (time1 == 10) {
        alert("Залишилось менше половини часу!");
    }

    if (time1 == 0) {
        clearInterval(timer1);
        alert("Час вийшов (Task 1)");
    }
}, 1000);