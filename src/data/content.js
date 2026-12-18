// All product copy lives here.
export const brand = "Venici";
export const tagline = "The fitness and nutrition tracking app for your phone and tablet.";

export const nav = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features", menu: "features" },
  { to: "/activities", label: "Activities", menu: "activities" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
];


export const features = [
  { id: "nutrition", cat: "Log", title: "Nutrition Tracking", short: "Meals, calories and macros", text: "Log every meal against a searchable food database and see where your day stands.", points: ["Meals by type, with serving quantity and date", "Daily calories, protein, carbs and fat", "Complete nutrition history", "Edit or delete any entry"], related: ["foods", "goals", "analytics"] },
  { id: "workouts", cat: "Log", title: "Workout Logging", short: "Sets, reps, weights, templates", text: "Record training the way you actually do it, then look back at what you lifted.", points: ["Sessions with date, duration and notes", "Exercises, sets, reps and weights", "Reusable workout templates", "History and personal records"], related: ["exercises", "achievements", "analytics"] },
  { id: "cardio", cat: "Log", title: "Cardio Tracking", short: "Distance, pace and GPS routes", text: "Capture runs, rides and walks with the numbers that matter.", points: ["Running, jogging, walking and cycling", "Distance, pace, speed and calories", "GPS route visualization"], related: ["wearables", "goals", "analytics"] },
  { id: "wearables", cat: "Measure", title: "Wearable Sync", short: "Heart rate, steps, active minutes", text: "Bring wearable data in beside your manual logs instead of in another app.", points: ["Connect supported wearable platforms", "Heart rate, steps, calories burned, active minutes", "Merged with your own entries"], related: ["cardio", "analytics", "body-age"] },
  { id: "goals", cat: "Progress", title: "Goal Setting", short: "Weight loss, gain or fitness targets", text: "Set a goal with a target and a finish date, then watch your progress against it.", points: ["Weight loss, weight gain or fitness improvement", "Starting value, target value and finish date", "Progress shown against your target", "Update, complete or cancel a goal"], related: ["measurements", "analytics", "achievements"] },
  { id: "analytics", cat: "Progress", title: "Progress Analytics", short: "Dashboards, charts, weekly reports", text: "Dashboards that turn weeks of entries into something you can act on.", points: ["Dashboard of fitness, nutrition and health data", "Progress charts", "Weekly reports"], related: ["goals", "achievements", "body-age"] },
  { id: "body-age", cat: "Measure", to: "/body-age", title: "Body Age", short: "How your body compares to your age", text: "A single, readable number for how your body is doing relative to your age.", points: ["Built from profile and measurements", "Updates as your activity changes", "Plain-language result"], related: ["measurements", "wearables", "analytics"] },
  { id: "sessions", cat: "Together", to: "/sessions", title: "Group Sessions", short: "Upcoming sessions and hosting", text: "See how upcoming group workouts and hosting your own session look.", points: ["Upcoming sessions with time, place and spots", "A host-your-own session form", "Workout and cardio session types"], related: ["workouts", "cardio", "goals"] },
  { id: "foods", cat: "Log", title: "Food Database", short: "Search foods, add your own", text: "Search the shared food database and add personal foods that are not in it.", points: ["Search and select food items", "Serving size and gram amounts", "Calories, protein, carbs, fat and fiber", "Personal foods beside shared ones"], related: ["nutrition", "goals", "analytics"] },
  { id: "exercises", cat: "Log", title: "Exercise Library", short: "Exercises and target muscles", text: "Browse exercises with descriptions and the muscle groups they target.", points: ["Exercise names and categories", "Descriptions", "Target muscle groups", "Add them straight into a workout"], related: ["workouts", "achievements", "analytics"] },
  { id: "measurements", cat: "Measure", title: "Body Measurements", short: "Weight and body fat history", text: "Record your weight and, when you have it, body fat percentage, and see how they change.", points: ["Weight and body fat percentage", "Dated entries with notes", "Full measurement history", "Feeds your goals and Body Age"], related: ["goals", "body-age", "analytics"] },
  { id: "achievements", cat: "Progress", title: "Achievements", short: "Badges for what you complete", text: "Earn badges when you meet the conditions that unlock them.", points: ["Badges unlocked by completed requirements", "Earned achievements in one place", "Pairs with goals and workouts"], related: ["goals", "workouts", "analytics"] },
];

