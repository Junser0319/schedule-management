// Mock Data for Chronogram UI Clone

const absentees = [
  { name: "일병 홍길동", status: "외출", statusClass: "status-gray-light" },
  { name: "상사 김똘똘", status: "휴가", statusClass: "status-gray-light" },
];

const todaySchedule = [
  {
    time: "09:00",
    tag: "EVENT",
    tagClass: "tag-event",
    title: "Weekly Meeting",
    dotColor: "var(--dot-blue)",
  },
  {
    time: "10:00",
    tag: "TRAINING",
    tagClass: "tag-training",
    title: "Weekly Blood Test",
    dotColor: "var(--dot-blue)",
  },
  {
    time: "13:00",
    tag: "TASK: POWER",
    tagClass: "tag-task",
    title: "Grid Maintenance",
    dotColor: "var(--dot-blue)",
  },
  {
    time: "14:30",
    tag: "TASK: FACILITY",
    tagClass: "tag-task",
    title: "Safety Equipment Check",
    dotColor: "var(--dot-blue)",
  },
  {
    time: "16:00",
    tag: "TASK: ENVIRONMENT",
    tagClass: "tag-env",
    title: "Waste Synthesis Review",
    dotColor: "var(--dot-red)",
  },
];

const legendsList = {
  status: [
    { label: "행사", dotColor: "var(--dot-blue)" },
    { label: "훈련", dotColor: "var(--dot-darkblue)" },
    { label: "출장 / 파견", dotColor: "var(--dot-red)" },
    { label: "휴가", dotColor: "var(--dot-gray)" },
    { label: "외출", dotColor: "var(--dot-darkgray)" },
  ],
  work: [
    { label: "전력", dotColor: "var(--dot-blue)" },
    { label: "시설", dotColor: "var(--dot-darkblue)" },
    { label: "환경", dotColor: "var(--dot-red)" },
    { label: "토건", dotColor: "var(--dot-gray)" },
    { label: "재산", dotColor: "var(--dot-darkgray)" },
  ],
};

const weekEvents = [
  {
    id: 1,
    title: "Strategic Review",
    dateIndex: 0,
    startTime: "09:00",
    endTime: "10:30",
    styleClass: "block-purple",
  },
  {
    id: 2,
    title: "Training Hub",
    dateIndex: 1,
    startTime: "12:00",
    endTime: "13:30",
    styleClass: "block-purple",
  },
  {
    id: 3,
    title: "Weekly Meeting",
    dateIndex: 2,
    startTime: "09:00",
    endTime: "10:00",
    styleClass: "block-blue",
  },
  {
    id: 4,
    title: "Lab Synthesis",
    dateIndex: 2,
    startTime: "14:00",
    endTime: "15:30",
    styleClass: "block-red-light",
  },
  {
    id: 5,
    title: "Vacation (Half Day)",
    dateIndex: 3,
    startTime: "11:00",
    endTime: "17:00",
    styleClass: "block-gray",
  },
  {
    id: 6,
    title: "Business Trip: Ge...",
    dateIndex: 4,
    startTime: "09:00",
    endTime: "17:00",
    styleClass: "block-red-light",
  },
];

// Configuration for rendering
const SHIFT_START_HOUR = 8;
const SHIFT_END_HOUR = 17; // 17:00 is technically 5PM, grid ends around there
const HOUR_HEIGHT = 85; // 85px per hour

// Columns: MON 23, TUE 24, TODAY 25, THU 26, FRI 27
const weekDays = [
  { day: "MON", date: "23", isToday: false },
  { day: "TUE", date: "24", isToday: false },
  { day: "TODAY", date: "25", isToday: true },
  { day: "THU", date: "26", isToday: false },
  { day: "FRI", date: "27", isToday: false },
];
