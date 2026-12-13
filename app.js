"use strict";
/* Aplikasi Gym Personal — offline, data di localStorage. Tanpa akun/PIN/server. */

const LIBRARY = [{"nama": "Barbell Bench Press", "otot_utama": "Dada", "alat": "Barbell"}, {"nama": "Dumbbell Bench Press", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Incline Barbell Bench Press", "otot_utama": "Dada", "alat": "Barbell"}, {"nama": "Incline Dumbbell Bench Press", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Incline Smith Machine Chest Press", "otot_utama": "Dada", "alat": "Smith Machine"}, {"nama": "Smith Machine Chest Press", "otot_utama": "Dada", "alat": "Smith Machine"}, {"nama": "Machine Chest Press", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Incline Machine Chest Press", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Cable Chest Fly", "otot_utama": "Dada", "alat": "Cable"}, {"nama": "Low to High Cable Fly", "otot_utama": "Dada", "alat": "Cable"}, {"nama": "High to Low Cable Fly", "otot_utama": "Dada", "alat": "Cable"}, {"nama": "Pec Deck Fly", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Dumbbell Fly", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Incline Dumbbell Fly", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Push Up", "otot_utama": "Dada", "alat": "Bodyweight"}, {"nama": "Chest Dips", "otot_utama": "Dada", "alat": "Bodyweight"}, {"nama": "Decline Bench Press", "otot_utama": "Dada", "alat": "Barbell"}, {"nama": "Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Wide Grip Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Close Grip Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Pull Up", "otot_utama": "Lat", "alat": "Bodyweight"}, {"nama": "Chin Up", "otot_utama": "Lat", "alat": "Bodyweight"}, {"nama": "Assisted Pull Up", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Straight Arm Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Single Arm Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Machine Lat Pulldown", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Dumbbell Pullover", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Barbell Row", "otot_utama": "Punggung Atas", "alat": "Barbell"}, {"nama": "Pendlay Row", "otot_utama": "Punggung Atas", "alat": "Barbell"}, {"nama": "Dumbbell Row", "otot_utama": "Lat", "alat": "Dumbbell"}, {"nama": "Chest Supported Row", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Upper Back Row with Support Bench", "otot_utama": "Punggung Atas", "alat": "Dumbbell"}, {"nama": "Seated Cable Row", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Wide Grip Cable Row", "otot_utama": "Punggung Atas", "alat": "Cable"}, {"nama": "T-Bar Row", "otot_utama": "Lat", "alat": "Barbell"}, {"nama": "Machine Row", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Smith Machine Row", "otot_utama": "Punggung Atas", "alat": "Smith Machine"}, {"nama": "Face Pull", "otot_utama": "Bahu Belakang", "alat": "Cable"}, {"nama": "Deadlift", "otot_utama": "Punggung Bawah", "alat": "Barbell"}, {"nama": "Romanian Deadlift", "otot_utama": "Hamstring", "alat": "Barbell"}, {"nama": "Back Extension", "otot_utama": "Punggung Bawah", "alat": "Bodyweight"}, {"nama": "Shrug", "otot_utama": "Trapezius", "alat": "Dumbbell"}, {"nama": "Barbell Shrug", "otot_utama": "Trapezius", "alat": "Barbell"}, {"nama": "Overhead Press", "otot_utama": "Bahu Depan", "alat": "Barbell"}, {"nama": "Dumbbell Shoulder Press", "otot_utama": "Bahu Depan", "alat": "Dumbbell"}, {"nama": "Machine Shoulder Press", "otot_utama": "Bahu Depan", "alat": "Mesin"}, {"nama": "Smith Machine Shoulder Press", "otot_utama": "Bahu Depan", "alat": "Smith Machine"}, {"nama": "Arnold Press", "otot_utama": "Bahu Depan", "alat": "Dumbbell"}, {"nama": "Front Raise", "otot_utama": "Bahu Depan", "alat": "Dumbbell"}, {"nama": "Lateral Raise", "otot_utama": "Bahu Samping", "alat": "Dumbbell"}, {"nama": "Cable Lateral Raise", "otot_utama": "Bahu Samping", "alat": "Cable"}, {"nama": "Machine Lateral Raise", "otot_utama": "Bahu Samping", "alat": "Mesin"}, {"nama": "Upright Row", "otot_utama": "Bahu Samping", "alat": "Barbell"}, {"nama": "Rear Delt Fly", "otot_utama": "Bahu Belakang", "alat": "Dumbbell"}, {"nama": "Reverse Pec Deck", "otot_utama": "Bahu Belakang", "alat": "Mesin"}, {"nama": "Cable Rear Delt Fly", "otot_utama": "Bahu Belakang", "alat": "Cable"}, {"nama": "Barbell Bicep Curl", "otot_utama": "Bicep", "alat": "Barbell"}, {"nama": "Dumbbell Bicep Curl", "otot_utama": "Bicep", "alat": "Dumbbell"}, {"nama": "Hammer Curl", "otot_utama": "Brachioradialis", "alat": "Dumbbell"}, {"nama": "Incline Dumbbell Curl", "otot_utama": "Bicep", "alat": "Dumbbell"}, {"nama": "Preacher Curl", "otot_utama": "Bicep", "alat": "Barbell"}, {"nama": "Cable Bicep Curl", "otot_utama": "Bicep", "alat": "Cable"}, {"nama": "Machine Bicep Curl", "otot_utama": "Bicep", "alat": "Mesin"}, {"nama": "Concentration Curl", "otot_utama": "Bicep", "alat": "Dumbbell"}, {"nama": "EZ Bar Curl", "otot_utama": "Bicep", "alat": "Barbell"}, {"nama": "Spider Curl", "otot_utama": "Bicep", "alat": "Dumbbell"}, {"nama": "Bayesian Cable Curl", "otot_utama": "Bicep", "alat": "Cable"}, {"nama": "Tricep Pushdown", "otot_utama": "Tricep", "alat": "Cable"}, {"nama": "Rope Tricep Pushdown", "otot_utama": "Tricep", "alat": "Cable"}, {"nama": "Overhead Cable Tricep Extension", "otot_utama": "Tricep", "alat": "Cable"}, {"nama": "Skull Crusher", "otot_utama": "Tricep", "alat": "Barbell"}, {"nama": "Close Grip Bench Press", "otot_utama": "Tricep", "alat": "Barbell"}, {"nama": "Dumbbell Kickback", "otot_utama": "Tricep", "alat": "Dumbbell"}, {"nama": "Machine Tricep Extension", "otot_utama": "Tricep", "alat": "Mesin"}, {"nama": "Bench Dips", "otot_utama": "Tricep", "alat": "Bodyweight"}, {"nama": "Single Arm Cable Tricep Extension", "otot_utama": "Tricep", "alat": "Cable"}, {"nama": "Wrist Curl", "otot_utama": "Forearm", "alat": "Dumbbell"}, {"nama": "Reverse Wrist Curl", "otot_utama": "Forearm", "alat": "Dumbbell"}, {"nama": "Farmer Walk", "otot_utama": "Forearm", "alat": "Dumbbell"}, {"nama": "Barbell Squat", "otot_utama": "Quadriceps", "alat": "Barbell"}, {"nama": "Smith Machine Squat", "otot_utama": "Quadriceps", "alat": "Smith Machine"}, {"nama": "Leg Press", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Hack Squat", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Leg Extension", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Bulgarian Split Squat", "otot_utama": "Quadriceps", "alat": "Dumbbell"}, {"nama": "Walking Lunge", "otot_utama": "Quadriceps", "alat": "Dumbbell"}, {"nama": "Goblet Squat", "otot_utama": "Quadriceps", "alat": "Dumbbell"}, {"nama": "Pendulum Squat", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Sissy Squat", "otot_utama": "Quadriceps", "alat": "Bodyweight"}, {"nama": "Lying Hamstring Curl", "otot_utama": "Hamstring", "alat": "Mesin"}, {"nama": "Seated Hamstring Curl", "otot_utama": "Hamstring", "alat": "Mesin"}, {"nama": "Standing Hamstring Curl", "otot_utama": "Hamstring", "alat": "Mesin"}, {"nama": "Dumbbell Romanian Deadlift", "otot_utama": "Hamstring", "alat": "Dumbbell"}, {"nama": "Good Morning", "otot_utama": "Hamstring", "alat": "Barbell"}, {"nama": "Nordic Curl", "otot_utama": "Hamstring", "alat": "Bodyweight"}, {"nama": "Hip Thrust", "otot_utama": "Glutes", "alat": "Barbell"}, {"nama": "Machine Hip Thrust", "otot_utama": "Glutes", "alat": "Mesin"}, {"nama": "Cable Kickback", "otot_utama": "Glutes", "alat": "Cable"}, {"nama": "Hip Abduction Machine", "otot_utama": "Glutes", "alat": "Mesin"}, {"nama": "Hip Adduction Machine", "otot_utama": "Adductor", "alat": "Mesin"}, {"nama": "Sumo Squat", "otot_utama": "Quadriceps", "alat": "Dumbbell"}, {"nama": "Glute Bridge", "otot_utama": "Glutes", "alat": "Bodyweight"}, {"nama": "Standing Calf Raise", "otot_utama": "Calf", "alat": "Mesin"}, {"nama": "Seated Calf Raise", "otot_utama": "Calf", "alat": "Mesin"}, {"nama": "Smith Machine Calf Raise", "otot_utama": "Calf", "alat": "Smith Machine"}, {"nama": "Leg Press Calf Raise", "otot_utama": "Calf", "alat": "Mesin"}, {"nama": "Donkey Calf Raise", "otot_utama": "Calf", "alat": "Mesin"}, {"nama": "Single Leg Calf Raise", "otot_utama": "Calf", "alat": "Bodyweight"}, {"nama": "Crunch", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Cable Crunch", "otot_utama": "Perut", "alat": "Cable"}, {"nama": "Machine Crunch", "otot_utama": "Perut", "alat": "Mesin"}, {"nama": "Leg Raise", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Hanging Leg Raise", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Plank", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Russian Twist", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Ab Wheel Rollout", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Front Squat", "otot_utama": "Quadriceps", "alat": "Barbell"}, {"nama": "Sumo Deadlift", "otot_utama": "Glutes", "alat": "Barbell"}, {"nama": "Trap Bar Deadlift", "otot_utama": "Quadriceps", "alat": "Barbell"}, {"nama": "JM Press", "otot_utama": "Tricep", "alat": "Barbell"}, {"nama": "Cable Woodchopper", "otot_utama": "Perut", "alat": "Cable"}, {"nama": "Weighted Sit Up", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Step Up", "otot_utama": "Quadriceps", "alat": "Dumbbell"}, {"nama": "Reverse Lunge", "otot_utama": "Glutes", "alat": "Dumbbell"}, {"nama": "Glute Ham Raise", "otot_utama": "Hamstring", "alat": "Mesin"}, {"nama": "Landmine Press", "otot_utama": "Bahu Depan", "alat": "Barbell"}, {"nama": "Pike Push Up", "otot_utama": "Bahu Depan", "alat": "Bodyweight"}, {"nama": "Cable Y Raise", "otot_utama": "Bahu Samping", "alat": "Cable"}, {"nama": "Rear Delt Row", "otot_utama": "Bahu Belakang", "alat": "Barbell"}, {"nama": "Incline Push Up", "otot_utama": "Dada", "alat": "Bodyweight"}, {"nama": "Dumbbell Squeeze Press", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Dumbbell Floor Press", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Cable Crossover", "otot_utama": "Dada", "alat": "Cable"}, {"nama": "Rack Pull", "otot_utama": "Punggung Bawah", "alat": "Barbell"}, {"nama": "Pinwheel Curl", "otot_utama": "Brachioradialis", "alat": "Dumbbell"}, {"nama": "Reverse Curl", "otot_utama": "Brachioradialis", "alat": "Barbell"}, {"nama": "Decline Dumbbell Bench Press", "otot_utama": "Dada", "alat": "Dumbbell"}, {"nama": "Decline Smith Machine Chest Press", "otot_utama": "Dada", "alat": "Smith Machine"}, {"nama": "Hammer Strength Chest Press", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Hammer Strength Incline Press", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Single Arm Cable Chest Fly", "otot_utama": "Dada", "alat": "Cable"}, {"nama": "Assisted Chest Dips", "otot_utama": "Dada", "alat": "Mesin"}, {"nama": "Neutral Grip Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Behind Neck Lat Pulldown", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Hammer Strength Lat Pulldown", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Meadows Row", "otot_utama": "Punggung Atas", "alat": "Barbell"}, {"nama": "Single Arm Cable Row", "otot_utama": "Lat", "alat": "Cable"}, {"nama": "Hammer Strength Row", "otot_utama": "Lat", "alat": "Mesin"}, {"nama": "Seal Row", "otot_utama": "Punggung Atas", "alat": "Barbell"}, {"nama": "Inverted Row", "otot_utama": "Punggung Atas", "alat": "Bodyweight"}, {"nama": "Cable Shrug", "otot_utama": "Trapezius", "alat": "Cable"}, {"nama": "Machine Shrug", "otot_utama": "Trapezius", "alat": "Mesin"}, {"nama": "Behind Neck Press", "otot_utama": "Bahu Depan", "alat": "Barbell"}, {"nama": "Cable Front Raise", "otot_utama": "Bahu Depan", "alat": "Cable"}, {"nama": "Seated Lateral Raise", "otot_utama": "Bahu Samping", "alat": "Dumbbell"}, {"nama": "Leaning Lateral Raise", "otot_utama": "Bahu Samping", "alat": "Dumbbell"}, {"nama": "Bent Over Reverse Fly", "otot_utama": "Bahu Belakang", "alat": "Dumbbell"}, {"nama": "Chest Supported Reverse Fly", "otot_utama": "Bahu Belakang", "alat": "Dumbbell"}, {"nama": "Alternating Dumbbell Curl", "otot_utama": "Bicep", "alat": "Dumbbell"}, {"nama": "Single Arm Cable Curl", "otot_utama": "Bicep", "alat": "Cable"}, {"nama": "Hammer Strength Bicep Curl", "otot_utama": "Bicep", "alat": "Mesin"}, {"nama": "Drag Curl", "otot_utama": "Bicep", "alat": "Barbell"}, {"nama": "Overhead Dumbbell Tricep Extension", "otot_utama": "Tricep", "alat": "Dumbbell"}, {"nama": "Tate Press", "otot_utama": "Tricep", "alat": "Dumbbell"}, {"nama": "Cable Kickback Tricep", "otot_utama": "Tricep", "alat": "Cable"}, {"nama": "Wrist Roller", "otot_utama": "Forearm", "alat": "Cable"}, {"nama": "Belt Squat", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Box Squat", "otot_utama": "Glutes", "alat": "Barbell"}, {"nama": "Pause Squat", "otot_utama": "Quadriceps", "alat": "Barbell"}, {"nama": "Single Leg Press", "otot_utama": "Quadriceps", "alat": "Mesin"}, {"nama": "Spanish Squat", "otot_utama": "Quadriceps", "alat": "Bodyweight"}, {"nama": "Stiff Leg Deadlift", "otot_utama": "Hamstring", "alat": "Barbell"}, {"nama": "Single Leg Romanian Deadlift", "otot_utama": "Hamstring", "alat": "Dumbbell"}, {"nama": "Cable Pull Through", "otot_utama": "Glutes", "alat": "Cable"}, {"nama": "Machine Kickback", "otot_utama": "Glutes", "alat": "Mesin"}, {"nama": "Frog Pump", "otot_utama": "Glutes", "alat": "Bodyweight"}, {"nama": "Copenhagen Plank", "otot_utama": "Adductor", "alat": "Bodyweight"}, {"nama": "Standing Cable Hip Adduction", "otot_utama": "Adductor", "alat": "Cable"}, {"nama": "Hack Squat Calf Raise", "otot_utama": "Calf", "alat": "Mesin"}, {"nama": "Tibialis Raise", "otot_utama": "Calf", "alat": "Bodyweight"}, {"nama": "Decline Sit Up", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Side Plank", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Dead Bug", "otot_utama": "Perut", "alat": "Bodyweight"}, {"nama": "Pallof Press", "otot_utama": "Perut", "alat": "Cable"}, {"nama": "Hyperextension", "otot_utama": "Punggung Bawah", "alat": "Mesin"}, {"nama": "Reverse Hyperextension", "otot_utama": "Glutes", "alat": "Mesin"}, {"nama": "Upper Back Row with Support Bench (Machine)", "otot_utama": "Punggung Atas", "alat": "Mesin Plate Loaded"}, {"nama": "Preacher Hammer Curl", "otot_utama": "Brachioradialis", "alat": "Dumbbell"}];
const MUSCLES = ["Dada","Lat","Punggung Atas","Punggung Bawah","Trapezius","Bahu Depan","Bahu Samping","Bahu Belakang","Bicep","Tricep","Forearm","Brachioradialis","Quadriceps","Hamstring","Glutes","Adductor","Calf","Perut"];

const MUSCLE_LABEL = {
  "Dada": "Dada (Chest)", "Lat": "Lat (Sayap Punggung)",
  "Punggung Atas": "Punggung Atas (Upper Back — Traps/Rhomboids/Teres)",
  "Punggung Bawah": "Punggung Bawah (Lower Back)",
  "Trapezius": "Trapezius (Traps)",
  "Bahu Depan": "Bahu Depan (Front Delt)", "Bahu Samping": "Bahu Samping (Side Delt)",
  "Bahu Belakang": "Bahu Belakang (Rear Delt)",
  "Bicep": "Bicep (Depan Lengan Atas)", "Tricep": "Tricep (Belakang Lengan Atas)",
  "Forearm": "Forearm (Lengan Bawah)", "Brachioradialis": "Brachioradialis (Sisi Ibu Jari, di Bawah Bicep)", "Quadriceps": "Quadriceps (Paha Depan)",
  "Hamstring": "Hamstring (Paha Belakang)", "Glutes": "Glutes (Bokong)",
  "Adductor": "Adductor (Paha Dalam)", "Calf": "Calf (Betis)", "Perut": "Perut (Abs)"
};
const MUSCLE_BEST_VIEW = {
  "Dada": "front", "Perut": "front", "Bahu Depan": "front", "Bicep": "front",
  "Quadriceps": "front", "Adductor": "front",
  "Bahu Samping": "side", "Tricep": "side",
  "Lat": "back", "Punggung Atas": "back", "Punggung Bawah": "back",
  "Trapezius": "back", "Bahu Belakang": "back", "Glutes": "back",
  "Hamstring": "back", "Calf": "back", "Forearm": "side", "Brachioradialis": "side"
};
/* Aturan tampilan otot mengikuti referensi anatomi Dikky
   (referensi-anatomi/otot-tampak-depan|samping|belakang.png): otot hanya
   digambar/bisa merah/bisa dipencet di sisi tempat wilayahnya ada di
   referensi. Depan: otot belakang besar (lat, punggung, glutes, hamstring)
   tidak merah/tidak menyamping; tricep/calf/trapezius kecil di depan sesuai
   referensi. Belakang: tanpa bicep, bahu samping tepi cap sesuai referensi. */
const MUSCLE_VIEWS = {
  "Dada": ["front", "side"], "Perut": ["front", "side"],
  "Bahu Depan": ["front", "side"], "Bicep": ["front", "side"],
  "Quadriceps": ["front", "side"],
  "Bahu Samping": ["front", "side", "back"],
  "Trapezius": ["front", "side", "back"], "Tricep": ["front", "side", "back"],
  "Calf": ["front", "side", "back"], "Forearm": ["front", "side", "back"],
  "Brachioradialis": ["front", "side", "back"],
  "Adductor": ["front", "back"],
  "Lat": ["side", "back"], "Bahu Belakang": ["side", "back"],
  "Glutes": ["side", "back"], "Hamstring": ["side", "back"],
  "Punggung Atas": ["back"], "Punggung Bawah": ["back"]
};
const STORAGE_KEY = "gym-saya-v1";
const DAY = 86400000;

/* ---------- Logika inti (juga diuji di Node) ---------- */
function persenNaik(awal, sekarang) {
  if (!awal || awal <= 0) return 0;
  return ((sekarang - awal) / awal) * 100;
}
function tanggalJatuhTempo(terakhirUbahISO, intervalMinggu) {
  return new Date(terakhirUbahISO).getTime() + intervalMinggu * 7 * DAY;
}
function sudahJatuhTempo(terakhirUbahISO, intervalMinggu, sekarangMs) {
  return sekarangMs >= tanggalJatuhTempo(terakhirUbahISO, intervalMinggu);
}
function hariMenujuTempo(terakhirUbahISO, intervalMinggu, sekarangMs) {
  return Math.ceil((tanggalJatuhTempo(terakhirUbahISO, intervalMinggu) - sekarangMs) / DAY);
}
function formatPersen(p) {
  const tanda = p > 0 ? "+" : "";
  return tanda + p.toFixed(1).replace(".", ",") + "%";
}
function formatBeban(n) {
  return String(n).replace(".", ",");
}
function kunciHari(date) {
  const d = date || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

const NAMA_BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const NAMA_BULAN_SINGKAT = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
function formatTanggalID(nilai) {
  if (!nilai) return "—";
  const s = String(nilai);
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return Number(m[3]) + " " + NAMA_BULAN_SINGKAT[Number(m[2]) - 1] + " " + m[1];
  const d = new Date(nilai);
  return isNaN(d) ? s : d.getDate() + " " + NAMA_BULAN_SINGKAT[d.getMonth()] + " " + d.getFullYear();
}
function riwayatKenaikan(ex) {
  return ((ex && ex.riwayat) || []).slice()
    .sort((a, b) => String(a.tanggal).localeCompare(String(b.tanggal)))
    .map(r => ({ tanggal: r.tanggal, dari: r.dari, ke: r.ke, persen: persenNaik(r.dari, r.ke) }));
}
function buatGridKalender(tahun, bulan) { /* bulan 0-11, minggu mulai Senin, 42 sel */
  const awal = new Date(tahun, bulan, 1);
  const geser = (awal.getDay() + 6) % 7;
  const mulai = new Date(tahun, bulan, 1 - geser);
  const sel = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(mulai.getFullYear(), mulai.getMonth(), mulai.getDate() + i);
    sel.push({ tanggal: kunciHari(d), hari: d.getDate(), dalamBulan: d.getMonth() === bulan });
  }
  return sel;
}
/* Kunci anti-curang kalender (Dikky 2026-12-13): tanda latihan HANYA
   tercatat otomatis pada tanggal HARI INI saat tombol Selesai ditekan.
   Tanggal lain (kemarin/besok/selain hari ini) tidak bisa ditambah,
   dihapus, atau diubah manual dari kalender maupun menu lain; ketuk
   tanggal di kalender hanya untuk melihat. */
function tanggalKunciValid(tanggal) {
  const m = String(tanggal || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return false;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getFullYear() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]);
}
function catatLatihanKalender(riwayat, tanggal, entri, hariIni) {
  const hasil = (riwayat && typeof riwayat === "object" && !Array.isArray(riwayat)) ? riwayat : {};
  /* Penjaga anti-curang: selain hari ini, pencatatan ditolak diam-diam. */
  if (tanggal !== (hariIni || kunciHari())) return hasil;
  if (!Array.isArray(hasil[tanggal])) hasil[tanggal] = [];
  const sudah = hasil[tanggal].some(x => x.splitId === entri.splitId && x.exerciseId === entri.exerciseId);
  if (!sudah) hasil[tanggal].push(entri);
  return hasil;
}
function bersihkanRiwayatLatihan(riwayat, hariIni) {
  /* Buang tanggal masa depan / tidak valid / entri rusak, mis. dari file
     restore yang diubah manual. Tanggal lampau yang sah tetap dipertahankan
     (itu riwayat latihan yang sudah terkunci). */
  const batas = hariIni || kunciHari();
  const hasil = {};
  if (!riwayat || typeof riwayat !== "object" || Array.isArray(riwayat)) return hasil;
  for (const tanggal of Object.keys(riwayat)) {
    if (!tanggalKunciValid(tanggal) || tanggal > batas) continue;
    const entri = (Array.isArray(riwayat[tanggal]) ? riwayat[tanggal] : [])
      .filter(x => x && typeof x === "object" && x.splitId && x.exerciseId && x.nama);
    const unik = [];
    for (const x of entri) {
      if (!unik.some(y => y.splitId === x.splitId && y.exerciseId === x.exerciseId)) unik.push(x);
    }
    if (unik.length) hasil[tanggal] = unik;
  }
  return hasil;
}
function gabungRiwayatLatihan(lama, baru, hariIni) {
  /* Restore tidak boleh menghapus/menimpa riwayat terkunci yang sudah ada:
     gabungkan (union), tanggal masa depan dari file tetap dibuang. */
  const hasil = bersihkanRiwayatLatihan(lama, hariIni);
  const tambahan = bersihkanRiwayatLatihan(baru, hariIni);
  for (const tanggal of Object.keys(tambahan)) {
    if (!Array.isArray(hasil[tanggal])) hasil[tanggal] = [];
    for (const x of tambahan[tanggal]) {
      if (!hasil[tanggal].some(y => y.splitId === x.splitId && y.exerciseId === x.exerciseId)) hasil[tanggal].push(x);
    }
  }
  return hasil;
}
function totalDetikRest(menit, detik) {
  const m = Math.max(0, Math.min(59, parseInt(menit, 10) || 0));
  const s = Math.max(0, Math.min(59, parseInt(detik, 10) || 0));
  return m * 60 + s;
}
function formatWaktu(totalDetik) {
  const s = Math.max(0, Math.ceil(totalDetik));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

/* ---------- State ---------- */
function stateAwal() {
  return {
    versi: 1,
    splits: [],
    gerakanManual: [],
    activeSplitId: null,
    settings: { intervalMinggu: 2, satuanDefault: "kg", restMenit: 1, restDetik: 30 },
    selesaiHari: { tanggal: "", items: {} },
    riwayatLatihan: {}
  };
}
let state = stateAwal();
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.splits)) {
      state = Object.assign(stateAwal(), parsed);
      state.settings = Object.assign(stateAwal().settings, parsed.settings || {});
      if (!state.selesaiHari || typeof state.selesaiHari !== "object") state.selesaiHari = { tanggal: "", items: {} };
      state.riwayatLatihan = bersihkanRiwayatLatihan(state.riwayatLatihan);
      seedKalenderDariSelesaiHari();
    }
  }
} catch (e) { /* data rusak: mulai dari kosong */ }

