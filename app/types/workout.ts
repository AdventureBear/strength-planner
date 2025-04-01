export interface Phase {
  name: string;
  duration: string;
  setsReps: string;
  focus: string[];
  tempo?: string;
}

export interface Exercise {
  name: string;
  category: string;
  link: string;
  isPlyo: boolean;
  isWarmup: boolean;
}

export interface WorkoutZone {
  name: string;
  description: string;
  exercises: Exercise[];
}

export interface Workout {
  name: string;
  zones: WorkoutZone[];
}

export interface WorkoutState {
  workouts: Workout[];
}

export interface WorkoutPlan {
  name: string;
  exercises: Exercise[];
}

export const phases: Phase[] = [
  {
    name: "Anatomical Adaptation",
    duration: "3–6 weeks",
    setsReps: "2–4 sets of 8–15 reps",
    focus: [
      "Multi-joint foundational movements",
      "Addressing imbalances",
      "Learning proper technique",
      "Intro to tempo training"
    ]
  },
  {
    name: "Hypertrophy",
    duration: "1.5–2.5 months",
    setsReps: "3–6 sets of 8–15 reps",
    focus: [
      "Multi-joint movements",
      "Refined joint balance",
      "Fewer exercises, more focused effort"
    ]
  },
  {
    name: "Max Strength",
    duration: "2–4 months",
    setsReps: "3–6 sets of 2–4 reps",
    focus: [
      "Lifting heavier with good form",
      "Continued technique under fatigue",
      "Joint balance with high neural load"
    ]
  },
  {
    name: "Transfer to Sport",
    duration: "1.5–3 months",
    setsReps: "2–6 sets of 3–12 reps",
    focus: [
      "Multi-joint patterns under breathing/postural control",
      "Target weak points (A, B, C priority system)",
      "Option: Energy-based strength (SSCT approach)"
    ]
  },
  {
    name: "Competition Focus / Maintenance",
    duration: "1–2 months",
    setsReps: "2–5 sets of 3–15 reps",
    focus: [
      "Energy management",
      "Minimize volume, focus on resilience",
      "Maintain movement patterns with minimal fatigue"
    ]
  }
]; 