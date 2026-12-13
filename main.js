// https://www.w3schools.com/js/tryit.asp?filename=tryjs_timing_clock, not vibecoded just plagiarized, like a real programer should do
function startTime() {
    const today = new Date();
    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    m = checkTime(m);
    s = checkTime(s); // we'll still calculate seconds, because i might add em later
    // forgot to edit that comment after i actually implemented the seconds display LOL
    let preferred_time_format = window.getComputedStyle(document.body).getPropertyValue('--time-format');
    if (preferred_time_format == "24") {
        document.getElementById('ampm').className = 'do_not_display';
        h = checkTime(h);
    } else {
        is_pm = (h >= 12) ? true : false; // to be used in a more fancy function not just appended to text, easiest to format this way for that context specifically
        h = (h % 12) || 12; // https://stackoverflow.com/a/17003244
        if (is_pm) {
            document.getElementById('am').className = 'inactive';
            document.getElementById('pm').className = '';
        } else {
            document.getElementById('am').className = '';
            document.getElementById('pm').className = 'inactive';
        }
    }
    // set these later, so anything placed in the above if/else applies to the HTML
    document.getElementById('clock').innerHTML =  h + ":" + m;
    document.getElementById('secs').innerHTML = ":"+s;

    let day = today.getDate();
    let month = today.getMonth() + 1;
    let year = today.getFullYear();
    let shortyear = window.getComputedStyle(document.body).getPropertyValue('--use-shortyear');
    if (shortyear == "true") {
        year = year.toString().substring(2);
    }

    let date = []

    const order = window.getComputedStyle(document.body).getPropertyValue('--date-format');
    const should_append_zeroes = window.getComputedStyle(document.body).getPropertyValue('--date-append-zeroes');
    // surely there's a better way to go about this
    for (let i = 1; i < 4; i++) {
        if (order.charAt(i) == "d") {
            date[i] = day
        } else if (order.charAt(i) == "m") {
            date[i] = month
        } else if (order.charAt(i) == "y") {
            date[i] = year
        }
        if (should_append_zeroes) {
            date[i] = checkTime(date[i])
        }
    }

    let date_separator = window.getComputedStyle(document.body).getPropertyValue('--date-separator');

    document.getElementById('calendar').innerHTML = date[1] + date_separator + date[2] + date_separator + date[3];
    setTimeout(startTime, 1000);
}

function checkTime(i) {
    if (i < 10) {i = "0" + i};  // add zero in front of numbers < 10
    return i;
}