export const activities = [
  { id: "running", title: "Running", short: "Pace, distance and routes", kind: "cardio", route: 0, sample: "Tempo run", stats: ["8.4 km", "46:12", "5:30 /km", "512 kcal"], text: "Log every run with distance, duration, pace and calories burned, and see your GPS route drawn out.", points: ["Distance, duration and pace", "Speed and calories burned", "GPS route visualization", "Run history over time"], features: ["cardio", "wearables", "analytics"] },
  { id: "jogging", title: "Jogging", short: "Easy efforts, tracked the same way", kind: "cardio", route: 1, sample: "Easy jog", stats: ["4.0 km", "28:05", "7:01 /km", "245 kcal"], text: "An easier effort, tracked in full. Keep an eye on duration and consistency from week to week.", points: ["Distance and duration", "Pace and calories", "Heart rate from a connected wearable", "Weekly totals in your reports"], features: ["cardio", "wearables", "goals"] },
  { id: "walking", title: "Walking", short: "Distance, time and daily steps", kind: "cardio", route: 2, sample: "Evening walk", stats: ["3.1 km", "42:30", "4.4 km/h", "168 kcal"], text: "From a short stroll to a long walk, record distance and time and bring in steps from your wearable.", points: ["Distance and duration", "Steps and active minutes from a wearable", "Calories burned", "Route visualization"], features: ["cardio", "wearables", "goals"] },
  { id: "cycling", title: "Cycling", short: "Speed, distance and routes", kind: "cardio", route: 3, sample: "Saturday ride", stats: ["22.6 km", "1:02:40", "21.6 km/h", "480 kcal"], text: "Track rides by distance, speed and time, with the route drawn out afterwards.", points: ["Distance, speed and duration", "Calories burned", "GPS route visualization", "Ride history and totals"], features: ["cardio", "wearables", "analytics"] },
  { id: "weight-lifting", title: "Weight Lifting", short: "Sets, reps and personal records", kind: "strength", sample: "Full body A", sets: [["Back squat", "5 × 5", "80 kg"], ["Bench press", "4 × 8", "60 kg"], ["Barbell row", "4 × 8", "55 kg"]], text: "Record exercises, sets, reps and weights, reuse templates, and watch your personal records climb.", points: ["Exercise library with target muscles", "Sets, reps and weight for every exercise", "Reusable workout templates", "History and personal records"], features: ["workouts", "exercises", "achievements"] },
];

export const steps = [
  { title: "Download the app", text: "Get Venici on your phone or tablet when it launches." },
  { title: "Create your account", text: "Register with your email and a password, then fill in your profile." },
  { title: "Set your goal", text: "Choose weight loss, weight gain or fitness improvement, with a target value and a finish date." },
  { title: "Log what you do", text: "Add meals, workouts, cardio and body measurements. Edit or delete any entry later." },
  { title: "Connect a wearable", text: "Optional. Pull in heart rate, steps, calories burned and active minutes from supported platforms." },
  { title: "Review your progress", text: "Check your dashboard, charts, weekly reports, achievements and Body Age." },
];

export const goalTypes = [
  { id: "loss", title: "Weight loss", text: "Bring your weight down toward a target." },
  { id: "gain", title: "Weight gain", text: "Build up toward a higher target weight." },
  { id: "fitness", title: "Fitness improvement", text: "Train for strength, endurance and consistency." },
];

