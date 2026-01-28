# 📋 Academic Sync - Features at a Glance

## Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🎓 Academic Sync                          📊 [Report] [👤] │
│  Attendance Dashboard                                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🚨 SMART ALERTS (if applicable)                            │
│  ├─ 🚨 CS101: Critically low at 45%                         │
│  └─ ⚠️ MATH201: Below 75% - Currently at 72%               │
│                                                               │
│  📊 ATTENDANCE TREND (Chart)                                │
│  │  %                                                        │
│  │ 100├─────────────────────────────────────               │
│  │  75├─ ─ ─ ─●─────●────●─────● Threshold                │
│  │  50├───●───────●──●────●──●─────────────                │
│  │  25├─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│  │   0├─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │
│  │    └─ W1  W2  W3  W4  W5  W6  W7  W8   │
│                                                               │
│  📈 OVERALL STANDING: 78.5%                                 │
│  ├─ Total Classes: 320                                      │
│  └─ Active Courses: 6                                       │
│                  [   ●●●●● - 78.5% ]                        │
│                                                               │
│  📚 COURSE LIST (Sort: Risk | Filter: All)                  │
│  ├─ [🔴 SHORTAGE] CS101 Lectures: 45.0%                    │
│  │  └─ Below 75% - Need 12 classes | Set Goal              │
│  │     [█████─────────────────────] | Simulator             │
│  │     Goal: 75% | ✗ Below goal                            │
│  │                                                           │
│  ├─ [🟡 WARNING] MATH201 Practicals: 72.3%                 │
│  │  └─ Below 75% - Need 3 classes | Set Goal               │
│  │     [█████████──────────────────] | Simulator            │
│  │     Goal: 80% | ✗ Below goal                            │
│  │                                                           │
│  └─ [🟢 SAFE] PHY101 Lectures: 80.5%                       │
│     └─ Buffer: 8 classes | Set Goal                        │
│        [████████████─────────────────] | Simulator         │
│        Goal: 75% | ✓ On track                              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Feature Interactions

### 1. **Smart Alert System Flow**
```
Course Data Loaded
       ↓
For each course, check percentage
       ↓
   ┌───┴───┬────────┐
   ↓       ↓        ↓
  <60%   60-75%   ≥75%
   │       │        │
🚨       ⚠️        (no alert)
CRITICAL WARNING
   │       │
   └───┬───┘
       ↓
Display at top of dashboard
```

### 2. **Goal Setting Flow**
```
User clicks "Set Goal" on course
       ↓
Modal opens with current goal
       ↓
User adjusts slider (0-100%)
       ↓
User clicks "Save Goal"
       ↓
Save to localStorage
       ↓
Update goal indicator
       ↓
Show "On track" or "Below goal"
```

### 3. **Filtering & Sorting Flow**
```
User selects Sort Option
       ↓
Algorithm runs:
├─ Risk: Sort by severity
├─ Percentage: Sort high to low
└─ Name: Sort A to Z
       ↓
Course list updates instantly
       ↓
User selects Filter Option
       ↓
Filter Applied:
├─ All: Show all courses
├─ Safe: Show only ≥75%
└─ Shortage: Show only <75%
       ↓
List updates to show filtered results
```

### 4. **Report Generation Flow**
```
User clicks Report button
       ↓
Gather all data:
├─ Student info
├─ Course details
├─ Current statistics
└─ Status indicators
       ↓
Generate HTML template
       ↓
Apply styling
       ↓
Create blob & download
       ↓
File saved as
"Attendance_Report_YYYY-MM-DD.html"
       ↓
User can open, view, print, or share
```

---

## Color Legend

| Color | Meaning | Threshold |
|-------|---------|-----------|
| 🟢 Green | Safe | ≥ 75% |
| 🟡 Amber | Warning | 60-74.9% |
| 🔴 Red | Critical | < 60% |

---

## Button Guide

| Button | Function | Location |
|--------|----------|----------|
| 📊 Report | Generate HTML report | Header (top-right) |
| 🎯 Set Goal | Set target for course | Each course card |
| 🧮 Simulator | Predict future attendance | Each course card |
| ↓↑ Sort | Change course order | Course list header |
| ⧗ Filter | Show/hide courses | Course list header |
| 💾 Save Goal | Confirm goal setting | Goal modal |

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────┐
│         Content Script (content.js)                 │
│    Scrapes CyberVidya attendance data               │
└────────────────────┬────────────────────────────────┘
                     │ POST MESSAGE
                     ↓
