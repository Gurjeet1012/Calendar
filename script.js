
const currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
let today = currentDate.getDate();

const months = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december"
];

const monthHeading = document.querySelector(".month");


// NEW: Load events from localStorage

const events = JSON.parse(localStorage.getItem("calendarEvents")) || {};

const eventPopup = document.querySelector("#eventPopup");
const eventType = document.querySelector("#eventType");
const selectedDateText = document.querySelector("#selectedDate");

let selectedDateKey = null;


function render() {
  monthHeading.innerHTML = `${months[currentMonth]} ${currentYear}`;

  const dates = document.getElementsByClassName("days");
  dates[0].replaceChildren();


  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const totalDaysOfMonth = new Date(
    currentYear, currentMonth + 1, 0
  ).getDate();

  const prevMonthTotalDays = new Date(
    currentYear, currentMonth, 0
  ).getDate();


  const totalBoxes = Math.ceil(
    (firstDay + totalDaysOfMonth) / 7
  ) * 7;


  // Create only required boxes

  for (let i = 0; i < totalBoxes; i++) {

    const newDiv = document.createElement("div");

    newDiv.className = "date";

    let date;

    //previous month

    if (i < firstDay) {
      date = prevMonthTotalDays - firstDay + i + 1;
      newDiv.style.color = "gray";

      // next month date

    } else if (i >= firstDay + totalDaysOfMonth) {
      date = i - (firstDay + totalDaysOfMonth) + 1;
      newDiv.style.color = "gray";

      // current month

    } else {
      date = i - firstDay + 1;

      if (
        date === today &&
        currentMonth === currentDate.getMonth() &&
        currentYear === currentDate.getFullYear()
      ) {
        newDiv.style = "color: white; background-color: blue";
      }
    }

    newDiv.innerHTML = date;


    // Actual date for event identification

    const cellDate = new Date(
      currentYear,
      currentMonth,
      i - firstDay + 1
    );

    const dateKey = [
      cellDate.getFullYear(),
      String(cellDate.getMonth() + 1).padStart(2, "0"),
      String(cellDate.getDate()).padStart(2, "0")
    ].join("-");


    // emoji

    if (events[dateKey]) {

      const emoji = document.createElement("span");
      emoji.className = "event-icon";

      if (events[dateKey] === "birthday") {
        emoji.innerHTML = "🎂";
      }

      else if (events[dateKey] === "anniversary") {
        emoji.innerHTML = "❤️";
      }

      newDiv.append(emoji);
    }


    //dropdown

    newDiv.addEventListener("click", () => {

      selectedDateKey = dateKey;

      selectedDateText.innerHTML = cellDate.toDateString();

      eventType.value = events[dateKey] || "";

      eventPopup.style.display = "block";

    });


    dates[0].append(newDiv);
  }
}


const prev = () => {
  currentMonth--;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }

  render();
};


const next = () => {
  currentMonth++;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }

  render();
};


document.querySelector("#prev").addEventListener("click", prev);
document.querySelector("#next").addEventListener("click", next);


//localStorage

document.querySelector("#saveEvent").addEventListener("click", () => {

  const selectedEvent = eventType.value;

  if (selectedEvent) {
    events[selectedDateKey] = selectedEvent;
  }

  else {
    delete events[selectedDateKey];
  }

  localStorage.setItem(
    "calendarEvents",
    JSON.stringify(events)
  );

  eventPopup.style.display = "none";

  render();

});


// Close popup

document.querySelector("#closePopup").addEventListener("click", () => {

  eventPopup.style.display = "none";

});


render();