function simpan() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function splitAktif() {
  return state.splits.find(s => s.id === state.activeSplitId) || state.splits[0] || null;
}
function semuaGerakan() { return LIBRARY.concat(state.gerakanManual); }
function latihanDue(ex) {
  return sudahJatuhTempo(ex.terakhirUbah, state.settings.intervalMinggu, Date.now());
}
function resetSelesaiBilaHariBaru() {
  const hari = kunciHari();
  if (state.selesaiHari.tanggal !== hari) {
    state.selesaiHari = { tanggal: hari, items: {} };
    simpan();
  }
}
function gerakanSelesai(splitId, exerciseId) {
  resetSelesaiBilaHariBaru();
  return (state.selesaiHari.items[splitId] || []).includes(exerciseId);
}
function seedKalenderDariSelesaiHari() {
  const sh = state.selesaiHari;
  /* Anti-curang: status selesai tanggal selain hari ini tidak di-seed. */
  if (!sh || sh.tanggal !== kunciHari() || !sh.items) return;
  for (const splitId of Object.keys(sh.items)) {
    const split = state.splits.find(s => s.id === splitId);
    for (const exerciseId of (sh.items[splitId] || [])) {
      const ex = split ? split.exercises.find(x => x.id === exerciseId) : null;
      catatLatihanKalender(state.riwayatLatihan, sh.tanggal, {
        splitId: splitId, splitNama: split ? split.name : "Split",
        exerciseId: exerciseId, nama: ex ? ex.nama : "Gerakan", selesaiPada: sh.tanggal
      });
    }
  }
}
function tandaiSelesai(splitId, exerciseId) {
  const sekarang = new Date();
  const hariIni = kunciHari(sekarang);
  resetSelesaiBilaHariBaru();
  if (!state.selesaiHari.items[splitId]) state.selesaiHari.items[splitId] = [];
  if (!state.selesaiHari.items[splitId].includes(exerciseId)) {
    state.selesaiHari.items[splitId].push(exerciseId);
  }
  const split = state.splits.find(s => s.id === splitId);
  const ex = split ? split.exercises.find(x => x.id === exerciseId) : null;
  if (!state.riwayatLatihan || typeof state.riwayatLatihan !== "object") state.riwayatLatihan = {};
  /* Hanya tanggal hari ini, bukan tanggal pilihan di kalender. */
  catatLatihanKalender(state.riwayatLatihan, hariIni, {
    splitId: splitId, splitNama: split ? split.name : "Split",
    exerciseId: exerciseId, nama: ex ? ex.nama : "Gerakan",
    selesaiPada: sekarang.toISOString()
  }, hariIni);
  simpan();
}

/* ---------- Anatomi SVG (referensi Dikky) ---------- */
/* Anatomi referensi Dikky: figur + wilayah otot persis dari
   referensi-anatomi/otot-tampak-*.png (label dipotong, latar transparan,
   wilayah berwarna disegmentasi jadi path). Bangun ulang:
   python3 build-anatomi-referensi.py */
