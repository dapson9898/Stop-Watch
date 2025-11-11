let lapArray = [];
let repeat;

function start() {
    repeat = setInterval(stopwatch, 1000);
    startButton.disabled = true;
    resetButton.disabled = true;
}

function stop() {
    repeat = clearTimeout(repeat);
    startButton.disabled = false;
    resetButton.disabled = false;
}

function clearAll() {
    seconds.innerText = "00";
    minutes.innerText = "00";
    hours.innerText = "00";
}

function reset() {
    lapArray = [];
    displayLaps();
    clearAll();
}

function stopwatch() {
    let seconds = Number(document.getElementById("seconds").innerText);
    let minutes = Number(document.getElementById("minutes").innerText);
    let hours = Number(document.getElementById("hours").innerText);

    let secondsTag = document.getElementById("seconds");
    let minutesTag = document.getElementById("minutes");
    let hoursTag = document.getElementById("hours");

    seconds++;
    if (seconds == 60) {
        seconds = 0;
        secondsTag.innerText = seconds;
        minutes++;
        minutesTag.innerText = minutes;
        if (minutes == 60) {
            minutes = 0;
            minutesTag.innerText = minutes;
            hours++;
            hoursTag.innerText = hours;
        }
    } else {
        secondsTag.innerText = seconds;
    }
}
function lap() {
    let seconds = Number(document.getElementById("seconds").innerText);
    let minutes = Number(document.getElementById("minutes").innerText);
    let hours = Number(document.getElementById("hours").innerText);
    let date = new Date();
    date = date.toLocaleTimeString();

    lapArray.push({
        hours: hours,
        minutes: minutes,
        seconds: seconds,
        time: date,
    });
    displayLaps();
}

function displayLaps() {
    if (lapArray.length == 0) {
        laps.innerHTML = ``;
    } else {
        laps.innerHTML = `
            <h1>Laps</h1>
            <table border="1" id="lapsTable">
                            <tr>
                                <th>S/N</th>
                                <th>Lap</th>
                                <th>Time</th>
                                </tr>
                                </table>`;

        console.log(lapArray);
        console.log(lapArray[0].seconds);
        lapArray.map((array, index) => {
            lapsTable.innerHTML += `
                                <tr>
                                    <td>${index + 1}</td>
                                    <td>${array.hours}hrs : ${
                array.minutes
            }mins : ${array.seconds}secs</td>
                                    <td>${array.time}</td>
                                </tr>`;
        });
    }
}
