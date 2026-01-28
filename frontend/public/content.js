// public/content.js

console.log("Attendance Viewer: Content script loaded.");

/* ===============================
   Login Check
================================ */

function checkLoginStatus() {
  const isLoginPage = location.pathname.includes("/login");
  const hasDashboardElement =
    document.querySelector("nav") ||
    document.body.innerText.includes("Logout");

  return !isLoginPage && !!hasDashboardElement;
}

/* ===============================
   Chrome Listener
================================ */

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "CHECK_LOGIN") {
    sendResponse({ loggedIn: checkLoginStatus() });
    return true;
  }

  if (request.type === "FETCH_ATTENDANCE") {
    fetchAttendanceData()
      .then((data) => sendResponse({ success: true, data }))
      .catch((err) =>
        sendResponse({ success: false, error: err.message })
      );
    return true;
  }
});

/* ===============================
   Main Fetch
================================ */

async function fetchAttendanceData() {
  const result = {
    profile: {},
    attendance: { attendanceCourseComponentInfoList: [] },
    scraped: true,
  };

  /* ---------- Profile (UI scrape) ---------- */
  try {
    const text = document.body.innerText;
    result.profile = {
      studentName:
        text.match(/Name\s*:\s*(.*)/)?.[1]?.trim() ||
        text.match(/Welcome\s+(.*)/)?.[1]?.trim() ||
        "Student",
      userName:
        text.match(/Registration\s+Number\s*:\s*(\d+)/)?.[1] || "",
    };
  } catch {
    console.warn("Profile scrape failed");
  }

  /* ---------- Attendance Table ---------- */
  const scrapedCourses = await waitAndScrapeTable();

  result.attendance.attendanceCourseComponentInfoList =
    scrapedCourses.map((c) => ({
      courseName: c.courseName,
      attendanceCourseComponentNameInfoList: [
        {
          componentName: c.componentName,
          numberOfPeriods: c.totalClasses,
          numberOfPresent: c.presentClasses,
          numberOfSpecial: c.specialClasses,
          presentPercentage: c.percentage,
        },
      ],
    }));

  // 🔥 CRITICAL: Only cache when valid data exists (prevents cache poisoning)
  if (scrapedCourses.length > 0) {
    try {
      await chrome.storage.local.set({
        attendanceData: {
          data: result,
          timestamp: Date.now(),
          url: location.href
        }
      });
      console.log("✅ Attendance data cached successfully");
    } catch (err) {
      console.warn("Failed to cache attendance data:", err);
    }
  }

  return result;
}

/* ===============================
   Wait for Table (SPA Safe)
================================ */

function waitAndScrapeTable(timeout = 3000) {
  return new Promise((resolve) => {
    const start = Date.now();

    const check = () => {
      const table = document.querySelector("table");
      if (table) {
        resolve(scrapeAttendanceFromTable());
      } else if (Date.now() - start > timeout) {
        console.warn("Attendance table not found");
        resolve([]);
      } else {
        requestAnimationFrame(check);
      }
    };

    check();
  });
}

/* ===============================
   Robust Table Scraper
================================ */

function scrapeAttendanceFromTable() {
  const rows = document.querySelectorAll("tbody > tr");
  const data = [];
  const seen = new Set();

  rows.forEach(row => {
    const outerTds = row.querySelectorAll(":scope > td");
    if (outerTds.length < 3) return;

    const courseName = outerTds[1]?.innerText.trim();
    if (!courseName) return;

    // 🔥 nested table
    const innerTable = outerTds[2].querySelector("table");
    if (!innerTable) return;

    const innerRow = innerTable.querySelector("tr");
    if (!innerRow) return;

    const innerTds = innerRow.querySelectorAll("td");
    if (innerTds.length < 6) return;

    const text = i => innerTds[i]?.innerText.trim() || "";
    const num  = i => parseInt(text(i)) || 0;

    const componentName = text(0);
    const present = num(2);
    const special = num(3);
    const total = num(4);

    const percentage =
      total > 0
        ? Math.round(((present + special) / total) * 1000) / 10
        : 0;

    const key = `${courseName}__${componentName}`;
    if (seen.has(key)) return;
    seen.add(key);

    data.push({
      courseName,
      componentName,
      presentClasses: present,
      specialClasses: special,
      totalClasses: total,
      percentage,
    });
  });

  return data;
}