const FRONT_PATHS = [
  ["Quadriceps", "M80.8,259.2 L88.0,259.6 L92.0,260.8 L92.0,262.0 L93.2,262.8 L93.6,262.4 L93.6,264.0 L97.6,273.2 L107.6,306.0 L108.4,307.6 L109.6,308.4 L110.4,312.4 L110.4,321.6 L109.2,329.6 L106.8,335.6 L102.4,339.2 L96.8,339.2 L94.8,337.2 L92.4,333.2 L89.6,330.8 L89.2,331.6 L88.0,331.6 L86.8,335.2 L84.4,335.2 L82.8,328.8 L81.2,325.2 L79.6,323.6 L75.6,322.8 L74.4,322.0 L71.2,314.8 L67.6,294.4 L67.6,273.2 L68.4,270.0 L68.4,271.2 L69.2,271.2 L69.2,268.0 L71.2,264.8 L75.6,260.8 L78.4,260.8 Z M154.4,259.2 L157.6,259.2 L158.0,260.0 L164.0,260.8 L168.4,264.8 L170.8,268.8 L172.0,280.4 L172.0,297.2 L170.8,305.6 L166.0,321.6 L164.0,322.8 L160.0,323.6 L158.4,325.2 L157.2,327.6 L155.2,335.2 L152.8,334.8 L151.6,331.6 L151.2,331.2 L150.8,332.0 L150.0,330.8 L147.2,333.2 L144.8,337.2 L142.8,339.2 L137.2,339.2 L132.8,335.6 L131.2,332.4 L129.2,320.0 L129.6,310.0 L130.0,308.4 L131.2,307.6 L132.0,306.0 L140.8,277.2 L143.6,268.8 L146.0,264.0 L146.0,262.0 L147.6,260.8 Z"],
  ["Dada", "M93.2,94.0 L103.6,94.8 L103.6,96.0 L109.2,96.0 L109.6,95.2 L113.6,95.6 L114.0,96.8 L115.6,97.6 L116.4,98.8 L117.6,108.4 L118.0,125.6 L118.8,125.6 L118.8,129.2 L117.6,138.8 L116.8,140.4 L116.0,140.4 L115.2,141.6 L109.6,141.6 L109.6,140.8 L106.8,141.6 L99.6,139.2 L90.0,134.0 L77.6,131.2 L75.6,129.6 L76.4,128.8 L74.4,124.8 L72.8,123.2 L72.4,124.0 L71.2,123.6 L70.8,123.2 L72.0,122.8 L69.2,120.8 L69.6,116.8 L76.4,106.4 L82.0,99.2 L87.2,94.8 L89.6,95.2 Z M144.8,94.0 L147.2,94.0 L148.0,94.8 L150.0,95.2 L151.2,95.2 L152.0,94.4 L157.6,99.2 L163.2,106.4 L170.0,116.8 L170.4,120.8 L165.2,124.8 L164.4,126.8 L164.4,129.2 L162.0,131.2 L149.6,134.0 L140.0,139.2 L135.6,140.8 L132.8,141.2 L132.4,140.4 L130.0,140.8 L129.6,141.2 L130.8,141.6 L124.4,141.6 L124.0,140.4 L122.8,140.4 L121.2,135.2 L122.0,108.4 L123.2,96.8 L124.4,97.6 L126.4,96.4 L126.0,95.6 L130.4,95.2 L130.8,96.0 L136.0,96.0 L136.8,95.2 L136.4,94.8 L142.0,94.8 Z"],
  ["Perut", "M112.4,140.4 L129.6,140.8 L130.0,141.6 L135.6,144.4 L138.0,144.8 L140.0,147.2 L140.0,149.6 L142.0,153.2 L142.8,158.4 L142.4,163.6 L142.0,164.0 L141.2,163.2 L140.4,164.0 L141.2,169.2 L141.2,175.2 L140.0,176.4 L140.8,189.2 L140.0,190.4 L139.2,189.6 L138.0,190.8 L138.4,199.2 L137.6,204.0 L137.6,211.6 L135.6,217.2 L133.6,218.0 L134.4,218.8 L133.6,220.0 L125.6,220.8 L122.8,224.8 L123.6,225.6 L122.0,226.0 L121.2,225.6 L120.0,220.8 L119.2,221.2 L118.8,224.4 L117.6,226.0 L116.4,224.4 L115.2,224.0 L114.8,223.2 L115.6,222.8 L113.6,220.4 L106.4,220.0 L104.8,218.4 L103.2,215.2 L101.6,210.0 L101.6,190.8 L100.8,190.0 L100.0,190.4 L100.4,189.6 L99.6,189.2 L99.6,178.0 L99.2,176.0 L98.4,175.2 L98.4,169.2 L99.6,164.4 L98.0,164.4 L96.8,161.6 L97.2,155.2 L98.0,151.6 L98.8,151.2 L98.4,150.4 L100.4,148.4 L99.6,147.2 L101.6,144.8 L104.0,144.4 L109.2,142.0 L110.0,140.8 Z"],
  ["Trapezius", "M102.0,73.6 L102.8,73.6 L103.2,74.4 L103.6,73.6 L104.4,74.8 L104.4,80.0 L100.4,84.0 L100.4,83.2 L99.6,83.2 L99.6,84.8 L97.6,87.6 L96.4,91.6 L95.2,92.8 L93.2,93.2 L93.2,92.4 L92.0,92.4 L90.4,93.2 L87.2,93.2 L86.8,92.0 L77.6,92.4 L77.6,88.8 L78.8,87.6 L83.2,85.2 L83.6,84.4 L87.6,82.8 Z M136.0,73.6 L138.0,73.6 L148.8,80.8 L157.6,85.2 L161.6,88.8 L161.6,92.0 L152.8,92.0 L152.0,93.2 L148.4,93.2 L147.2,92.4 L146.8,93.2 L144.4,92.8 L142.4,90.0 L141.2,86.0 L135.2,79.6 L135.2,74.8 Z"],
  ["Bahu Depan", "M75.6,92.8 L78.4,93.6 L86.8,93.6 L86.8,97.2 L82.0,102.0 L76.0,110.0 L69.6,120.8 L68.8,120.4 L68.0,121.6 L66.0,121.2 L60.4,125.2 L58.8,126.0 L56.4,126.0 L56.0,122.4 L56.8,113.6 L58.0,112.0 L58.0,109.6 L61.2,102.4 L65.2,98.0 L68.4,95.6 L69.2,96.0 L70.8,94.8 L74.8,94.0 Z M152.0,93.2 L164.4,93.2 L164.4,94.0 L167.6,94.4 L170.4,96.0 L171.2,95.6 L177.6,101.2 L182.0,108.8 L181.2,109.2 L182.0,110.4 L183.2,116.0 L183.6,126.0 L180.8,126.0 L179.2,125.2 L175.6,122.8 L174.4,121.2 L172.8,121.6 L171.2,120.4 L170.0,120.8 L163.6,110.0 L157.6,102.0 L152.0,96.8 Z"],
  ["Bahu Samping", "M65.2,94.0 L68.0,94.0 L68.0,97.6 L62.4,104.0 L59.6,110.8 L56.4,111.2 L56.4,112.0 L58.0,112.8 L57.2,135.2 L53.2,135.6 L52.4,135.2 L51.2,132.4 L49.6,131.2 L48.4,131.2 L48.0,130.0 L48.4,128.8 L46.8,123.2 L46.8,118.0 L48.0,111.6 L54.0,101.2 L57.6,97.6 L59.6,96.4 L60.0,96.8 L60.4,96.0 L62.4,96.0 L62.8,95.2 Z M171.6,94.0 L174.0,94.0 L179.2,96.0 L185.6,100.4 L188.8,104.8 L192.0,111.6 L193.2,116.0 L192.8,126.8 L192.0,129.6 L191.2,130.0 L191.2,131.2 L189.2,131.6 L187.6,133.6 L187.2,135.2 L186.4,135.6 L182.4,135.2 L182.0,117.6 L180.8,112.0 L177.2,104.0 L171.6,97.6 Z"],
  ["Tricep", "M48.0,130.0 L51.6,130.4 L53.6,133.6 L53.6,140.4 L50.4,153.6 L50.0,162.4 L48.8,167.2 L47.2,167.2 L45.6,164.4 L44.4,165.6 L42.8,165.6 L42.0,163.6 L42.0,159.2 L41.2,159.2 L41.2,160.8 L40.8,152.8 L40.8,145.6 L42.4,139.6 L44.4,134.8 Z M188.8,130.0 L191.2,130.0 L192.4,131.6 L192.8,130.8 L193.6,131.6 L198.0,140.0 L199.2,145.2 L199.2,155.6 L198.8,158.8 L198.8,156.4 L198.0,156.4 L198.0,162.4 L196.8,165.6 L195.2,165.6 L194.0,164.4 L192.4,167.2 L190.8,167.2 L190.0,165.6 L189.2,153.2 L186.0,140.4 L186.0,133.6 L186.8,131.6 Z"],
  ["Bicep", "M65.6,125.6 L69.2,125.6 L69.6,126.4 L70.4,126.4 L71.6,128.8 L72.0,136.0 L70.4,144.8 L64.0,167.2 L61.2,174.4 L58.4,178.4 L54.0,178.4 L53.6,177.6 L52.4,177.6 L51.2,176.0 L49.2,171.6 L48.8,169.2 L49.6,150.4 L52.4,141.6 L56.4,134.0 L61.2,128.4 Z M171.2,125.6 L174.0,125.6 L175.6,126.4 L181.2,131.2 L187.2,141.6 L190.0,150.0 L190.8,169.2 L190.4,171.6 L188.4,176.0 L185.6,178.8 L182.0,178.8 L179.2,175.6 L177.6,172.4 L178.4,171.6 L176.0,168.0 L171.2,152.4 L168.0,138.4 L168.4,128.8 L169.2,127.2 Z"],
  ["Forearm", "M177.6,176.8 L182.4,177.2 L184.8,178.4 L186.8,180.8 L187.2,197.2 L188.4,200.8 L192.4,208.0 L193.2,207.2 L195.6,199.2 L198.0,185.6 L204.0,185.2 L204.8,186.8 L205.6,191.2 L205.6,202.0 L204.4,209.2 L200.8,221.6 L198.8,231.6 L194.8,234.4 L193.6,234.0 L193.2,234.8 L192.0,234.8 L189.6,232.4 L178.4,203.2 L177.2,190.8 L176.0,185.6 L176.4,178.0 Z M55.6,178.0 L62.8,178.0 L63.6,178.8 L63.6,188.4 L62.4,192.4 L62.4,198.4 L62.0,200.0 L61.2,200.4 L61.2,203.2 L56.8,214.0 L52.0,228.4 L50.0,232.4 L47.6,234.8 L46.8,234.8 L46.4,234.0 L44.8,234.4 L43.2,233.6 L41.6,231.6 L41.2,232.4 L40.4,230.4 L39.6,224.8 L35.6,210.8 L34.4,203.6 L34.8,202.4 L34.0,202.0 L34.4,191.6 L36.0,182.4 L36.4,183.2 L36.8,182.8 L36.8,180.4 L40.4,180.4 L43.2,196.0 L44.4,200.4 L45.6,201.6 L45.6,204.8 L47.2,208.0 L51.2,202.0 L50.8,201.2 L52.8,195.2 L52.4,183.2 L53.6,179.6 Z"],
  ["Adductor", "M146.0,262.0 L146.8,262.0 L146.8,266.4 L144.4,271.2 L141.6,279.6 L141.6,282.4 L140.8,282.8 L132.8,308.4 L129.2,308.8 L127.6,304.4 L127.6,299.6 L126.4,296.4 L126.0,288.8 L125.2,288.4 L124.8,286.8 L125.2,272.4 L126.8,269.2 L129.6,268.8 L131.6,267.6 L136.8,266.8 Z M92.8,262.4 L95.6,262.8 L102.8,266.8 L108.0,267.6 L110.0,268.8 L112.0,268.8 L113.6,270.4 L114.0,273.2 L114.8,274.0 L114.8,286.8 L113.6,288.8 L113.6,292.8 L111.2,302.4 L110.4,308.8 L106.8,308.4 L96.4,274.4 L92.8,266.4 Z"],
  ["Calf", "M97.2,359.6 L100.8,359.6 L101.6,360.8 L104.0,366.8 L105.2,374.0 L106.0,374.0 L106.0,372.4 L106.8,375.6 L106.8,392.4 L104.8,398.0 L102.4,400.0 L100.8,400.0 L98.0,396.0 L94.4,385.2 L93.2,379.2 L93.2,375.2 Z M138.8,359.6 L142.4,359.6 L142.8,360.4 L145.2,372.0 L146.4,375.2 L146.4,379.6 L145.6,380.8 L146.0,382.0 L144.0,389.2 L140.8,398.0 L138.8,400.0 L137.6,400.0 L134.8,398.0 L133.2,394.4 L132.4,390.0 L132.4,382.4 L134.0,371.2 L135.2,367.6 L136.4,366.0 L136.0,365.6 L137.2,362.4 Z"],
  ["Brachioradialis", "M44.0,163.2 L47.2,163.6 L50.8,171.6 L52.4,176.4 L52.4,178.4 L53.6,180.0 L53.6,198.0 L52.0,201.6 L48.0,201.6 L47.2,202.8 L43.6,202.4 L41.2,192.4 L40.4,185.6 L39.2,182.0 L39.2,175.2 L40.0,172.0 L42.0,166.0 Z M192.8,163.2 L195.6,163.2 L196.8,164.4 L200.4,175.2 L200.4,182.0 L199.6,184.0 L200.0,185.2 L198.8,188.0 L198.0,194.8 L196.4,201.2 L193.6,209.6 L192.0,209.6 L191.6,208.8 L190.8,208.8 L186.0,197.6 L186.0,180.0 L190.8,166.4 L191.6,166.0 Z"]
];
const SIDE_PATHS = [
  ["Glutes", "M92.8,216.0 L96.0,216.0 L98.8,219.2 L107.2,235.2 L108.8,240.4 L108.8,246.0 L107.2,252.0 L107.2,255.2 L108.8,263.2 L109.2,269.2 L108.4,271.6 L106.4,272.8 L102.8,272.8 L100.8,270.8 L98.0,271.2 L97.2,270.0 L98.0,269.2 L96.8,267.6 L96.0,268.4 L93.2,263.2 L93.2,261.2 L87.6,256.0 L84.4,248.4 L83.6,238.8 L85.2,231.2 L89.2,223.6 L90.8,218.8 Z"],
  ["Quadriceps", "M129.2,259.2 L130.0,259.2 L130.4,260.0 L131.2,260.0 L131.6,259.2 L142.0,259.2 L145.2,260.0 L146.8,261.2 L147.6,262.8 L148.4,272.4 L148.0,300.4 L147.2,305.2 L145.6,308.4 L144.8,314.4 L142.8,321.2 L140.8,325.6 L140.0,326.4 L137.6,326.4 L137.6,324.8 L136.0,322.4 L134.4,325.6 L132.0,327.2 L127.2,328.4 L120.8,328.4 L118.8,326.4 L118.0,323.6 L117.6,306.8 L118.4,293.2 L119.6,286.4 L122.0,279.2 L122.4,263.6 L123.2,263.2 L123.2,260.8 L124.0,260.0 L126.8,260.0 L126.4,260.4 L127.6,260.8 L127.6,259.6 L129.2,260.4 Z"],
  ["Hamstring", "M101.2,270.0 L102.8,270.0 L102.8,279.6 L104.4,279.6 L104.4,284.0 L103.2,284.0 L103.6,288.0 L104.8,292.4 L106.0,292.4 L106.8,295.2 L107.6,304.4 L108.0,306.4 L108.8,306.8 L108.8,312.0 L110.0,316.8 L110.0,320.8 L110.8,324.8 L111.6,325.2 L111.6,329.2 L112.8,332.4 L112.8,342.0 L110.4,342.0 L109.6,341.2 L108.8,341.6 L109.2,340.8 L108.4,340.0 L107.6,340.4 L107.6,338.4 L106.4,338.4 L106.8,337.2 L106.0,335.6 L104.8,335.2 L105.2,334.0 L104.4,332.0 L103.2,332.0 L103.2,328.0 L102.0,322.8 L100.4,322.8 L100.0,321.2 L100.0,318.0 L100.8,318.0 L100.4,315.6 L99.6,314.4 L98.4,314.8 L98.4,311.2 L97.2,308.8 L96.0,309.2 L96.0,306.0 L94.8,303.2 L94.8,301.2 L93.2,301.2 L93.2,294.8 L93.6,293.6 L94.8,293.2 L95.6,288.4 L95.6,287.6 L94.4,286.4 L94.4,283.2 L94.8,282.4 L96.0,282.4 L95.6,277.6 L96.4,277.2 L96.8,273.6 L97.6,272.4 L97.2,271.2 L100.8,270.8 Z"],
  ["Dada", "M124.0,95.2 L127.6,95.2 L128.0,96.0 L130.4,95.6 L130.8,96.8 L132.4,97.2 L132.8,96.4 L134.4,97.2 L138.0,100.0 L143.6,107.2 L144.4,109.6 L145.2,110.0 L145.2,110.8 L144.4,111.2 L145.6,111.6 L145.2,112.4 L146.4,114.4 L147.2,113.6 L148.0,115.6 L147.2,116.0 L147.6,116.8 L148.4,116.8 L148.4,117.6 L150.4,119.6 L149.2,120.0 L151.6,121.6 L150.8,122.8 L151.6,123.2 L152.0,122.4 L153.2,124.4 L152.8,125.6 L153.6,126.0 L153.2,126.4 L154.0,132.0 L154.0,140.8 L152.0,143.6 L150.4,143.6 L148.8,142.0 L145.6,144.8 L144.8,146.8 L140.4,146.4 L135.2,144.0 L129.6,140.4 L126.0,136.8 L122.4,131.2 L118.0,126.0 L118.0,122.8 L120.0,121.6 L122.4,121.2 L124.8,118.8 L127.2,112.4 L127.6,105.6 L126.4,102.4 L123.6,99.2 Z"],
  ["Perut", "M146.8,141.2 L150.8,141.2 L152.4,143.2 L154.4,151.6 L155.6,164.8 L155.6,173.2 L153.6,180.4 L154.0,214.8 L153.2,218.0 L151.2,219.6 L151.6,220.4 L148.0,220.4 L145.2,217.6 L142.4,208.0 L141.2,200.0 L141.6,189.2 L140.8,188.8 L140.8,177.6 L141.2,170.4 L142.8,163.2 L142.8,148.0 L144.4,143.6 Z"],
  ["Lat", "M78.8,108.8 L80.4,108.8 L81.2,110.4 L82.4,114.4 L82.8,120.0 L80.0,127.2 L78.8,134.4 L78.4,135.2 L76.0,135.2 L74.4,128.0 L74.4,124.8 L74.8,122.8 L78.8,122.8 L78.4,121.6 L75.2,121.2 L75.2,117.6 L76.4,111.6 L77.2,109.2 Z"],
  ["Trapezius", "M102.0,60.0 L104.8,60.0 L108.8,73.2 L109.2,78.0 L110.4,80.0 L111.2,79.6 L115.2,85.6 L115.6,90.4 L102.4,90.4 L98.0,91.2 L95.2,92.4 L94.4,92.4 L94.8,92.0 L94.0,91.6 L84.8,98.4 L82.8,99.2 L82.8,95.6 L86.0,90.4 L93.2,83.2 L92.8,82.4 L94.0,82.4 L95.2,81.2 L99.6,74.4 L101.2,70.4 L102.4,60.8 Z"],
  ["Bahu Belakang", "M90.8,92.0 L93.2,92.0 L93.2,97.6 L91.6,102.0 L91.6,108.8 L92.4,111.6 L97.2,120.0 L97.2,124.0 L91.6,123.6 L83.2,120.0 L81.6,118.4 L80.8,113.6 L79.2,110.4 L79.2,103.6 L80.8,99.6 L81.2,99.2 L81.6,100.4 L82.8,97.6 Z"],
  ["Bahu Depan", "M116.0,91.2 L118.8,91.2 L120.0,92.0 L121.2,93.2 L120.4,94.0 L122.4,94.4 L127.2,100.4 L128.8,104.8 L128.8,111.6 L126.8,118.0 L124.4,122.0 L119.6,123.6 L116.8,127.6 L114.0,127.6 L114.0,123.2 L115.2,119.2 L116.0,111.2 Z"],
  ["Bahu Samping", "M106.4,89.2 L114.8,89.6 L116.4,90.8 L117.6,94.8 L117.2,114.8 L116.4,120.8 L114.8,127.2 L114.0,127.6 L113.2,129.6 L113.6,130.8 L112.8,133.2 L109.6,138.4 L106.0,138.0 L102.8,132.4 L97.2,125.6 L96.4,122.4 L93.2,117.2 L90.4,110.4 L90.4,100.4 L92.0,96.0 L92.4,92.8 L95.6,90.4 Z"],
  ["Tricep", "M82.8,118.8 L86.0,119.2 L97.2,127.2 L100.4,130.8 L101.6,134.8 L101.2,154.8 L99.2,157.2 L97.2,164.4 L95.2,167.6 L96.0,168.0 L95.2,169.6 L93.2,170.0 L88.0,179.6 L84.8,179.6 L85.2,178.4 L84.0,177.6 L84.4,176.4 L82.4,169.6 L81.6,162.0 L79.2,156.0 L78.0,150.8 L78.4,149.6 L77.6,148.4 L76.8,140.0 L77.2,134.0 L78.0,132.4 L79.2,125.6 L81.2,120.0 Z"],
  ["Bicep", "M118.0,124.8 L119.6,124.8 L120.8,129.2 L120.8,151.2 L120.0,158.4 L117.6,167.6 L115.2,172.4 L113.6,174.0 L110.0,174.0 L108.0,171.6 L107.2,167.6 L107.2,142.0 L108.0,138.0 L109.6,135.2 L112.8,130.8 L114.4,130.0 L114.4,128.8 L115.6,128.0 L115.6,126.4 Z"],
  ["Forearm", "M92.4,169.2 L96.8,169.2 L98.4,170.0 L108.4,179.2 L111.6,184.8 L111.2,186.0 L112.0,186.4 L111.6,187.2 L112.8,189.6 L113.2,193.6 L116.4,205.6 L117.6,213.2 L121.6,228.0 L121.6,232.4 L120.8,234.0 L121.2,235.2 L119.2,237.2 L116.8,237.6 L117.6,237.2 L117.2,236.8 L113.2,236.8 L110.0,236.0 L107.6,232.8 L107.2,234.0 L106.8,233.6 L102.0,225.2 L93.6,214.0 L89.2,205.2 L89.2,202.8 L88.4,202.4 L87.6,199.6 L86.0,190.4 L85.6,181.6 L89.6,172.4 Z"],
  ["Calf", "M102.0,345.2 L106.4,345.2 L108.0,347.6 L108.0,363.2 L102.0,385.2 L97.6,397.6 L95.2,401.2 L91.6,401.2 L89.6,398.8 L89.6,396.8 L88.0,394.0 L86.4,388.0 L86.4,373.6 L87.2,372.8 L88.4,367.2 L94.0,353.6 L96.8,349.6 Z"],
  ["Brachioradialis", "M99.6,154.0 L101.6,154.0 L102.4,154.8 L103.2,158.0 L111.2,174.0 L111.6,178.8 L110.8,179.2 L110.8,182.4 L108.4,182.4 L97.2,170.8 L94.0,170.4 L94.0,166.4 L96.4,162.4 L97.6,157.6 Z"]
];
const BACK_PATHS = [
  ["Glutes", "M98.4,205.2 L102.8,205.6 L107.6,208.4 L115.2,218.4 L118.0,218.4 L118.8,219.2 L119.2,223.2 L120.0,224.0 L120.8,219.2 L121.6,218.4 L124.4,218.4 L129.2,211.6 L132.0,208.4 L134.8,206.4 L139.2,205.2 L142.4,205.2 L141.6,205.6 L142.0,206.0 L146.0,205.6 L152.8,206.8 L155.6,208.0 L156.8,209.2 L157.2,208.0 L158.8,209.6 L161.6,214.4 L164.8,226.0 L165.6,235.2 L166.8,241.6 L167.6,242.8 L167.2,243.6 L170.0,258.8 L170.8,265.2 L170.8,272.0 L168.0,274.4 L164.8,275.2 L161.2,275.2 L161.2,274.4 L159.6,275.6 L156.8,275.6 L156.8,274.8 L155.2,274.8 L155.2,275.6 L141.6,275.2 L138.8,275.6 L138.0,276.4 L136.8,276.4 L136.8,275.6 L135.6,275.6 L135.6,276.4 L128.8,275.6 L130.8,275.6 L130.8,274.8 L127.6,274.0 L124.0,274.0 L121.6,272.0 L120.4,267.2 L120.4,262.8 L119.6,262.4 L119.2,268.0 L118.0,272.0 L115.6,274.0 L112.0,274.0 L108.8,274.8 L108.8,275.6 L110.8,275.6 L107.6,275.6 L104.8,276.4 L104.0,276.4 L104.0,275.6 L101.6,276.4 L100.8,275.6 L98.0,275.2 L84.4,275.6 L84.4,274.8 L82.8,274.8 L82.8,275.6 L80.4,275.6 L79.6,274.8 L79.6,275.6 L78.8,275.6 L74.8,275.2 L71.6,274.4 L70.8,273.2 L70.4,273.6 L68.8,271.6 L69.2,262.8 L71.6,250.4 L73.2,237.6 L75.2,229.6 L75.6,222.8 L78.0,214.4 L81.6,208.8 L82.4,209.6 L85.6,207.2 L90.0,206.0 L98.4,206.0 Z"],
  ["Hamstring", "M88.0,274.4 L96.4,274.4 L96.4,276.0 L98.0,276.0 L98.4,274.4 L102.0,274.4 L102.8,276.0 L102.4,285.6 L103.2,302.0 L105.6,317.2 L108.8,328.0 L108.8,331.6 L107.6,331.6 L108.0,332.8 L108.8,332.4 L108.8,337.6 L107.2,337.6 L107.2,338.8 L108.4,338.8 L108.4,342.8 L107.6,344.0 L107.6,346.0 L105.6,346.4 L105.6,348.4 L102.8,347.6 L101.6,342.4 L100.4,341.6 L100.4,339.2 L98.8,339.2 L98.4,333.2 L96.8,333.2 L96.4,332.4 L96.0,328.0 L96.8,327.6 L94.8,320.8 L94.0,319.6 L93.2,320.0 L93.2,318.4 L91.2,318.4 L89.6,321.2 L89.6,325.2 L88.8,326.8 L88.8,330.4 L88.0,330.8 L88.0,334.0 L87.2,335.6 L85.6,335.6 L84.4,338.0 L84.8,339.2 L83.6,339.6 L84.0,340.8 L83.2,343.6 L82.0,344.4 L82.0,345.2 L78.4,345.2 L78.0,338.4 L79.6,338.4 L79.6,331.6 L78.8,331.6 L78.8,330.8 L80.0,330.8 L79.6,329.6 L78.8,330.0 L78.8,324.0 L80.4,324.0 L80.4,320.0 L78.8,320.0 L78.8,307.6 L80.0,307.6 L80.4,278.8 L82.0,275.6 L81.6,275.2 L86.4,275.2 L86.4,276.0 L88.0,276.0 Z M137.6,274.4 L141.2,274.4 L141.6,276.0 L143.2,276.0 L143.2,274.4 L151.6,274.4 L151.6,276.0 L153.2,276.0 L153.2,275.2 L158.8,275.2 L159.2,280.8 L160.8,280.8 L160.8,285.2 L159.6,285.2 L159.6,307.6 L160.8,307.6 L160.8,316.0 L159.2,316.4 L159.2,324.8 L160.8,324.8 L160.8,329.6 L159.6,329.6 L159.6,331.6 L160.0,337.6 L160.8,338.0 L161.2,339.6 L161.6,337.6 L161.6,344.8 L158.8,344.4 L158.0,342.8 L157.2,342.0 L156.8,342.4 L156.0,341.2 L156.4,340.4 L155.2,338.0 L154.4,337.6 L152.4,331.2 L150.8,319.2 L149.2,319.2 L148.0,317.6 L147.2,314.8 L146.0,314.4 L146.0,319.2 L145.2,320.0 L145.6,321.2 L144.4,322.0 L144.4,326.4 L143.2,326.4 L142.4,329.6 L142.4,333.2 L141.2,333.2 L140.0,336.8 L140.0,340.4 L138.8,340.4 L138.8,345.2 L137.2,345.2 L136.4,348.0 L134.4,347.6 L133.6,346.0 L132.8,346.4 L132.4,336.4 L130.8,336.4 L130.8,332.4 L131.6,332.8 L132.0,331.6 L130.8,331.6 L130.8,330.8 L131.2,327.2 L133.6,319.2 L136.0,305.2 L137.2,285.6 L136.8,275.6 L137.6,275.2 Z"],
  ["Lat", "M96.8,126.8 L102.4,126.8 L104.4,128.8 L106.8,136.8 L111.6,147.2 L115.2,153.2 L116.4,156.8 L116.4,161.6 L114.4,165.2 L113.6,165.6 L113.2,167.2 L112.4,167.6 L112.4,169.2 L111.2,170.4 L111.2,172.0 L110.0,173.2 L105.6,183.2 L104.0,184.0 L103.2,187.6 L102.4,189.2 L101.2,190.0 L100.4,193.2 L99.6,193.6 L96.8,193.6 L95.2,192.0 L95.2,190.8 L94.4,190.4 L94.8,190.0 L94.0,189.6 L94.4,189.2 L93.2,187.6 L92.4,184.0 L90.0,180.8 L86.0,173.2 L86.4,169.2 L87.2,170.0 L88.0,169.2 L92.4,169.2 L94.0,166.8 L90.0,160.8 L86.8,158.8 L81.6,156.8 L78.8,154.0 L76.0,148.8 L73.2,140.0 L72.4,138.8 L72.0,140.4 L70.8,135.6 L70.8,129.6 L71.6,128.8 L86.0,129.6 Z M137.2,126.8 L142.8,126.8 L153.6,129.6 L159.6,129.6 L160.0,128.4 L162.0,128.4 L160.8,128.4 L160.8,129.2 L168.0,128.8 L168.8,129.6 L168.8,135.2 L168.0,139.2 L168.0,137.6 L167.2,137.6 L164.4,146.8 L161.6,152.8 L158.0,156.8 L158.0,157.6 L154.8,158.0 L149.6,160.8 L145.6,166.8 L146.4,168.0 L149.6,169.2 L151.2,169.2 L152.4,170.0 L153.2,169.2 L153.6,173.2 L146.8,185.6 L145.2,190.4 L144.0,191.6 L144.4,192.0 L142.8,193.6 L139.6,193.2 L138.4,190.0 L137.2,189.2 L136.4,187.6 L135.2,184.0 L134.0,183.2 L129.6,173.2 L128.0,171.2 L127.2,167.6 L126.4,167.2 L125.6,164.8 L123.2,161.6 L123.2,157.2 L124.4,153.2 L131.2,140.8 L134.8,129.6 Z"],
  ["Punggung Bawah", "M116.8,158.8 L122.8,158.8 L123.6,160.8 L126.8,164.0 L128.8,169.2 L136.4,184.4 L143.6,196.8 L143.6,200.0 L142.8,201.2 L138.8,202.8 L130.4,204.0 L129.2,204.8 L130.4,205.2 L126.0,207.6 L121.2,207.6 L120.0,206.4 L118.4,207.6 L113.6,207.6 L109.2,205.2 L110.4,204.8 L109.2,204.0 L99.2,202.4 L96.4,200.8 L96.0,201.6 L95.6,201.2 L95.6,197.6 L102.8,184.8 L102.0,184.4 L102.8,182.4 L104.4,182.0 L110.8,169.2 L112.4,164.8 L113.6,162.8 L116.4,160.4 Z"],
  ["Punggung Atas", "M112.4,88.4 L117.2,88.4 L120.0,92.0 L120.8,90.0 L122.4,88.4 L127.2,88.4 L134.8,92.8 L140.4,92.8 L140.8,93.6 L147.6,93.2 L147.6,94.8 L148.4,95.2 L147.6,96.0 L148.0,96.8 L150.4,95.2 L159.6,95.6 L166.0,98.4 L169.6,100.8 L176.8,108.0 L176.8,111.2 L172.8,112.8 L175.6,113.2 L171.2,115.2 L169.6,124.8 L168.8,125.6 L168.4,125.2 L166.4,126.8 L159.6,128.0 L149.6,127.6 L149.6,128.8 L148.0,129.2 L145.6,129.2 L141.2,127.6 L139.2,127.6 L138.0,128.4 L135.6,131.2 L132.8,140.8 L125.6,154.0 L123.6,160.0 L121.6,160.0 L121.6,158.4 L120.8,157.6 L118.4,158.0 L118.0,160.0 L115.6,159.6 L114.0,154.0 L106.8,140.8 L104.0,131.2 L100.8,127.6 L96.8,128.0 L94.0,129.2 L91.6,129.2 L90.0,128.8 L90.0,127.6 L80.0,128.0 L75.2,127.2 L74.4,126.4 L72.0,126.0 L71.2,124.8 L70.8,125.6 L70.0,124.8 L68.4,114.8 L67.6,113.2 L62.8,111.2 L62.8,108.0 L65.6,104.8 L71.2,100.0 L77.6,96.4 L82.0,95.2 L89.2,95.2 L91.6,96.8 L92.0,96.0 L90.8,95.2 L92.0,94.8 L92.0,93.2 L98.4,93.6 L99.2,92.8 L104.8,92.8 Z"],
  ["Trapezius", "M116.8,48.0 L122.8,48.0 L123.6,48.8 L126.4,48.8 L128.4,49.6 L131.2,53.2 L134.8,64.4 L135.2,64.8 L135.6,64.0 L136.8,67.2 L152.0,76.8 L160.8,81.2 L160.8,84.8 L153.6,86.0 L140.4,92.0 L140.4,93.2 L136.0,94.0 L133.2,93.6 L129.6,91.6 L129.2,90.8 L124.8,88.8 L122.0,90.8 L121.2,93.6 L118.4,93.2 L117.6,90.8 L115.2,88.8 L110.4,90.8 L110.0,91.6 L106.4,93.6 L100.8,93.6 L99.2,93.2 L100.8,93.2 L100.8,92.4 L94.8,90.4 L88.0,86.8 L83.2,85.2 L78.8,84.8 L78.8,81.2 L88.4,76.4 L91.6,74.4 L91.6,73.2 L94.4,72.8 L102.4,67.6 L103.2,66.8 L103.2,65.2 L105.6,62.4 L109.2,51.6 L112.0,49.2 L116.0,48.8 Z"],
  ["Bahu Belakang", "M70.8,88.4 L75.2,88.4 L87.2,92.8 L87.2,96.0 L80.8,96.8 L76.8,98.4 L69.6,103.2 L62.4,110.8 L58.0,112.8 L56.4,112.8 L56.8,106.4 L58.4,101.6 L60.4,100.4 L60.4,98.4 L64.4,93.2 L66.8,90.8 Z M164.4,88.4 L170.0,88.8 L176.0,94.0 L178.8,98.0 L180.4,98.0 L180.4,99.2 L181.2,100.0 L180.4,100.8 L182.0,103.2 L182.8,106.4 L183.2,112.8 L181.6,112.8 L177.2,110.8 L169.6,103.2 L169.6,98.4 L168.8,98.4 L168.0,100.0 L165.2,100.0 L158.8,96.8 L150.4,96.0 L150.8,92.4 L153.2,92.8 Z"],
  ["Bahu Samping", "M66.0,84.8 L67.2,84.8 L66.4,84.8 L66.4,85.6 L72.8,85.6 L72.8,89.6 L71.2,90.0 L68.4,92.0 L62.0,99.6 L58.8,99.6 L58.8,100.4 L59.6,100.8 L57.6,112.0 L51.2,120.4 L48.8,120.4 L48.0,118.4 L48.0,109.2 L49.2,104.0 L50.4,101.6 L50.4,100.0 L51.2,99.6 L54.4,93.6 L58.4,89.2 L62.4,86.4 Z M172.4,84.8 L176.0,85.6 L180.4,88.4 L185.2,93.2 L187.6,96.8 L190.0,102.0 L191.6,107.6 L192.0,114.8 L184.0,114.8 L182.0,112.0 L181.2,106.0 L178.0,99.6 L171.2,92.0 L167.6,89.6 L164.8,89.2 L164.8,86.0 L168.4,85.2 L173.2,85.6 L173.6,85.2 Z"],
  ["Tricep", "M60.0,110.0 L66.4,110.4 L68.4,112.0 L69.6,114.4 L71.2,121.6 L70.8,127.2 L71.6,128.8 L71.6,134.0 L72.4,135.6 L72.4,138.8 L71.2,145.6 L70.0,148.8 L70.0,152.0 L66.8,159.2 L63.6,169.2 L61.6,172.0 L54.8,178.0 L48.8,178.4 L44.4,175.6 L43.6,173.6 L41.2,172.0 L40.8,170.4 L40.8,161.6 L42.0,158.4 L43.2,142.4 L45.2,133.6 L49.2,123.6 L49.2,120.8 L50.0,119.2 L55.6,112.0 Z M170.4,113.6 L186.0,114.0 L190.4,120.8 L190.4,123.6 L195.6,136.8 L196.8,143.2 L197.2,153.2 L198.0,157.2 L197.6,158.0 L198.4,160.4 L198.0,161.6 L198.8,163.2 L198.4,172.0 L196.0,173.6 L195.2,175.6 L190.8,178.4 L185.6,178.4 L178.0,172.0 L175.6,168.4 L173.2,161.6 L172.4,157.2 L171.6,156.8 L169.6,152.0 L169.6,148.8 L168.0,143.2 L168.0,137.6 L167.2,137.6 L167.2,138.8 L167.2,135.6 L168.0,133.6 L168.0,128.8 L168.8,127.2 L168.4,121.6 Z"],
  ["Forearm", "M58.8,175.2 L62.4,175.2 L62.8,176.0 L62.8,182.8 L62.0,183.2 L62.0,188.0 L60.0,196.4 L47.2,221.2 L42.4,233.2 L38.8,235.2 L34.8,235.2 L33.2,234.0 L32.8,230.4 L33.2,208.8 L36.4,208.8 L37.6,207.2 L38.8,202.8 L38.8,200.0 L39.6,199.6 L40.0,198.0 L41.6,186.0 L43.6,179.2 L44.8,178.0 L48.4,178.0 L52.4,180.0 Z M177.2,175.2 L180.8,175.2 L181.2,176.4 L182.0,176.4 L184.4,179.2 L185.2,178.4 L186.8,179.6 L188.4,179.6 L191.2,178.0 L194.8,178.0 L196.0,179.2 L198.0,186.0 L199.2,195.6 L202.0,207.2 L203.2,208.8 L206.4,208.8 L206.8,230.4 L206.4,234.0 L204.8,235.2 L199.6,234.8 L196.8,232.4 L192.8,222.0 L180.4,198.4 L178.8,193.6 L178.0,186.8 L176.8,183.2 Z"],
  ["Adductor", "M104.8,274.8 L110.0,274.8 L108.8,274.8 L108.8,275.6 L113.6,276.4 L116.8,278.4 L118.0,280.0 L116.8,293.6 L113.6,308.4 L112.8,314.0 L112.8,321.2 L110.8,330.0 L108.0,330.0 L106.8,327.6 L104.4,317.6 L102.4,304.0 L101.6,280.0 L102.8,276.0 Z M129.6,274.8 L134.8,274.8 L136.4,275.6 L135.2,276.0 L136.0,276.8 L137.2,276.8 L138.0,280.0 L137.6,299.6 L136.8,307.6 L133.6,324.8 L131.6,330.0 L128.8,330.0 L128.0,327.6 L127.2,322.8 L127.2,316.4 L124.8,300.8 L123.2,294.8 L122.0,284.8 L122.0,279.6 L126.0,276.4 L130.8,275.6 L130.8,274.8 Z"],
  ["Calf", "M86.4,342.4 L90.0,342.8 L90.8,343.6 L89.6,344.0 L90.4,345.2 L91.2,344.8 L92.0,347.6 L92.8,348.4 L94.4,346.8 L97.6,346.8 L98.8,348.8 L101.2,350.4 L104.8,356.8 L104.8,360.8 L106.4,366.8 L107.2,373.6 L107.6,390.0 L105.6,400.4 L104.0,404.0 L104.0,405.6 L102.4,408.0 L99.2,408.0 L98.0,406.8 L92.0,396.8 L90.8,401.2 L89.6,402.8 L83.6,403.2 L81.6,402.4 L78.8,399.6 L76.8,396.4 L74.8,390.8 L74.4,376.8 L76.0,366.4 L77.2,363.2 L78.8,354.8 L80.0,352.4 L80.8,352.0 L80.4,351.6 L84.0,344.8 Z M150.0,342.4 L153.2,342.4 L155.6,344.8 L157.2,347.6 L157.6,350.8 L158.0,351.2 L158.4,350.0 L161.2,355.6 L165.2,374.0 L164.8,391.2 L161.6,398.4 L158.0,402.4 L156.0,403.2 L150.0,402.8 L148.8,401.2 L147.6,396.8 L144.0,403.6 L141.6,406.8 L140.4,408.0 L137.2,408.0 L136.0,406.0 L136.0,404.4 L133.6,398.4 L132.4,392.8 L132.4,374.8 L133.2,366.8 L134.8,360.8 L134.8,356.8 L136.8,352.8 L138.4,350.8 L139.2,350.8 L140.4,348.4 L140.8,348.8 L142.4,346.8 L145.2,346.8 L146.8,348.4 L147.6,347.6 L148.4,344.4 Z"],
  ["Brachioradialis", "M40.4,170.8 L43.6,171.2 L44.8,172.4 L45.2,180.0 L42.4,188.4 L41.2,198.4 L40.0,201.6 L39.2,206.8 L37.6,210.8 L36.0,210.8 L34.0,208.4 L33.2,208.8 L33.6,185.2 L34.8,182.8 L34.4,181.6 L35.6,177.2 L37.2,174.0 Z M197.6,170.8 L200.0,171.2 L203.6,176.0 L205.2,180.8 L205.2,184.0 L206.0,185.2 L206.8,194.8 L206.8,208.8 L205.6,208.4 L203.6,210.8 L202.0,210.8 L200.4,206.8 L198.4,198.4 L197.2,188.4 L194.0,178.8 L194.0,174.0 L196.0,171.2 Z"]
];
let anatomyCounter = 0;
function anatomySVG(view, activeMuscles, selectedMuscle) {
  const state = m => selectedMuscle === m ? " is-selected" : (activeMuscles.has(m) ? " is-active" : "");
  const cls = m => "data-muscle=\"" + m + "\" class=\"muscle" + state(m) + "\"";
  const img = view === "back" ? "belakang" : view === "side" ? "samping" : "depan";
  let s = "<image class=\"anatomy-img\" href=\"assets/anatomi-" + img + ".webp\" x=\"0\" y=\"0\" width=\"240\" height=\"480\" preserveAspectRatio=\"xMidYMid meet\"/>";
  /* Penjaga aturan Dikky: otot hanya digambar (dan bisa merah/dipencet) di
     sisi tempat wilayahnya ada di referensi — lihat MUSCLE_VIEWS. */
  const bolehTampil = m => (MUSCLE_VIEWS[m] || []).includes(view);
  const daftar = view === "back" ? BACK_PATHS : view === "side" ? SIDE_PATHS : FRONT_PATHS;
  for (const [m, d] of daftar) {
    if (!bolehTampil(m)) continue;
    s += "<path " + cls(m) + " d=\"" + d + "\"><title>" + (MUSCLE_LABEL[m] || m) + "</title></path>";
  }
  return "<svg viewBox=\"0 0 240 480\" role=\"img\" aria-label=\"Figur anatomi otot\">" + s + "</svg>";
}

