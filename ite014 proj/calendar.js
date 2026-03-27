let date = new Date();

function renderCalendar() {
    date.setDate(1);
    const monthDays = document.getElementById("calendarDays");
    const monthDisplay = document.getElementById("monthDisplay");
    
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const prevLastDay = new Date(date.getFullYear(), date.getMonth(), 0).getDate();
    const firstDayIndex = date.getDay();
    const months = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

    monthDisplay.innerText = months[date.getMonth()];
    let days = "";

    // Empty spaces for previous month
    for (let x = firstDayIndex; x > 0; x--) {
        days += `<div class="day prev-date"></div>`;
    }

    // Actual days of the month
    for (let i = 1; i <= lastDay; i++) {
        days += `<div class="day" onclick="selectDate(${i})">${i}</div>`;
    }

    monthDays.innerHTML = days;
}

function changeMonth(dir) {
    date.setMonth(date.getMonth() + dir);
    renderCalendar();
}

function selectDate(day) {
    const month = document.getElementById("monthDisplay").innerText;
    const year = 2026; // Or your current year
    const fullDate = `${month} ${day}, ${year}`;
    
    localStorage.setItem("selectedBookingDate", fullDate);
    window.location.href = "payment.html";
}

renderCalendar();