┌─────────────────────────────────────────────────────┐
│         Next.js Popup (page.tsx)                    │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ State Management                            │  │
│  ├─ courses (raw data)                         │  │
│  ├─ goals (localStorage)                       │  │
│  ├─ filters/sorts                              │  │
│  └─ UI states                                  │  │
│  └─────────────────────────────────────────────┘  │
│           │                                         │
│           ├─ Calculate → Safe Buffer               │
│           ├─ Analyze  → Alerts                     │
│           ├─ Sort     → getSorted...()             │
│           ├─ Filter   → getSorted...()             │
│           ├─ Generate → Trend Data                 │
│           ├─ Compare  → Goals vs Actual            │
│           └─ Export   → HTML Report                │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ Display Layer                               │  │
│  ├─ Alerts Panel                               │  │
│  ├─ Trend Chart                                │  │
│  ├─ Summary Card                               │  │
│  ├─ Course Cards (filtered/sorted)             │  │
│  ├─ Goal Indicators                            │  │
│  └─ Modals (Goal, Calculator)                  │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                     │ (localStorage)
                     ↓
         Browser LocalStorage
        (Goals persistence)
```

---

## Usage Examples

### Example 1: Student Sees Critical Course
```
1. Dashboard loads
2. Smart Alert triggers for CS101 (<60%)
3. Red alert displays: "🚨 CS101: Critically low at 45%"
4. Student sees course card sorted by risk (first)
5. Card shows: "Need 12 classes" to reach 75%
6. Student clicks "Simulator" to check "what-if" scenarios
7. Student knows exactly how many classes are needed
```

### Example 2: Setting Personal Goals
```
1. Student wants to maintain 85% in MATH
2. Current: 80%
3. Clicks "Set Goal" button
4. Modal opens with slider
5. Adjusts to 85%
6. Saves goal
7. Goal indicator now shows "Below goal"
8. Student is motivated to attend 1-2 more classes
```

### Example 3: Tracking Trends
```
1. Open dashboard
2. Chart shows 8-week trend
3. Student sees attendance declining from W1 to W5
4. Recovers from W6 onwards
5. Identifies they had issues in midterm week
6. Takes proactive steps for next semester
```

### Example 4: Sharing with Advisor
```
1. Meeting with academic advisor coming up
2. Click "Report" button
3. HTML file downloads
4. Open in browser
5. Print to PDF or show on screen
6. Share professional attendance record
7. Advisor can see detailed breakdown
8. Discuss attendance strategy together
```

---

## State Management Overview

```
AttendancePage Component
│
├─ Data State
│  ├─ loading: boolean
│  ├─ error: string | null
│  ├─ student: StudentInfo | null
│  ├─ courses: AttendanceCourse[]
│  ├─ lastUpdated: number | null
│  └─ isLiveData: boolean
│
├─ UI State
│  ├─ theme: 'dark' | 'light'
│  ├─ showCalculator: boolean
│  ├─ showGoalModal: boolean
│  └─ isLoggedIn: boolean
│
├─ Feature State
│  ├─ sortBy: 'percentage' | 'risk' | 'name'
│  ├─ filterRisk: 'all' | 'safe' | 'shortage'
│  ├─ goals: { [courseCode]: number }
│  ├─ calcTarget: AttendanceCourse | null
│  ├─ calcAttend: number
│  ├─ calcMiss: number
│  ├─ goalCourse: AttendanceCourse | null
│  └─ goalValue: number
│
└─ Derived State (useMemo)
   ├─ overallPercentage: calculated
   ├─ alerts: computed
   ├─ sortedAndFiltered: computed
   ├─ trendData: computed
   └─ predictedPercentage: computed
```

---

## Performance Optimizations

✅ **useMemo**: Used for expensive calculations
- `overallPercentage`
- `predictedPercentage`
- (could be added to getSorted... for optimization)

✅ **Efficient Re-renders**: Only affected components update

✅ **Client-side Only**: No network calls for new features

✅ **localStorage**: Synchronous, fast access for goals

✅ **Chart.js**: Optimized for web rendering

---

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

---

## Accessibility Features

- ✅ Proper semantic HTML
- ✅ Color not the only indicator (uses text + icons)
- ✅ Clear labels on all inputs
- ✅ High contrast ratios (WCAG AA)
- ✅ Keyboard navigable
- ✅ Screen reader friendly

---

**Version**: 2.0 (Phase 2 Complete)
**Build Date**: January 28, 2026
**Status**: Production Ready ✅