/* ---------- Util DOM ---------- */
const $ = id => document.getElementById(id);
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
let toastTimer = null;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

/* ---------- Navigasi ---------- */
let currentScreen = "latihan";
let editSplitId = null;
function showScreen(name) {
  currentScreen = name;
  for (const s of ["latihan", "detail", "split", "edit", "report", "kalender", "data"]) {
    $("screen-" + s).hidden = s !== name;
  }
  document.querySelectorAll("#bottom-nav a").forEach(a => {
    if (a.dataset.screen === name || (name === "detail" && a.dataset.screen === "latihan")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (name === "latihan") renderLatihan();
  if (name === "detail") renderDetail();
  if (name === "split") renderSplit();
  if (name === "edit") renderEdit();
  if (name === "report") renderReport();
  if (name === "kalender") renderKalender();
  if (name === "data") renderData();
  window.scrollTo(0, 0);
}
document.querySelectorAll("#bottom-nav a").forEach(a => {
  a.addEventListener("click", e => { e.preventDefault(); showScreen(a.dataset.screen); });
});
$("btn-goto-split").addEventListener("click", () => showScreen("split"));
$("btn-back-split").addEventListener("click", () => showScreen("split"));


/* ---------- Putar anatomi 3D: depan -> samping -> belakang ---------- */
/* Siklus 4 hentian: depan, samping, belakang, samping. Figur mengikuti jari
   dengan rotateY kontinu + perspektif, lantai bayangan dan kilau cahaya
   bergerak mengikuti sudut, jadi terasa berdimensi bukan flip datar. */
const ANATOMY_CYCLE = ["front", "side", "back", "side"];
const ANATOMY_LABEL = { front: "Depan", side: "Samping", back: "Belakang" };
function setupAnatomyRotation(name, getView, applyView) {
  const fig = $("anatomy-" + name);
  const wrap = fig.parentElement;
  const btn = $("rotate-" + name);
  const label = $("rotate-label-" + name);
  const floor = wrap.querySelector(".anatomy-floor");
  const shine = wrap.querySelector(".anatomy-shine");
  let idx = Math.max(0, ANATOMY_CYCLE.indexOf(getView()));
  let animating = false, startX = null, startY = null, swiped = false, dragP = 0, dragDir = 1;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function syncLabel() {
    const v = getView();
    label.textContent = ANATOMY_LABEL[v] || "Depan";
    btn.setAttribute("aria-label",
      "Putar anatomi " + name + " 3D, sekarang tampak " + (ANATOMY_LABEL[v] || "depan").toLowerCase());
    fig.setAttribute("aria-label", name === "report"
      ? "Anatomi otot tampak " + (ANATOMY_LABEL[v] || "depan").toLowerCase() + ", ketuk otot untuk melihat progres, geser untuk memutar 3D"
      : "Anatomi otot split yang dipilih, tampak " + (ANATOMY_LABEL[v] || "depan").toLowerCase() + ", geser untuk memutar 3D");
  }
  /* p: 0..1 kemajuan putaran ke hentian berikut, dir: arah */
  function paint(p, dir) {
    const svg = fig.querySelector("svg");
    if (!svg) return;
    const twist = dir * 72 * Math.sin(Math.PI * p);          /* badan memutar menyamping */
    const squeeze = 1 - 0.16 * Math.sin(Math.PI * p);        /* profil lebih ramping */
    const lift = -6 * Math.sin(Math.PI * p);
    const bright = 0.78 + 0.22 * Math.cos(Math.PI * p);
    svg.style.transform = "rotateY(" + twist.toFixed(1) + "deg) scaleX(" + squeeze.toFixed(3) +
      ") translateY(" + lift.toFixed(1) + "px)";
    svg.style.filter = "brightness(" + bright.toFixed(2) + ")";
    if (floor) {
      floor.style.transform = "translateX(-50%) scaleX(" + (1 - 0.38 * Math.sin(Math.PI * p)).toFixed(3) + ")";
      floor.style.opacity = (0.85 - 0.35 * Math.sin(Math.PI * p)).toFixed(2);
    }
    if (shine) {
      shine.style.opacity = (0.55 * Math.sin(Math.PI * p)).toFixed(2);
      shine.style.transform = "translateX(" + (dir * (p * 160 - 80)).toFixed(0) + "%) skewX(-14deg)";
    }
  }
  function clearPaint() {
    const svg = fig.querySelector("svg");
    if (svg) { svg.style.transform = ""; svg.style.filter = ""; svg.style.transition = ""; }
    if (floor) { floor.style.transform = ""; floor.style.opacity = ""; }
    if (shine) { shine.style.opacity = "0"; shine.style.transform = ""; }
  }
  function animateTo(targetIdx, dir, fromP) {
    if (animating) return;
    const fromView = ANATOMY_CYCLE[idx];
    const toView = ANATOMY_CYCLE[targetIdx];
    if (reduced()) { idx = targetIdx; applyView(toView); clearPaint(); syncLabel(); return; }
    animating = true;
    const t0 = performance.now(), dur = 680 * (1 - (fromP || 0)) + 120;
    let swapped = false;
    function frame(now) {
      const raw = Math.min(1, (fromP || 0) + (now - t0) / dur * (1 - (fromP || 0)));
      const p = raw < .5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2; /* easeInOut */
      if (!swapped && raw >= .5) { swapped = true; applyView(toView); }
      paint(p, dir);
      if (raw < 1) requestAnimationFrame(frame);
      else { idx = targetIdx; animating = false; clearPaint(); syncLabel(); }
    }
    requestAnimationFrame(frame);
  }
  function rotate(dir) { animateTo((idx + dir + 4) % 4, dir, 0); }
  btn.addEventListener("click", () => rotate(1));

  fig.addEventListener("pointerdown", e => {
    if (animating) return;
    startX = e.clientX; startY = e.clientY; swiped = false; dragP = 0;
  });
  fig.addEventListener("pointermove", e => {
    if (startX === null || animating) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      dragDir = dx < 0 ? 1 : -1;
      dragP = Math.min(1, Math.abs(dx) / 200);
      const target = ANATOMY_CYCLE[(idx + dragDir + 4) % 4];
      const want = dragP >= .5 ? target : ANATOMY_CYCLE[idx];
      if (getView() !== want) applyView(want);
      paint(dragP, dragDir);
    }
  });
  const endSwipe = () => {
    if (startX === null) return;
    startX = null; startY = null;
    if (swiped && dragP >= .32) {
      animateTo((idx + dragDir + 4) % 4, dragDir, dragP);
    } else if (swiped) {
      if (getView() !== ANATOMY_CYCLE[idx]) applyView(ANATOMY_CYCLE[idx]);
      clearPaint();
    }
    if (swiped) setTimeout(() => { swiped = false; }, 80);
  };
  fig.addEventListener("pointerup", endSwipe);
  fig.addEventListener("pointercancel", endSwipe);
  /* swipe jangan ikut memencet otot di Report */
  fig.addEventListener("click", e => {
    if (swiped) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  syncLabel();
  return { syncLabel, syncTo(view) {
    idx = Math.max(0, ANATOMY_CYCLE.indexOf(view));
    applyView(view); clearPaint(); syncLabel();
  } };
}

/* ---------- Layar Latihan ---------- */
let latihanView = "front";
let latihanListOpen = false;
setupAnatomyRotation("latihan", () => latihanView, v => { latihanView = v; renderLatihan(); });
$("btn-mulai-latihan").addEventListener("click", () => {
  latihanListOpen = !latihanListOpen;
  renderLatihan();
});
$("btn-latihan-selesai").addEventListener("click", () => {
  const n = new Date();
  kalenderTahun = n.getFullYear(); kalenderBulan = n.getMonth();
  kalenderDipilih = kunciHari();
  showScreen("kalender");
});
$("btn-tambah-dari-latihan").addEventListener("click", () => {
  const split = splitAktif();
  if (!split) return;
  editSplitId = split.id;
  showScreen("edit");
});

function renderLatihan() {
  const split = splitAktif();
  const chips = $("split-chips");
  chips.innerHTML = state.splits.map(s =>
    "<button type=\"button\" data-id=\"" + s.id + "\" class=\"" +
    (split && s.id === split.id ? "is-active" : "") + "\">" + esc(s.name) + "</button>"
  ).join("");
  chips.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    if (state.activeSplitId !== b.dataset.id) latihanListOpen = false;
    state.activeSplitId = b.dataset.id; simpan(); renderLatihan();
  }));

  $("latihan-empty").hidden = !!split;
  $("btn-mulai-latihan").hidden = !split;
  $("exercise-panel").hidden = !split || !latihanListOpen;
  $("btn-mulai-latihan").setAttribute("aria-expanded", split && latihanListOpen ? "true" : "false");
  $("start-workout-label").textContent = latihanListOpen ? "Tutup Daftar Gerakan" : "Mulai Latihan";

  if (!split) {
    $("hero-title").innerHTML = "Split <span>—</span>";
    $("hero-overload").textContent = "Buat split pertamamu di menu Split";
    $("hero-badge").hidden = true;
    $("anatomy-latihan").innerHTML = anatomySVG(latihanView, new Set(), null);
    $("exercise-cards").innerHTML = "";
    $("exercise-empty").hidden = true;
    $("start-workout-meta").textContent = "";
    $("btn-latihan-selesai").hidden = true;
    return;
  }

  $("hero-title").innerHTML = "Split <span>" + esc(split.name) + "</span>";
  const dueList = split.exercises.filter(latihanDue);
  $("hero-badge").hidden = dueList.length === 0;
  if (split.exercises.length === 0) {
    $("hero-overload").textContent = "Split ini belum ada gerakannya";
  } else if (dueList.length > 0) {
    $("hero-overload").textContent = dueList.length + " gerakan siap dinaikkan bebannya";
  } else {
    const hari = Math.min.apply(null, split.exercises.map(ex =>
      hariMenujuTempo(ex.terakhirUbah, state.settings.intervalMinggu, Date.now())));
    $("hero-overload").textContent = hari <= 7
      ? "Overload dalam " + hari + " hari"
      : "Overload dalam " + Math.ceil(hari / 7) + " minggu";
  }

  const doneCount = split.exercises.filter(ex => gerakanSelesai(split.id, ex.id)).length;
  $("start-workout-meta").textContent = split.exercises.length
    ? doneCount + "/" + split.exercises.length + " selesai"
    : "belum ada gerakan";
  $("exercise-empty").hidden = split.exercises.length > 0;
  /* Semua gerakan centang hijau -> tombol Latihan Selesai muncul. */
  $("btn-latihan-selesai").hidden =
    !(split.exercises.length > 0 && doneCount === split.exercises.length);

  const active = new Set(split.exercises.map(ex => ex.otot));
  $("anatomy-latihan").innerHTML = anatomySVG(latihanView, active, null);

  $("exercise-cards").innerHTML = split.exercises.map(ex => {
    const done = gerakanSelesai(split.id, ex.id);
    return "<li class=\"exercise" + (done ? " is-done" : "") + "\" data-id=\"" + ex.id +
      "\" role=\"button\" tabindex=\"0\" aria-label=\"" + esc(ex.nama) + (done ? ", sudah selesai" : "") + "\">" +
      "<span class=\"exercise-main\"><span class=\"exercise-name\">" + esc(ex.nama) + "</span>" +
      "<small>" + ex.repMin + "–" + ex.repMax + " repetisi • " + esc(ex.otot) + "</small></span>" +
      "<strong>" + formatBeban(ex.beban) + " " + esc(ex.satuan) + "</strong>" +
      (done ? "<i class=\"done-badge\" title=\"Sudah selesai\">✓</i>"
            : (latihanDue(ex) ? "<i class=\"due-badge\" title=\"Waktunya overload\"></i>" : "<i class=\"exercise-chevron\" aria-hidden=\"true\">›</i>")) +
    "</li>";
  }).join("");
  $("exercise-cards").querySelectorAll(".exercise").forEach(card => {
    const open = () => openDetail(split.id, card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}


/* Ilustrasi gerakan: persis bila ada, selain itu contoh grup otot utamanya */
const ILUSTRASI_PERSIS = {
  "Barbell Bench Press": "barbell-bench-press",
  "Dumbbell Bench Press": "dumbbell-bench-press",
  "Incline Barbell Bench Press": "incline-barbell-bench-press",
  "Incline Dumbbell Bench Press": "incline-dumbbell-bench-press",
  "Incline Smith Machine Chest Press": "incline-smith-chest-press",
  "Smith Machine Chest Press": "smith-machine-chest-press",
  "Machine Chest Press": "machine-chest-press",
  "Incline Machine Chest Press": "incline-machine-chest-press",
  "Cable Chest Fly": "cable-chest-fly",
  "Low to High Cable Fly": "low-to-high-cable-fly",
  "High to Low Cable Fly": "high-to-low-cable-fly",
  "Pec Deck Fly": "pec-deck-fly",
  "Dumbbell Fly": "dumbbell-fly",
  "Incline Dumbbell Fly": "incline-dumbbell-fly",
  "Push Up": "push-up",
  "Chest Dips": "chest-dips",
  "Decline Bench Press": "decline-bench-press",
  "Lat Pulldown": "lat-pulldown",
  "Wide Grip Lat Pulldown": "lat-pulldown-wide",
  "Close Grip Lat Pulldown": "lat-pulldown-close",
  "Pull Up": "pull-up",
  "Chin Up": "chin-up",
  "Assisted Pull Up": "assisted-pull-up",
  "Straight Arm Pulldown": "straight-arm-pulldown",
  "Single Arm Lat Pulldown": "single-arm-lat-pulldown",
  "Machine Lat Pulldown": "machine-lat-pulldown",
  "Dumbbell Pullover": "dumbbell-pullover",
  "Barbell Row": "barbell-row",
  "Pendlay Row": "pendlay-row",
  "Dumbbell Row": "dumbbell-row",
  "Chest Supported Row": "chest-supported-row",
  "Upper Back Row with Support Bench": "upper-back-row-dumbbell",
  "Seated Cable Row": "seated-cable-row",
  "Wide Grip Cable Row": "wide-grip-cable-row",
  "T-Bar Row": "t-bar-row",
  "Machine Row": "machine-row",
  "Smith Machine Row": "smith-machine-row",
  "Face Pull": "face-pull",
  "Deadlift": "deadlift",
  "Romanian Deadlift": "romanian-deadlift",
  "Back Extension": "back-extension",
  "Shrug": "shrug",
  "Barbell Shrug": "barbell-shrug",
  "Overhead Press": "overhead-press",
  "Dumbbell Shoulder Press": "dumbbell-shoulder-press",
  "Machine Shoulder Press": "machine-shoulder-press",
  "Smith Machine Shoulder Press": "smith-machine-shoulder-press",
  "Arnold Press": "arnold-press",
  "Front Raise": "front-raise",
  "Lateral Raise": "lateral-raise",
  "Cable Lateral Raise": "cable-lateral-raise",
  "Machine Lateral Raise": "machine-lateral-raise",
  "Upright Row": "upright-row",
  "Rear Delt Fly": "rear-delt-fly",
  "Reverse Pec Deck": "reverse-pec-deck",
  "Cable Rear Delt Fly": "cable-rear-delt-fly",
  "Barbell Bicep Curl": "barbell-bicep-curl",
  "Dumbbell Bicep Curl": "dumbbell-bicep-curl",
  "Hammer Curl": "hammer-curl",
  "Incline Dumbbell Curl": "incline-dumbbell-curl",
  "Preacher Curl": "preacher-curl",
  "Cable Bicep Curl": "cable-bicep-curl",
  "Machine Bicep Curl": "machine-bicep-curl",
  "Concentration Curl": "concentration-curl",
  "EZ Bar Curl": "ez-bar-curl",
  "Spider Curl": "spider-curl",
  "Bayesian Cable Curl": "bayesian-cable-curl",
  "Tricep Pushdown": "tricep-pushdown",
  "Rope Tricep Pushdown": "rope-tricep-pushdown",
  "Overhead Cable Tricep Extension": "overhead-cable-tricep-extension",
  "Skull Crusher": "skull-crusher",
  "Close Grip Bench Press": "close-grip-bench-press",
  "Dumbbell Kickback": "dumbbell-kickback",
  "Machine Tricep Extension": "machine-tricep-extension",
  "Bench Dips": "bench-dips",
  "Single Arm Cable Tricep Extension": "single-arm-cable-tricep-extension",
  "Wrist Curl": "wrist-curl",
  "Reverse Wrist Curl": "reverse-wrist-curl",
  "Farmer Walk": "farmer-walk",
  "Barbell Squat": "barbell-squat",
  "Smith Machine Squat": "smith-machine-squat",
  "Leg Press": "leg-press",
  "Hack Squat": "hack-squat",
  "Leg Extension": "leg-extension",
  "Bulgarian Split Squat": "bulgarian-split-squat",
  "Walking Lunge": "walking-lunge",
  "Goblet Squat": "goblet-squat",
  "Pendulum Squat": "pendulum-squat",
  "Sissy Squat": "sissy-squat",
  "Lying Hamstring Curl": "lying-hamstring-curl",
  "Seated Hamstring Curl": "seated-hamstring-curl",
  "Standing Hamstring Curl": "standing-hamstring-curl",
  "Dumbbell Romanian Deadlift": "dumbbell-romanian-deadlift",
  "Good Morning": "good-morning",
  "Nordic Curl": "nordic-curl",
  "Hip Thrust": "hip-thrust",
  "Machine Hip Thrust": "machine-hip-thrust",
  "Cable Kickback": "cable-kickback",
  "Hip Abduction Machine": "hip-abduction-machine",
  "Hip Adduction Machine": "hip-adduction",
  "Sumo Squat": "sumo-squat",
  "Glute Bridge": "glute-bridge",
  "Standing Calf Raise": "calf-raise",
  "Seated Calf Raise": "seated-calf-raise",
  "Smith Machine Calf Raise": "smith-machine-calf-raise",
  "Leg Press Calf Raise": "leg-press-calf-raise",
  "Donkey Calf Raise": "donkey-calf-raise",
  "Single Leg Calf Raise": "single-leg-calf-raise",
  "Crunch": "crunch",
  "Cable Crunch": "cable-crunch",
  "Machine Crunch": "machine-crunch",
  "Leg Raise": "leg-raise",
  "Hanging Leg Raise": "hanging-leg-raise",
  "Plank": "plank",
  "Russian Twist": "russian-twist",
  "Ab Wheel Rollout": "ab-wheel-rollout",
  "Front Squat": "front-squat",
  "Sumo Deadlift": "sumo-deadlift",
  "Trap Bar Deadlift": "trap-bar-deadlift",
  "JM Press": "jm-press",
  "Cable Woodchopper": "cable-woodchopper",
  "Weighted Sit Up": "weighted-sit-up",
  "Step Up": "step-up",
  "Reverse Lunge": "reverse-lunge",
  "Glute Ham Raise": "glute-ham-raise",
  "Landmine Press": "landmine-press",
  "Pike Push Up": "pike-push-up",
  "Cable Y Raise": "cable-y-raise",
  "Rear Delt Row": "rear-delt-row",
  "Incline Push Up": "incline-push-up",
  "Dumbbell Squeeze Press": "dumbbell-squeeze-press",
  "Dumbbell Floor Press": "dumbbell-floor-press",
  "Cable Crossover": "cable-crossover",
  "Rack Pull": "rack-pull",
  "Pinwheel Curl": "pinwheel-curl",
  "Reverse Curl": "reverse-curl",
  "Decline Dumbbell Bench Press": "decline-dumbbell-bench-press",
  "Decline Smith Machine Chest Press": "decline-smith-machine-chest-press",
  "Hammer Strength Chest Press": "hammer-strength-chest-press",
  "Hammer Strength Incline Press": "hammer-strength-incline-press",
  "Single Arm Cable Chest Fly": "single-arm-cable-chest-fly",
  "Assisted Chest Dips": "assisted-chest-dips",
  "Neutral Grip Lat Pulldown": "lat-pulldown-close",
  "Behind Neck Lat Pulldown": "behind-neck-lat-pulldown",
  "Hammer Strength Lat Pulldown": "hammer-strength-lat-pulldown",
  "Meadows Row": "meadows-row",
  "Single Arm Cable Row": "single-arm-cable-row",
  "Hammer Strength Row": "hammer-strength-row",
  "Seal Row": "seal-row",
  "Inverted Row": "inverted-row",
  "Cable Shrug": "cable-shrug",
  "Machine Shrug": "machine-shrug",
  "Behind Neck Press": "behind-neck-press",
  "Cable Front Raise": "cable-front-raise",
  "Seated Lateral Raise": "seated-lateral-raise",
  "Leaning Lateral Raise": "leaning-lateral-raise",
  "Bent Over Reverse Fly": "bent-over-reverse-fly",
  "Chest Supported Reverse Fly": "chest-supported-reverse-fly",
  "Alternating Dumbbell Curl": "alternating-dumbbell-curl",
  "Single Arm Cable Curl": "single-arm-cable-curl",
  "Hammer Strength Bicep Curl": "hammer-strength-bicep-curl",
  "Drag Curl": "drag-curl",
  "Overhead Dumbbell Tricep Extension": "overhead-dumbbell-tricep-extension",
  "Tate Press": "tate-press",
  "Cable Kickback Tricep": "cable-kickback-tricep",
  "Wrist Roller": "wrist-roller",
  "Belt Squat": "belt-squat",
  "Box Squat": "box-squat",
  "Pause Squat": "pause-squat",
  "Single Leg Press": "single-leg-press",
  "Spanish Squat": "spanish-squat",
  "Stiff Leg Deadlift": "stiff-leg-deadlift",
  "Single Leg Romanian Deadlift": "single-leg-romanian-deadlift",
  "Cable Pull Through": "cable-pull-through",
  "Machine Kickback": "machine-kickback",
  "Frog Pump": "frog-pump",
  "Copenhagen Plank": "copenhagen-plank",
  "Standing Cable Hip Adduction": "standing-cable-hip-adduction",
  "Hack Squat Calf Raise": "hack-squat-calf-raise",
  "Tibialis Raise": "tibialis-raise",
  "Decline Sit Up": "decline-sit-up",
  "Side Plank": "side-plank",
  "Dead Bug": "dead-bug",
  "Pallof Press": "pallof-press",
  "Hyperextension": "hyperextension",
  "Reverse Hyperextension": "reverse-hyperextension",
  "Upper Back Row with Support Bench (Machine)": "upper-back-row",
  "Preacher Hammer Curl": "preacher-hammer-curl"
};
const ILUSTRASI_GRUP = {
  "Dada": "dumbbell-bench-press", "Lat": "lat-pulldown",
  "Punggung Atas": "upper-back-row", "Punggung Bawah": "back-extension",
  "Trapezius": "barbell-shrug", "Bahu Depan": "dumbbell-shoulder-press",
  "Bahu Samping": "lateral-raise", "Bahu Belakang": "reverse-pec-deck",
  "Bicep": "barbell-bicep-curl", "Tricep": "rope-tricep-pushdown",
  "Forearm": "wrist-curl", "Brachioradialis": "reverse-curl", "Quadriceps": "leg-press",
  "Hamstring": "lying-hamstring-curl", "Glutes": "hip-thrust",
  "Adductor": "hip-adduction", "Calf": "calf-raise", "Perut": "cable-crunch"
};
function ilustrasiGerakan(ex) {
  const persis = ILUSTRASI_PERSIS[ex.nama];
  const file = persis || ILUSTRASI_GRUP[ex.otot] || "dumbbell-bench-press";
  return { src: "assets/ilustrasi/" + file + ".webp",
           caption: persis ? "Ilustrasi gerakan" : "Contoh grup " + ex.otot + " — bukan ilustrasi gerakan ini" };
}

/* ---------- Layar Detail Gerakan + stopwatch custom ---------- */
let detailCtx = null; // {splitId, exerciseId}
let restDurasi = 90, restSisa = 90, restEndAt = null, restTick = null;
function openDetail(splitId, exerciseId) {
  detailCtx = { splitId: splitId, exerciseId: exerciseId };
  showScreen("detail");
}
function detailExercise() {
  if (!detailCtx) return null;
  const split = state.splits.find(s => s.id === detailCtx.splitId);
  if (!split) return null;
  const ex = split.exercises.find(x => x.id === detailCtx.exerciseId);
  return ex ? { split: split, ex: ex } : null;
}
function renderDetail() {
  const ctx = detailExercise();
  if (!ctx) { showScreen("latihan"); return; }
  const ilustrasi = ilustrasiGerakan(ctx.ex);
  $("detail-illustration").src = ilustrasi.src;
  $("detail-illustration").alt = "Ilustrasi " + ctx.ex.nama;
  $("detail-illustration-caption").textContent = ilustrasi.caption;
  $("detail-title").textContent = ctx.ex.nama;
  $("detail-sub").textContent = ctx.split.name + " • " + ctx.ex.otot +
    (gerakanSelesai(ctx.split.id, ctx.ex.id) ? " • sudah selesai ✓" : "");
  $("detail-rep").textContent = ctx.ex.repMin + "–" + ctx.ex.repMax;
  $("detail-beban").textContent = formatBeban(ctx.ex.beban) + " " + ctx.ex.satuan;
  $("input-rest-menit").value = state.settings.restMenit;
  $("input-rest-detik").value = state.settings.restDetik;
  setRestDurasi(totalDetikRest(state.settings.restMenit, state.settings.restDetik));
}
function renderRest() {
  if (restEndAt) restSisa = Math.max(0, (restEndAt - Date.now()) / 1000);
  $("detail-time").textContent = formatWaktu(restSisa);
  $("btn-rest-toggle").textContent = restEndAt ? "Jeda" : (restSisa < restDurasi && restSisa > 0 ? "Lanjut" : "Mulai");
  if (restEndAt && restSisa <= 0) {
    stopRest();
    toast("Waktu rest selesai.");
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
}
function stopRest() { restEndAt = null; clearInterval(restTick); restTick = null; }
function setRestDurasi(detik) {
  stopRest();
  restDurasi = Math.max(1, detik); restSisa = restDurasi;
  state.settings.restMenit = Math.floor(restDurasi / 60);
  state.settings.restDetik = restDurasi % 60;
  $("input-rest-menit").value = state.settings.restMenit;
  $("input-rest-detik").value = state.settings.restDetik;
  simpan(); renderRest();
}
$("input-rest-menit").addEventListener("change", () =>
  setRestDurasi(totalDetikRest($("input-rest-menit").value, $("input-rest-detik").value)));
$("input-rest-detik").addEventListener("change", () =>
  setRestDurasi(totalDetikRest($("input-rest-menit").value, $("input-rest-detik").value)));
$("rest-presets").querySelectorAll("button").forEach(b =>
  b.addEventListener("click", () => setRestDurasi(parseInt(b.dataset.detik, 10))));
$("btn-rest-toggle").addEventListener("click", () => {
  if (restEndAt) { restSisa = Math.max(0, (restEndAt - Date.now()) / 1000); stopRest(); }
  else {
    if (restSisa <= 0) restSisa = restDurasi;
    restEndAt = Date.now() + restSisa * 1000;
    restTick = setInterval(renderRest, 200);
  }
  renderRest();
});
$("btn-rest-reset").addEventListener("click", () => setRestDurasi(restDurasi));
$("btn-back-latihan").addEventListener("click", () => { stopRest(); showScreen("latihan"); });
$("btn-selesai-gerakan").addEventListener("click", () => {
  const ctx = detailExercise(); if (!ctx) return;
  stopRest();
  tandaiSelesai(ctx.split.id, ctx.ex.id);
  showScreen("latihan");
  toast(ctx.ex.nama + " selesai ✓");
});

/* ---------- Layar Split ---------- */
function renderSplit() {
  const wrap = $("split-list");
  if (state.splits.length === 0) {
    wrap.innerHTML = "<div class=\"empty\"><p>Belum ada split. Beri nama bebas di bawah, misalnya Upper atau Lower.</p></div>";
    return;
  }
  wrap.innerHTML = state.splits.map(s => {
    const otot = Array.from(new Set(s.exercises.map(ex => ex.otot)));
    return "<section class=\"card split-card\" data-id=\"" + s.id + "\" role=\"button\" tabindex=\"0\">" +
      "<div class=\"split-head\"><h2>" + esc(s.name) + "</h2>" +
      "<span class=\"split-meta\">" + s.exercises.length + " gerakan" +
      (otot.length ? " • " + esc(otot.slice(0, 3).join(" • ").toLowerCase()) : "") + "</span></div>" +
      (s.exercises.length
        ? "<ul>" + s.exercises.map(ex =>
            "<li><span>" + esc(ex.nama) + "</span><strong>" +
            formatBeban(ex.beban) + " " + esc(ex.satuan) + "</strong></li>").join("") + "</ul>"
        : "<p>Belum ada gerakan. Ketuk untuk menambah.</p>") +
      "</section>";
  }).join("");
  wrap.querySelectorAll(".split-card").forEach(card => {
    const open = () => { editSplitId = card.dataset.id; showScreen("edit"); };
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
  });
}
$("form-split-baru").addEventListener("submit", e => {
  e.preventDefault();
  const nama = $("input-split-nama").value.trim();
  if (!nama) return;
  const split = { id: uid(), name: nama, exercises: [] };
  state.splits.push(split);
  if (!state.activeSplitId) state.activeSplitId = split.id;
  $("input-split-nama").value = "";
  simpan();
  editSplitId = split.id;
  showScreen("edit");
  toast("Split \"" + nama + "\" dibuat. Tambahkan gerakannya.");
});


/* ---------- Preview ringkas repetisi/interval (beban: angka besar di kotak + satuan kecil satu garis, tanpa kotak preview) ---------- */
function angkaDariInput(id) {
  const mentah = String($(id).value || "").trim().replace(",", ".");
  if (!mentah) return null;
  const n = parseFloat(mentah);
  return isNaN(n) ? null : n;
}
function updatePreviewRepetisi() {
  const a = angkaDariInput("input-rep-min");
  const b = angkaDariInput("input-rep-max");
  $("preview-repetisi").textContent = (a === null && b === null)
    ? "Repetisi: — kali (ketik angkanya)"
    : "Repetisi: " + (a === null ? "—" : Math.trunc(a)) + "–" + (b === null ? "—" : Math.trunc(b)) + " kali";
}
function updatePreviewInterval(inputId, previewId) {
  const n = angkaDariInput(inputId);
  $(previewId).textContent = n === null
    ? "Overload tiap — minggu (ketik angkanya)"
    : "Overload tiap " + Math.trunc(n) + " minggu";
}
function updateSemuaPreviewAngka() {
  updatePreviewRepetisi();
  updatePreviewInterval("input-interval-edit", "preview-interval-edit");
  updatePreviewInterval("input-interval-data", "preview-interval-data");
}
["input-rep-min", "input-rep-max"].forEach(id => {
  $(id).addEventListener("input", updatePreviewRepetisi);
  $(id).addEventListener("change", updatePreviewRepetisi);
});
$("input-interval-edit").addEventListener("input", () =>
  updatePreviewInterval("input-interval-edit", "preview-interval-edit"));
$("input-interval-data").addEventListener("input", () =>
  updatePreviewInterval("input-interval-data", "preview-interval-data"));

/* ---------- Layar Edit Split ---------- */
function editSplit() { return state.splits.find(s => s.id === editSplitId) || null; }
function renderEdit() {
  const split = editSplit();
  if (!split) { showScreen("split"); return; }
  $("edit-title").textContent = "Edit Split " + split.name;
  $("input-rename-split").value = split.name;
  $("input-interval-edit").value = state.settings.intervalMinggu;
  updatePreviewInterval("input-interval-edit", "preview-interval-edit");
  const wrap = $("edit-exercise-list");
  if (split.exercises.length === 0) {
    wrap.innerHTML = "<div class=\"empty\"><p>Belum ada gerakan di split ini.</p></div>";
    return;
  }
  wrap.innerHTML = split.exercises.map(ex =>
    "<div class=\"edit-row\">" +
      "<div class=\"grow\"><div class=\"name\">" + esc(ex.nama) + "</div>" +
      "<div class=\"sub\">beban " + formatBeban(ex.beban) + " " + esc(ex.satuan) +
      " • repetisi " + ex.repMin + "–" + ex.repMax + " • " + esc(ex.otot) +
      (latihanDue(ex) ? " • <span class=\"due-text\">Waktunya Overload</span>" : "") +
      "</div></div>" +
      "<button type=\"button\" class=\"btn-mini\" data-edit=\"" + ex.id + "\">edit</button>" +
      "<button type=\"button\" class=\"btn-mini danger\" data-del=\"" + ex.id + "\">hapus</button>" +
    "</div>"
  ).join("");
  wrap.querySelectorAll("[data-edit]").forEach(b =>
    b.addEventListener("click", () => openExerciseModal(split, b.dataset.edit)));
  wrap.querySelectorAll("[data-del]").forEach(b =>
    b.addEventListener("click", () => {
      split.exercises = split.exercises.filter(ex => ex.id !== b.dataset.del);
      simpan(); renderEdit(); toast("Gerakan dihapus dari split.");
    }));
}
$("form-rename-split").addEventListener("submit", e => {
  e.preventDefault();
  const split = editSplit(); if (!split) return;
  const nama = $("input-rename-split").value.trim();
  if (!nama) return;
  split.name = nama; simpan(); renderEdit(); toast("Nama split disimpan.");
});
$("input-interval-edit").addEventListener("change", e => {
  const v = Math.max(1, Math.min(52, parseInt(e.target.value, 10) || 1));
  state.settings.intervalMinggu = v; e.target.value = v; simpan(); updateSemuaPreviewAngka();
  toast("Overload tiap " + v + " minggu.");
});
$("btn-hapus-split").addEventListener("click", () => {
  const split = editSplit(); if (!split) return;
  if (!confirm("Hapus split \"" + split.name + "\" beserta gerakannya?")) return;
  state.splits = state.splits.filter(s => s.id !== split.id);
  if (state.activeSplitId === split.id) {
    state.activeSplitId = state.splits.length ? state.splits[0].id : null;
  }
  simpan(); showScreen("split"); toast("Split dihapus.");
});

/* ---------- Picker gerakan ---------- */
let pickerMuscle = "Semua";
function renderPicker() {
  const q = $("input-search").value.trim().toLowerCase();
  $("muscle-filter").innerHTML = ["Semua"].concat(MUSCLES).map(m =>
    "<button type=\"button\" data-m=\"" + esc(m) + "\" class=\"" +
    (m === pickerMuscle ? "is-active" : "") + "\">" + esc(m) + "</button>").join("");
  $("muscle-filter").querySelectorAll("button").forEach(b =>
    b.addEventListener("click", () => { pickerMuscle = b.dataset.m; renderPicker(); }));
  const hasil = semuaGerakan().filter(g =>
    (pickerMuscle === "Semua" || g.otot_utama === pickerMuscle) &&
    (!q || g.nama.toLowerCase().includes(q)));
  $("picker-list").innerHTML = hasil.length
    ? hasil.map(g =>
        "<li><button type=\"button\" data-nama=\"" + esc(g.nama) + "\"><span>" + esc(g.nama) +
        "</span><small>" + esc(g.otot_utama) + " • " + esc(g.alat) + "</small></button></li>").join("")
    : "<li class=\"hint center\">Tidak ada gerakan yang cocok. Tambah manual di bawah.</li>";
  $("picker-list").querySelectorAll("button[data-nama]").forEach(b =>
    b.addEventListener("click", () => {
      const g = semuaGerakan().find(x => x.nama === b.dataset.nama);
      if (g) openExerciseModal(editSplit(), null, g);
    }));
}
$("btn-tambah-gerakan").addEventListener("click", () => {
  $("modal-picker").hidden = false;
  $("input-search").value = ""; pickerMuscle = "Semua";
  renderPicker();
});
$("btn-close-picker").addEventListener("click", () => { $("modal-picker").hidden = true; });
$("input-search").addEventListener("input", renderPicker);
$("select-manual-otot").innerHTML = MUSCLES.map(m =>
  "<option value=\"" + esc(m) + "\">" + esc(m) + "</option>").join("");
$("form-gerakan-manual").addEventListener("submit", e => {
  e.preventDefault();
  const nama = $("input-manual-nama").value.trim();
  if (!nama) return;
  const g = { nama: nama, otot_utama: $("select-manual-otot").value, alat: "Manual" };
  state.gerakanManual.push(g); simpan();
  $("input-manual-nama").value = "";
  openExerciseModal(editSplit(), null, g);
});

/* ---------- Modal setup / edit gerakan ---------- */
let modalCtx = null; // {splitId, exerciseId|null, gerakan}
function openExerciseModal(split, exerciseId, gerakan) {
  if (!split) return;
  modalCtx = { splitId: split.id, exerciseId: exerciseId || null, gerakan: gerakan || null };
  const ex = exerciseId ? split.exercises.find(x => x.id === exerciseId) : null;
  $("exercise-modal-title").textContent = ex ? "Edit " + ex.nama : (gerakan ? gerakan.nama : "Gerakan");
  $("exercise-modal-sub").textContent = ex
    ? "Naikkan beban di sini saat minggu overload. Riwayatnya tercatat otomatis."
    : "Isi beban saat ini dan range repetisi sebagai titik awal progres.";
  $("input-beban").value = ex ? ex.beban : "";
  $("select-satuan").value = ex ? ex.satuan : state.settings.satuanDefault;
  $("input-rep-min").value = ex ? ex.repMin : 8;
  $("input-rep-max").value = ex ? ex.repMax : 12;
  $("exercise-history").textContent = ex && ex.riwayat.length
    ? "Riwayat: " + ex.riwayat.slice(-3).map(r =>
        formatTanggalID(r.tanggal) + ": " + formatBeban(r.dari) + " → " + formatBeban(r.ke) + " " + ex.satuan
      ).join(" • ")
    : (ex ? "Beban awal: " + formatBeban(ex.bebanAwal) + " " + ex.satuan +
            " (" + formatPersen(persenNaik(ex.bebanAwal, ex.beban)) + " dari awal)" : "");
  updatePreviewRepetisi();
  $("modal-exercise").hidden = false;
}
$("btn-close-exercise").addEventListener("click", () => { $("modal-exercise").hidden = true; });
$("form-exercise").addEventListener("submit", e => {
  e.preventDefault();
  if (!modalCtx) return;
  const split = state.splits.find(s => s.id === modalCtx.splitId);
  if (!split) return;
  const beban = parseFloat(String($("input-beban").value).trim().replace(",", "."));
  const satuan = $("select-satuan").value;
  let repMin = parseInt($("input-rep-min").value, 10);
  let repMax = parseInt($("input-rep-max").value, 10);
  if (isNaN(beban) || beban < 0) { toast("Isi beban yang benar dulu."); return; }
  if (repMax < repMin) { const t = repMin; repMin = repMax; repMax = t; }
  const now = new Date().toISOString();
  if (modalCtx.exerciseId) {
    const ex = split.exercises.find(x => x.id === modalCtx.exerciseId);
    if (!ex) return;
    if (beban !== ex.beban) {
      ex.riwayat.push({ tanggal: now, dari: ex.beban, ke: beban });
      ex.terakhirUbah = now;
    }
    ex.beban = beban; ex.satuan = satuan; ex.repMin = repMin; ex.repMax = repMax;
    toast("Beban " + ex.nama + " disimpan: " + formatBeban(beban) + " " + satuan + ".");
  } else if (modalCtx.gerakan) {
    split.exercises.push({
      id: uid(),
      nama: modalCtx.gerakan.nama,
      otot: modalCtx.gerakan.otot_utama,
      alat: modalCtx.gerakan.alat,
      bebanAwal: beban, beban: beban, satuan: satuan,
      repMin: repMin, repMax: repMax,
      riwayat: [], terakhirUbah: now
    });
    toast(modalCtx.gerakan.nama + " ditambahkan ke " + split.name + ".");
  }
  simpan();
  $("modal-exercise").hidden = true;
  $("modal-picker").hidden = true;
  renderEdit();
});

/* ---------- Layar Report ---------- */
let reportView = "front";
let selectedMuscle = null;
const reportRotation = setupAnatomyRotation("report", () => reportView, v => { reportView = v; renderReport(); });

function latihanPerOtot(otot) {
  const hasil = [];
  for (const s of state.splits) {
    for (const ex of s.exercises) if (ex.otot === otot) hasil.push({ split: s.name, ex: ex });
  }
  return hasil;
}
function renderReport() {
  const trained = new Set();
  for (const s of state.splits) for (const ex of s.exercises) trained.add(ex.otot);
  // Aturan Dikky: otot yang dipencet saja yang merah; otot lain tidak ikut menyala.
  $("anatomy-report").innerHTML = anatomySVG(reportView, selectedMuscle ? new Set() : trained, selectedMuscle);
  $("anatomy-report").querySelectorAll("[data-muscle]").forEach(p =>
    p.addEventListener("click", () => { selectedMuscle = p.dataset.muscle; renderReport(); }));
  const chips = $("muscle-chips");
  chips.innerHTML = MUSCLES.map(m =>
    "<button type=\"button\" data-muscle=\"" + m + "\" class=\"" +
    (selectedMuscle === m ? "is-active" : "") + "\">" + esc(MUSCLE_LABEL[m]) + "</button>").join("");
  chips.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    selectedMuscle = b.dataset.muscle;
    const best = MUSCLE_BEST_VIEW[selectedMuscle];
    if (best && best !== reportView) reportRotation.syncTo(best); else renderReport();
  }));
  const detail = $("report-detail");
  if (!selectedMuscle) {
    detail.innerHTML = trained.size
      ? "<div class=\"empty\"><p>Otot merah adalah otot yang ada di split kamu. Ketuk satu otot untuk melihat persentase kenaikan bebannya dari awal.</p></div>"
      : "<div class=\"empty\"><p>Belum ada data. Buat split dan isi gerakannya dulu, progresmu akan muncul di sini.</p></div>";
    return;
  }
  const list = latihanPerOtot(selectedMuscle);
  if (list.length === 0) {
    detail.innerHTML = "<section class=\"card report-card\"><h2>" + esc(MUSCLE_LABEL[selectedMuscle] || selectedMuscle) +
      "</h2><p>Belum ada gerakan " + esc(selectedMuscle.toLowerCase()) +
      " di split kamu.</p></section>";
    return;
  }
  const rata = list.reduce((a, x) => a + persenNaik(x.ex.bebanAwal, x.ex.beban), 0) / list.length;
  detail.innerHTML = "<section class=\"card report-card\">" +
    "<h2>" + esc(MUSCLE_LABEL[selectedMuscle] || selectedMuscle) + "</h2>" +
    "<div class=\"report-percent\">" + formatPersen(rata) + "</div>" +
    "<p>Rata-rata kenaikan beban dari beban awal, dari " + list.length + " gerakan.</p>" +
    "<ul>" + list.map(x => {
      const naik = riwayatKenaikan(x.ex);
      const riwayatHtml = naik.length
        ? "<span class=\"report-history\">" + naik.map(r =>
            "<small>📅 " + esc(formatTanggalID(r.tanggal)) + ": " +
            formatBeban(r.dari) + " → " + formatBeban(r.ke) + " " + esc(x.ex.satuan) +
            " (" + formatPersen(r.persen) + ")</small>").join("") + "</span>"
        : "<span class=\"report-history\"><small>Belum ada kenaikan tercatat</small></span>";
      return "<li><span>" + esc(x.ex.nama) + " <small>(" + esc(x.split) + ")</small><br>" +
        "<small>Awal " + formatBeban(x.ex.bebanAwal) + " → sekarang " + formatBeban(x.ex.beban) + " " + esc(x.ex.satuan) + "</small>" +
        riwayatHtml + "</span>" +
        "<strong>" + formatPersen(persenNaik(x.ex.bebanAwal, x.ex.beban)) + "</strong></li>";
    }).join("") + "</ul></section>";
}

/* ---------- Layar Kalender ---------- */
let kalenderTahun = new Date().getFullYear();
let kalenderBulan = new Date().getMonth();
let kalenderDipilih = kunciHari();
function renderKalender() {
  if (!state.riwayatLatihan || typeof state.riwayatLatihan !== "object") state.riwayatLatihan = {};
  $("kalender-bulan").textContent = NAMA_BULAN[kalenderBulan] + " " + kalenderTahun;
  const hariIni = kunciHari();
  $("kalender-grid").innerHTML = buatGridKalender(kalenderTahun, kalenderBulan).map(sel => {
    const ada = Array.isArray(state.riwayatLatihan[sel.tanggal]) && state.riwayatLatihan[sel.tanggal].length > 0;
    const cls = "kalender-day" + (sel.dalamBulan ? "" : " is-outside") +
      (ada ? " has-workout" : "") + (sel.tanggal === hariIni ? " is-today" : "") +
      (sel.tanggal === kalenderDipilih ? " is-selected" : "");
    return "<button type=\"button\" role=\"gridcell\" data-tanggal=\"" + sel.tanggal + "\" class=\"" + cls +
      "\" aria-label=\"" + esc(formatTanggalID(sel.tanggal)) + (ada ? ", sudah latihan" : "") + "\">" +
      "<span>" + sel.hari + "</span>" + (ada ? "<i aria-hidden=\"true\">✓</i>" : "") + "</button>";
  }).join("");
  $("kalender-grid").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    kalenderDipilih = b.dataset.tanggal;
    const p = kalenderDipilih.split("-");
    kalenderTahun = Number(p[0]); kalenderBulan = Number(p[1]) - 1;
    renderKalender();
  }));
  const entri = state.riwayatLatihan[kalenderDipilih] || [];
  const detail = $("kalender-detail");
  if (!entri.length) {
    detail.innerHTML = "<section class=\"card kalender-detail-card\"><h2>" + esc(formatTanggalID(kalenderDipilih)) +
      "</h2><p>Belum ada latihan tercatat pada tanggal ini. Tanda latihan hanya tercatat otomatis pada hari ini saat kamu menekan tombol Selesai pada gerakan; tanggal lain tidak bisa ditambah, diubah, atau dihapus manual.</p></section>";
    return;
  }
  const perSplit = {};
  for (const e of entri) { if (!perSplit[e.splitNama]) perSplit[e.splitNama] = []; perSplit[e.splitNama].push(e.nama); }
  detail.innerHTML = "<section class=\"card kalender-detail-card\"><h2>✓ " + esc(formatTanggalID(kalenderDipilih)) +
    " — Sudah Latihan</h2>" + Object.keys(perSplit).map(nama =>
      "<h3>Split " + esc(nama) + "</h3><ul>" +
      perSplit[nama].map(n => "<li>✓ " + esc(n) + "</li>").join("") + "</ul>").join("") + "</section>";
}
$("btn-kalender-prev").addEventListener("click", () => {
  kalenderBulan--; if (kalenderBulan < 0) { kalenderBulan = 11; kalenderTahun--; } renderKalender();
});
$("btn-kalender-next").addEventListener("click", () => {
  kalenderBulan++; if (kalenderBulan > 11) { kalenderBulan = 0; kalenderTahun++; } renderKalender();
});
$("btn-kalender-hari-ini").addEventListener("click", () => {
  const n = new Date(); kalenderTahun = n.getFullYear(); kalenderBulan = n.getMonth();
  kalenderDipilih = kunciHari(); renderKalender();
});

