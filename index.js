// const calendar = document.getElementById("calendar");

// const year = new Date().getFullYear();
// const month = new Date().getMonth();

// const daysInMonth = new Date(year, month + 1, 0).getDate();

// for (let day = 1; day <= daysInMonth; day++) {
//     const div = document.createElement("div");

//     const label = document.createElement("label");
//     label.textContent = day;

//     const checkbox = document.createElement("input");
//     checkbox.type = "checkbox";

//     div.appendChild(label);
//     div.appendChild(checkbox);

//     calendar.appendChild(div);
// }


const calendar=document.getElementById("calendar");

const year=new Date().getFullYear();
const month=new Date().getMonth();

const daysinMonth=new Date(year,month+1,0).getDate();