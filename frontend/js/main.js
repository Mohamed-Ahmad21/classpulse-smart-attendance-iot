// ============================
// APIs
// ============================

const TEMP_API_URL =
  "https://xcnrqhodp9.execute-api.us-east-1.amazonaws.com/prod/data?patient_id=P001";

const ATTENDANCE_API_URL =
  "https://xcnrqhodp9.execute-api.us-east-1.amazonaws.com/prod/attendance";


// ============================
// Attendance Form Submit
// ============================

const form = document.getElementById("attendanceForm");

if (form) {
  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const msg = document.getElementById("msg");

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const section = document.getElementById("studentSection").value.trim();
    const studentNumber = document.getElementById("studentNumber").value.trim();

    if (!name || !email || !section || !studentNumber) {
      msg.innerHTML = "<span style='color:red'>Please fill all fields.</span>";
      return;
    }

    const attendanceData = {
      name: name,
      email: email,
      section: section,
      student_number: studentNumber
    };

    try {
      msg.innerHTML = "<span style='color:#777'>Submitting...</span>";

      const response = await fetch(ATTENDANCE_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(attendanceData)
      });

      const data = await response.json();
      console.log("Attendance response:", data);

      if (!response.ok) {
        msg.innerHTML = "<span style='color:red'>Failed to submit attendance.</span>";
        return;
      }

      msg.innerHTML = "<span style='color:green'>Attendance Submitted ✔</span>";
      form.reset();

    } catch (error) {
      console.error("Attendance error:", error);
      msg.innerHTML = "<span style='color:red'>Connection Error</span>";
    }
  });
}


// ============================
// Live Temperature
// ============================

const tempEl = document.getElementById("tempValue");
const statusEl = document.getElementById("tempStatus");
const lastUpdateEl = document.getElementById("lastUpdate");

async function loadTemperature() {
  if (!tempEl || !statusEl) return;

  try {
    const response = await fetch(TEMP_API_URL, {
      method: "GET",
      cache: "no-store"
    });

    const data = await response.json();

    if (!response.ok || data.temperature === undefined) {
      tempEl.innerText = "--";
      statusEl.innerText = "No Data";
      statusEl.style.color = "gray";
      return;
    }

    const temperature = Number(data.temperature);

    tempEl.innerText = temperature.toFixed(1);

    if (data.status === "normal") {
      statusEl.innerText = "Normal Temperature";
      statusEl.style.color = "green";
    } else {
      statusEl.innerText = "High Temperature";
      statusEl.style.color = "red";
    }

    if (lastUpdateEl && data.timestamp) {
      const date = new Date(data.timestamp);
      lastUpdateEl.innerText = "Last update: " + date.toLocaleTimeString();
    }

  } catch (error) {
    console.error("Temperature error:", error);

    tempEl.innerText = "--";
    statusEl.innerText = "Connection Error";
    statusEl.style.color = "red";
  }
}

if (tempEl) {
  loadTemperature();
  setInterval(loadTemperature, 5000);
}


// ============================
// Admin Attendance List
// ============================

const attendanceList = document.getElementById("attendanceList");
const footerCount = document.getElementById("footerCount");
const searchBox = document.querySelector(".search-box");

let attendanceItems = [];

async function loadAttendanceRecords() {
  if (!attendanceList) return;

  try {
    const response = await fetch(ATTENDANCE_API_URL, {
      method: "GET",
      cache: "no-store"
    });

    const data = await response.json();
    console.log("Attendance list:", data);

    if (!response.ok) {
      attendanceList.innerHTML = "<p style='color:red'>Failed to load attendance records.</p>";
      return;
    }

    attendanceItems = data.items || [];
    renderAttendance(attendanceItems);

  } catch (error) {
    console.error("Admin attendance error:", error);
    attendanceList.innerHTML = "<p style='color:red'>Connection Error</p>";
  }
}

function renderAttendance(items) {
  if (!attendanceList) return;

  if (items.length === 0) {
    attendanceList.innerHTML = "<p style='color:#777'>No attendance records yet.</p>";

    if (footerCount) {
      footerCount.innerText = "Showing 0 students";
    }

    return;
  }

  attendanceList.innerHTML = items.map(item => {
    const date = item.timestamp ? new Date(item.timestamp) : null;
    const time = date ? date.toLocaleTimeString() : "--";

    return `
      <div class="student-card">
        <div>
          <h6>${item.name} <span class="present">${item.status || "PRESENT"}</span></h6>
          <p>${item.email}</p>
        </div>
        <div>
          <p>Section: ${item.section}</p>
          <p>Number: ${item.student_number}</p>
          <p>${time}</p>
        </div>
      </div>
    `;
  }).join("");

  if (footerCount) {
    footerCount.innerText = `Showing ${items.length} attendance records`;
  }
}

if (attendanceList) {
  loadAttendanceRecords();
  setInterval(loadAttendanceRecords, 5000);
}


// ============================
// Search
// ============================

if (searchBox) {
  searchBox.addEventListener("input", function() {
    const searchValue = searchBox.value.toLowerCase().trim();

    const filtered = attendanceItems.filter(item => {
      return (
        item.name.toLowerCase().includes(searchValue) ||
        item.email.toLowerCase().includes(searchValue) ||
        item.section.toLowerCase().includes(searchValue) ||
        String(item.student_number).toLowerCase().includes(searchValue)
      );
    });

    renderAttendance(filtered);
  });
}