/* ---------- Layar Data ---------- */
function renderData() {
  $("input-interval-data").value = state.settings.intervalMinggu;
  updatePreviewInterval("input-interval-data", "preview-interval-data");
  $("select-satuan-default").value = state.settings.satuanDefault;
  const totalGerakan = state.splits.reduce((a, s) => a + s.exercises.length, 0);
  $("data-summary").textContent =
    state.splits.length + " split • " + totalGerakan + " gerakan tercatat • " +
    LIBRARY.length + " gerakan bawaan" +
    (state.gerakanManual.length ? " + " + state.gerakanManual.length + " manual" : "") +
    ". Data tersimpan lokal di HP ini.";
}
$("input-interval-data").addEventListener("change", e => {
  const v = Math.max(1, Math.min(52, parseInt(e.target.value, 10) || 1));
  state.settings.intervalMinggu = v; e.target.value = v; simpan(); updateSemuaPreviewAngka();
  toast("Overload tiap " + v + " minggu.");
});
$("select-satuan-default").addEventListener("change", e => {
  state.settings.satuanDefault = e.target.value; simpan();
  toast("Satuan bawaan: " + e.target.value + ".");
});
$("btn-backup").addEventListener("click", () => {
  const payload = JSON.stringify(
    Object.assign({ aplikasi: "gym-saya", dieksporPada: new Date().toISOString() }, state), null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "backup-gym-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("File backup diunduh.");
});
$("input-restore").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || !Array.isArray(data.splits)) throw new Error("format");
      if (!confirm("Ganti data split/beban sekarang dengan isi file backup ini? Riwayat kalender yang sudah terkunci tidak dihapus, hanya digabungkan.")) return;
      const riwayatTerkunci = state.riwayatLatihan;
      state = Object.assign(stateAwal(), {
        splits: data.splits,
        gerakanManual: Array.isArray(data.gerakanManual) ? data.gerakanManual : [],
        activeSplitId: data.activeSplitId || null,
        settings: Object.assign(stateAwal().settings, data.settings || {}),
        /* Anti-curang: status selesai selain hari ini dari file diabaikan. */
        selesaiHari: data.selesaiHari && typeof data.selesaiHari === "object" && data.selesaiHari.tanggal === kunciHari()
          ? data.selesaiHari : { tanggal: kunciHari(), items: {} },
        riwayatLatihan: gabungRiwayatLatihan(riwayatTerkunci, data.riwayatLatihan)
      });
      seedKalenderDariSelesaiHari(); simpan(); renderData(); toast("Data berhasil dipulihkan.");
    } catch (err) {
      toast("File itu bukan backup gym yang valid.");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});
