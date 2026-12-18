// Small illustrated UI previews used on the Features page.
export function NutritionMock() {
  const rows = [["Grilled chicken breast", "150 g", 248], ["Brown rice", "1 cup", 216], ["Steamed broccoli", "100 g", 35]];
  return (<div className="mk"><h4>Lunch</h4>
    {rows.map(([n, s, k]) => <div className="mk-row" key={n}><span>{n}<small>{s}</small></span><b>{k} kcal</b></div>)}
    <div className="mk-chips"><i>P 46 g</i><i>C 52 g</i><i>F 9 g</i><i>Fiber 6 g</i></div></div>);
}
export function WorkoutMock() {
  const rows = [["Bench press", "4 × 8", "60 kg"], ["Overhead press", "3 × 10", "35 kg"], ["Lat pulldown", "4 × 10", "50 kg"]];
  return (<div className="mk"><h4>Upper Body A</h4>
    {rows.map(([n, s, w]) => <div className="mk-row" key={n}><span>{n}<small>{s}</small></span><b>{w}</b></div>)}
    <div className="mk-chips"><i>New PR: Bench 60 kg</i></div></div>);
}
export function CardioMock() {
  return (<div className="mk"><h4>Morning run</h4>
    <svg viewBox="0 0 300 130" className="route" role="img" aria-label="GPS route"><path d="M12 100C50 20 90 120 130 60S210 10 240 70s40 40 48-20" fill="none" stroke="#f26a1b" strokeWidth="5" strokeLinecap="round" /><circle cx="12" cy="100" r="6" fill="currentColor" /><circle cx="288" cy="50" r="6" fill="#f26a1b" /></svg>
    <div className="mk-chips"><i>5.2 km</i><i>28:40</i><i>5:31 /km</i><i>312 kcal</i></div></div>);
}
export function WearableMock() {
  return (<div className="mk"><h4>Today</h4>
    <svg viewBox="0 0 300 80" className="route" role="img" aria-label="Heart rate"><polyline points="0,50 30,46 60,52 90,30 120,44 150,20 180,40 210,34 240,48 270,28 300,38" fill="none" stroke="#c2185b" strokeWidth="4" strokeLinejoin="round" /></svg>
    <div className="mk-chips"><i>62 bpm</i><i>7,420 steps</i><i>48 active min</i></div></div>);
}
export function AnalyticsMock() {
  return (<div className="mk"><h4>This week</h4>
    <div className="mk-bars">{[52, 35, 70, 0, 48, 90, 60].map((h, i) => <i key={i} style={{ height: `${Math.max(h, 4)}%` }} />)}</div>
    <div className="mk-chips"><i>Goal 62% complete</i><i>Badge: First 5K</i></div></div>);
}
export const MOCKS = { nutrition: NutritionMock, workouts: WorkoutMock, cardio: CardioMock, health: WearableMock, analytics: AnalyticsMock };

const Rows = ({ title, rows, chips }) => (
  <div className="mk"><h4>{title}</h4>
    {rows.map(([n, s, v]) => <div className="mk-row" key={n}><span>{n}{s && <small>{s}</small>}</span>{v && <b>{v}</b>}</div>)}
    {chips && <div className="mk-chips">{chips.map((c) => <i key={c}>{c}</i>)}</div>}</div>
);
export function GoalMock() {
  return (<div className="mk"><h4>Lose 5 kg</h4><div className="meter big" aria-hidden="true"><i style={{ width: "62%" }} /></div>
    <div className="mk-chips"><i>Start 78 kg</i><i>Now 74.9 kg</i><i>Target 73 kg</i><i>62% complete</i></div></div>);
}
export const MeasureMock = () => <Rows title="Today's measurements" rows={[["Weight", "Morning, before breakfast", "74.9 kg"], ["Body fat", "Optional", "18.2 %"]]} chips={["Down 0.4 kg this week"]} />;
export const FoodMock = () => <Rows title="Search: chicken" rows={[["Chicken breast, grilled", "per 100 g", "165 kcal"], ["Chicken thigh, roasted", "per 100 g", "209 kcal"], ["My chicken salad", "personal food", "320 kcal"]]} />;
export const ExerciseMock = () => <Rows title="Exercise library" rows={[["Bench press", "Chest, triceps"], ["Back squat", "Quads, glutes"], ["Barbell row", "Back, biceps"], ["Overhead press", "Shoulders, triceps"]]} />;
export function BadgeMock() {
  return (<div className="mk"><h4>Achievements</h4><div className="badges">
    {[["First 5K", 1], ["7 workouts", 1], ["Goal halfway", 1], ["30-day log", 0]].map(([n, on]) => <div key={n} className={on ? "on" : ""}><span>{on ? "★" : "·"}</span>{n}</div>)}</div></div>);
}
const PATHS = ["M12 100C50 20 90 120 130 60S210 10 240 70s40 40 48-20", "M12 90C60 100 80 30 130 50S200 110 250 60s30-10 38-30", "M12 60C40 110 100 100 120 60S190 20 230 60s50 30 58 20", "M12 105C70 30 110 30 150 70S230 100 288 30"];
export function ActivityMock({ a }) {
  if (a.kind === "strength") return <Rows title={a.sample} rows={a.sets.map(([n, s, w]) => [n, s, w])} chips={["New PR: Bench 60 kg"]} />;
  return (<div className="mk"><h4>{a.sample}</h4>
    <svg viewBox="0 0 300 130" className="route" role="img" aria-label="GPS route"><path d={PATHS[a.route]} fill="none" stroke="#f26a1b" strokeWidth="5" strokeLinecap="round" /><circle cx="12" cy="100" r="6" fill="currentColor" /><circle cx="288" cy="40" r="6" fill="#f26a1b" /></svg>
    <div className="mk-chips">{a.stats.map((c) => <i key={c}>{c}</i>)}</div></div>);
}
import { sessions } from "../data/mock.js";
export const SessionsMock = () => <Rows title="Upcoming sessions" rows={sessions.slice(0, 3).map((x) => [x.title, `${x.type} · ${x.when}`, `${x.going}/${x.spots}`])} chips={["Host your own"]} />;
MOCKS.sessions = SessionsMock; MOCKS.wearables = WearableMock; MOCKS.goals = GoalMock; MOCKS.measurements = MeasureMock; MOCKS.foods = FoodMock; MOCKS.exercises = ExerciseMock; MOCKS.achievements = BadgeMock;