export const factors = [
  { title: "Age and sex", text: "Your date of birth sets the baseline, and sex sets the reference ranges for heart rate and blood pressure." },
  { title: "Height and weight", text: "Together they give your BMI, which affects the result at both low and high ends." },
  { title: "Resting heart rate", text: "A lower resting heart rate generally points to a fitter heart." },
  { title: "Weekly exercise", text: "None, 1–2, 3–4 or 5+ active days a week." },
  { title: "Sleep", text: "Average hours per night. Around 7–8 hours scores best." },
  { title: "Diet quality", text: "Poor, fair, good or excellent." },
  { title: "Blood pressure", text: "Recommended. Systolic and diastolic readings sharpen the estimate." },
  { title: "Waist circumference", text: "Recommended. Waist relative to height shows central body fat that BMI can miss." },
  { title: "Smoking and vaping", text: "Recommended. From never through to daily, and former smokers or vapers." },
];

export const reading = [
  { title: "Younger than your age", text: "Your habits and measurements point to a body that is doing better than the calendar suggests." },
  { title: "About your age", text: "You are right on track. Small changes in activity can move the number over time." },
  { title: "Older than your age", text: "A prompt to look at activity, recovery and measurements, and a number to bring down." },
];

export const sessionSteps = [
  { title: "Upcoming", text: "Each session lists its type, time, place and how many spots are filled." },
  { title: "Host your own", text: "A short form takes a name, type, day and time, place and number of spots." },
  { title: "Attendance", text: "Filled and open spots are visible at a glance." },
];

export const principles = [
  { title: "One place for everything", text: "Most fitness apps cover a single area, so people juggle several. Venici keeps nutrition, workouts, cardio and wearable data together." },
  { title: "Manual entry, done well", text: "You search and select foods and enter your own numbers. Fast, clear forms keep logging accurate." },
  { title: "Private by design", text: "Your health metrics and nutrition records belong to your account and are protected from unauthorized access." },
  { title: "Built for phone and tablet", text: "Venici is an app for phones and tablets, so logging a meal or a workout takes seconds." },
  { title: "Honest scope", text: "Venici tracks and reports. It does not diagnose, prescribe or give medical advice." },
  { title: "Progress you can read", text: "Charts, weekly reports and achievements turn raw entries into a clear picture." },
];

export const standards = [
  { title: "Does the job", text: "Every tracking function a fitness user expects, working as described." },
  { title: "Fast", text: "Pages and logs respond quickly, even with months of history." },
  { title: "Smooth on every screen", text: "Designed to feel the same on phones and tablets." },
  { title: "Easy to learn", text: "Clear screens, helpful validation and plain error messages." },
  { title: "Dependable", text: "Your records stay available and consistent when you need them." },
  { title: "Secure", text: "Authentication before access, and private data kept private." },
];

export const faqs = [
  { q: "Where can I get Venici?", a: "Venici is an app for phones and tablets. It is not available to download yet. Join the launch list on the Download page and we will tell you when it is ready." },
  { q: "What can I track?", a: "Meals and nutrition, workouts with sets, reps and weights, cardio activities, body measurements, fitness goals, and health metrics from connected wearables." },
  { q: "Which wearables work with Venici?", a: "Supported wearable and fitness platforms can be connected to your account in the app. Connecting one is optional." },
  { q: "How is Body Age worked out?", a: "It combines your age, sex, height, weight, resting heart rate, exercise, sleep and diet, plus blood pressure, waist and smoking status if you add them, into one estimate. It is informational and not medical advice." },
  { q: "Is Venici a medical tool?", a: "No. It does not diagnose conditions or give clinical guidance. Talk to a professional for medical decisions." },
  { q: "Can Venici recognise food from a photo?", a: "Not currently. You search the food database and pick your serving, or add your own foods." },
  { q: "What goals can I set?", a: "Weight loss, weight gain or fitness improvement, each with a target value and a finish date. You can update or complete goals as you go." },
  { q: "Can I change or delete what I have logged?", a: "Yes. You can edit or delete any record you own." },
  { q: "Who can see my data?", a: "Your health metrics and nutrition records are private to your account." },
  { q: "How do group sessions work?", a: "Group sessions are a feature of the app. This website shows examples of what upcoming sessions and the host-your-own form look like." },
];