$("btn-reset-data").addEventListener("click", () => {
  if (!confirm("Hapus data split dan beban? Riwayat kalender latihan yang sudah terkunci tetap tersimpan dan tidak bisa dihapus manual. Tindakan ini tidak bisa dibatalkan.")) return;
  const riwayatTerkunci = state.riwayatLatihan;
  state = stateAwal(); state.riwayatLatihan = bersihkanRiwayatLatihan(riwayatTerkunci);
  selectedMuscle = null; editSplitId = null;
  simpan(); renderData(); toast("Data split dan beban dihapus. Riwayat kalender tetap terkunci.");
});

/* ---------- Mulai ---------- */
showScreen("latihan");
/* Pasang sebagai aplikasi di layar utama (PWA) */
let promptInstall = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); promptInstall = e;
  const card = $("card-install"); if (card) card.hidden = false;
});
const btnInstall = $("btn-install");
if (btnInstall) btnInstall.addEventListener("click", async () => {
  if (!promptInstall) return;
  promptInstall.prompt();
  await promptInstall.userChoice.catch(() => {});
  promptInstall = null; $("card-install").hidden = true;
});
window.addEventListener("appinstalled", () => { const c = $("card-install"); if (c) c.hidden = true; });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  /* Update otomatis: cek versi baru tiap aplikasi dibuka (abaikan cache HTTP
     untuk sw.js), lalu muat ulang sekali saat versi baru mengambil alih,
     supaya perbaikan tidak tertahan versi lama di HP. Pemasangan pertama
     tidak memuat ulang. */
  const adaControllerLama = !!navigator.serviceWorker.controller;
  let sedangMuatUlang = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!adaControllerLama || sedangMuatUlang) return;
    sedangMuatUlang = true;
    location.reload();
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
    .then(reg => reg.update())
    .catch(() => {});
}

/* Ekspor untuk pengujian Node */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { angkaDariInput, updatePreviewRepetisi, updatePreviewInterval, persenNaik, sudahJatuhTempo, hariMenujuTempo, formatPersen, anatomySVG, MUSCLES, MUSCLE_LABEL, MUSCLE_BEST_VIEW, MUSCLE_VIEWS, kunciHari, totalDetikRest, formatWaktu, formatTanggalID, riwayatKenaikan, buatGridKalender, catatLatihanKalender, bersihkanRiwayatLatihan, gabungRiwayatLatihan, tanggalKunciValid };
}
