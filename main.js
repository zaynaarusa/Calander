function updateCalendar() {
    let today = new Date();

    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let day = days[today.getDay()];
    let month = months[today.getMonth()];
    let date = today.getDate();
    let year = today.getFullYear();

    document.getElementById("calendar").innerHTML =
        `${day}, ${date} ${month} ${year}`;
}


updateCalendar();


setInterval(updateCalendar, 1000 * 60 * 60);
