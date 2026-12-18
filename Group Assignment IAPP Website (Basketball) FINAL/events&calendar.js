// 1. Store events by date (YYYY-MM-DD)
const eventsData = {
    "2026-12-12": { title: "3-on-3 Winter Clash" },
    "2026-12-19": { title: "Elite Camp Weekend" },
    "2026-12-23": { title: "Alumni Charity Game" }
};

// 2. Start on December 2026 (Month is 0-indexed: 11 = December)
let currentYear = 2026;
let currentMonth = 11;

// Automatically get today's date in YYYY-MM-DD format
const now = new Date();
const todayString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

// 3. Get HTML elements
const calendarGrid = document.getElementById("calendarGrid");
const monthYearDisplay = document.getElementById("monthYearDisplay");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

// 4. Render the calendar grid
function renderCalendar(year, month) {
    calendarGrid.innerHTML = "";
    monthYearDisplay.textContent = `${monthNames[month]} ${year}`;

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Add blank cells before the 1st of the month
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyCell = document.createElement("div");
        calendarGrid.appendChild(emptyCell);
    }

    // Add numbered day cells
    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement("div");
        cell.classList.add("day-cell");

        const formattedMonth = String(month + 1).padStart(2, "0");
        const formattedDay = String(day).padStart(2, "0");
        const dateKey = `${year}-${formattedMonth}-${formattedDay}`;

        const dayNumber = document.createElement("span");
        dayNumber.classList.add("day-number");
        dayNumber.textContent = day;
        cell.appendChild(dayNumber);

        // Highlight today's actual date
        if (dateKey === todayString) {
            cell.classList.add("today");
            const todayTag = document.createElement("span");
            todayTag.classList.add("today-label");
            todayTag.textContent = "TODAY";
            cell.appendChild(todayTag);
        }

        // Mark dates that have events
        if (eventsData[dateKey]) {
            if (dateKey !== todayString) {
                cell.classList.add("event-circle");
            }

            const dot = document.createElement("span");
            dot.classList.add("event-dot");
            cell.appendChild(dot);

            // Find matching event card and get its tag
            const matchingCard = document.querySelector(`.event-card[data-event-date="${dateKey}"]`);
            const tagText = matchingCard ? matchingCard.dataset.eventTag : "";

            if (tagText) {
                const tag = document.createElement("span");
                tag.classList.add("event-tag");
                tag.textContent = tagText;
                cell.appendChild(tag);
            }

            cell.addEventListener("click", () => highlightEventCard(dateKey));
        }

        calendarGrid.appendChild(cell); // <-- IMPORTANT: append cell to grid
    } // <-- closes for loop
} // <-- closes renderCalendar

// 5. Highlight matching event card when date is clicked
function highlightEventCard(dateKey) {
    const cards = document.querySelectorAll(".event-card");
    cards.forEach(card => {
        card.classList.remove("highlight");
        if (card.dataset.eventDate === dateKey) {
            card.classList.add("highlight");
            card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
}

// 6. Previous and Next month buttons
prevMonthBtn.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar(currentYear, currentMonth);
});

nextMonthBtn.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar(currentYear, currentMonth);
});

// Load initial calendar
renderCalendar(currentYear, currentMonth);