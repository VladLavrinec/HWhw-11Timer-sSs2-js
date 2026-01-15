let time2 = 30000;
let timer2 = null;

document.getElementById("start").onclick = function () {
    if (timer2 != null) return;

    time2 = 30000; // reset when starting
    document.getElementById("time2").innerText = "30.000";
    document.getElementById("start").disabled = true;
    document.getElementById("box").className = "";

    timer2 = setInterval(function () {
        time2 = time2 - 20;

        if (time2 < 0) time2 = 0;

        document.getElementById("time2").innerText = (time2 / 1000).toFixed(3);

        if (time2 <= 10000) {
            document.getElementById("box").className = "animate";
        }

        if (time2 == 0) {
            clearInterval(timer2);
            timer2 = null;
            document.getElementById("start").disabled = false;
            document.getElementById("box").className = "";
            alert("Час вийшов");
        }

    }, 20);
};
