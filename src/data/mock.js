// Static sample data until the back end exists.
export const today = {
  calories: { eaten: 1420, goal: 2100 },
  macros: [{ n: "Protein", g: 96, goal: 140 }, { n: "Carbs", g: 158, goal: 240 }, { n: "Fat", g: 44, goal: 70 }],
  workout: { name: "Upper Body A", sets: [
    { n: "Bench press", d: "4 × 8 · 60 kg" }, { n: "Overhead press", d: "3 × 10 · 35 kg" },
    { n: "Incline dumbbell press", d: "3 × 10 · 24 kg" }, { n: "Lat pulldown", d: "4 × 10 · 50 kg" } ] },
  week: [{ d: "Mon", m: 52 }, { d: "Tue", m: 35 }, { d: "Wed", m: 70 }, { d: "Thu", m: 0 }, { d: "Fri", m: 48 }, { d: "Sat", m: 90 }, { d: "Sun", m: 60 }],
  wearable: { synced: "5 min ago", hr: 62, steps: 7420, active: 48 },
};
export const sessions = [
  { id: 1, title: "Sunrise Intervals", type: "Cardio", when: "Sat · 6:00 AM", place: "City Oval Track", spots: 12, going: 8 },
  { id: 2, title: "Push Day Basics", type: "Workout", when: "Sat · 9:30 AM", place: "Main Gym Floor", spots: 8, going: 5 },
  { id: 3, title: "Riverside Easy Run", type: "Cardio", when: "Sun · 5:45 AM", place: "Riverside Park", spots: 20, going: 11 },
  { id: 4, title: "Leg Day Circuit", type: "Workout", when: "Tue · 6:30 PM", place: "Main Gym Floor", spots: 10, going: 10 },
  { id: 5, title: "Sunset Cycling Loop", type: "Cardio", when: "Wed · 5:30 PM", place: "Heritage Road", spots: 15, going: 6 },
];
