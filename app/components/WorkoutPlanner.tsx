import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult, DroppableProvided, DraggableProvided } from '@hello-pangea/dnd';
import { Exercise, Phase, Workout } from '../types/workout';
import VideoModal from './VideoModal';
import { ShareIcon, ChevronUpIcon, ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { classNames } from '../utils/classNames';

interface WorkoutPlannerProps {
  phase: Phase;
  workouts: Workout[];
  onWorkoutsChange: (workouts: Workout[]) => void;
}

const exercises: Exercise[]  = [
    { name: "1-arm Deep Squat Stretch with Breath", category: "Mobility", link: "https://youtu.be/dQGY2-PAX9I", isPlyo: false, isWarmup: true },
    { name: "2-1-1 Tempo DB Shoulder Press", category: "Press", link: "https://youtu.be/VlrdkEcKWW4", isPlyo: false, isWarmup: false },
    { name: "2-1-1 Tempo Kettlebell Deadlift off block", category: "Hinge", link: "https://youtu.be/yJoi8lilK9o", isPlyo: false, isWarmup: false },
    { name: "2-1-1 Tempo Lat Pulldowns", category: "Pull", link: "https://youtu.be/4wxBsfCcca0", isPlyo: false, isWarmup: false },
    { name: "3-1-3-1 Tempo Goblet Squats", category: "Squat", link: "https://youtu.be/n1RHPe5Jvzg", isPlyo: false, isWarmup: false },
    { name: "B-Stance KB Deadlift", category: "Hinge", link: "https://youtu.be/Uw3yGXf7wJY", isPlyo: false, isWarmup: false },
    { name: "Backpedal", category: "Rotary Stability", link: "https://youtu.be/pd7daXXCrzA", isPlyo: false, isWarmup: true },
    { name: "Ballerinas", category: "Mobility", link: "https://youtu.be/9Y5ebrYwg5U", isPlyo: false, isWarmup: true },
    { name: "Band Assisted Brettzel", category: "Mobility", link: "https://youtu.be/tiMaqZnlnek", isPlyo: false, isWarmup: true },
    { name: "Band Hinges", category: "Hinge", link: "https://youtu.be/4sa_U0LKhAE", isPlyo: false, isWarmup: true },
    { name: "Band Latissimus Dorsi Pull Downs", category: "Pull", link: "https://youtu.be/gGsKMAtWiiE", isPlyo: false, isWarmup: false },
    { name: "Banded Back on Bench Hip Thrusts", category: "Hinge", link: "https://youtu.be/rRP-R9tNmN8", isPlyo: false, isWarmup: false },
    { name: "Banded Landmine Deadlift", category: "Hinge", link: "https://youtu.be/S0x3rAGmHoE", isPlyo: false, isWarmup: false },
    { name: "Bird-Dog Progressions", category: "Rotary Stability", link: "https://youtu.be/xFwnmNyniMA", isPlyo: false, isWarmup: false },
    { name: "Carioca/Grapevine", category: "Rotary Stability", link: "https://youtu.be/KzUhb_eBPME", isPlyo: false, isWarmup: true },
    { name: "Chin-Tuck Head Lift", category: "Mobility", link: "https://youtu.be/LpGTA3GGU-w", isPlyo: false, isWarmup: true },
    { name: "Corner Shoulder External Rotation", category: "Mobility", link: "https://youtu.be/98ZZxDhq0NA", isPlyo: false, isWarmup: true },
    { name: "Crocodile Breathing", category: "Breathing", link: "https://youtu.be/pt6o70Napf4", isPlyo: false, isWarmup: false },
    { name: "Double Kettlebell Deadlift from Blocks", category: "Hinge", link: "https://youtu.be/vvRewaEpNjI", isPlyo: false, isWarmup: false },
    { name: "Double Kettlebell Hover Deadlift", category: "Hinge", link: "https://youtu.be/ioCnR54AAPY", isPlyo: false, isWarmup: false },
    { name: "Dumbbell Swings", category: "Hinge", link: "https://youtu.be/S1fDzPczcLE", isPlyo: true, isWarmup: false },
    { name: "Dynamic Warmup", category: "Mobility", link: "https://youtu.be/KEyxHd7K3_A", isPlyo: false, isWarmup: true },
    { name: "Eastern Squat", category: "Squat", link: "https://youtu.be/ZaMwB7ANueY", isPlyo: false, isWarmup: true },
    { name: "Eccentric Band Pull-Throughs", category: "Hinge", link: "https://youtu.be/WwuL7yxFR-A", isPlyo: false, isWarmup: false },
    { name: "Eccentric Push Ups", category: "Push", link: "https://youtu.be/zRPihReae7w", isPlyo: false, isWarmup: false },
    { name: "Figure 4 Skips", category: "Rotary Stability", link: "https://youtu.be/LwklSGDtNJU", isPlyo: true, isWarmup: true },
    { name: "Frankensteins", category: "Mobility", link: "https://youtu.be/e9K3AgOhTHE", isPlyo: false, isWarmup: true },
    { name: "Frog Hip Lifts", category: "Hinge", link: "https://youtu.be/lliDv8l64KE", isPlyo: false, isWarmup: false },
    { name: "Front Plank Drag", category: "Rotary Stability", link: "https://youtu.be/p0yeK8doV8I", isPlyo: false, isWarmup: false },
    { name: "Front Plank for Cycling", category: "Rotary Stability", link: "https://youtu.be/ap7Ti2NhWWM", isPlyo: false, isWarmup: false },
    { name: "Front Plank Hand to Elbow", category: "Rotary Stability", link: "https://youtu.be/yz4ZgCSjROI", isPlyo: false, isWarmup: false },
    { name: "Front Plank Reach", category: "Rotary Stability", link: "https://youtu.be/-KRytV812Eo", isPlyo: false, isWarmup: false },
    { name: "Front Plank Reach Level 2", category: "Rotary Stability", link: "https://youtu.be/7PSb394-RqU", isPlyo: false, isWarmup: false },
    { name: "Front Squat Hand Position", category: "Squat", link: "https://youtu.be/dbkfM4dkIz0", isPlyo: false, isWarmup: true },
    { name: "Front Squat Front View of Knees", category: "Squat", link: "https://youtu.be/UczRDpVQgpo", isPlyo: false, isWarmup: true },
    { name: "Hands on Hips Vertical with STICK", category: "Mobility", link: "https://youtu.be/wzAusF9kOJc", isPlyo: false, isWarmup: true },
    { name: "Hands Overhead March", category: "Mobility", link: "https://youtu.be/roDn3ags-KE", isPlyo: false, isWarmup: true },
    { name: "Half Kneeling Adductor Walkouts", category: "Mobility", link: "https://youtu.be/WGiSy-CwILA", isPlyo: false, isWarmup: true },
    { name: "Wall Scap Slides with Retraction", category: "Pull", link: "https://youtu.be/Z81QYqzKjgM", isPlyo: false, isWarmup: true },
    { name: "Foam Roller Y Stretch", category: "Mobility", link: "https://youtu.be/hOJoVx4hzMM", isPlyo: false, isWarmup: true },
    { name: "Foam Roller W Stretch", category: "Mobility", link: "https://youtu.be/BS5JYM-bMgU", isPlyo: false, isWarmup: true },
    { name: "Hip Lift Reach", category: "Hinge", link: "https://youtu.be/9KcshzU54Cc", isPlyo: false, isWarmup: true },
    { name: "Lunge, Reach, Twist Psoas Stretch", category: "Mobility", link: "https://youtu.be/VqsJ-PPJHcM", isPlyo: false, isWarmup: true },
    { name: "Wall Hip Flexor Warmup", category: "Mobility", link: "https://youtu.be/lS-_cCVCw6M", isPlyo: false, isWarmup: true },
    { name: "X-band Walks", category: "Rotary Stability", link: "https://youtu.be/kuoyHaORKDo", isPlyo: false, isWarmup: true },
    { name: "Heidens with STICK", category: "Rotary Stability", link: "https://youtu.be/qbPDJB1UFLs", isPlyo: true, isWarmup: true },
    { name: "Incline Bench Y's", category: "Pull", link: "https://youtu.be/asykPX9ze-k", isPlyo: false, isWarmup: false },
    { name: "Incline Bench 1-arm Y's", category: "Pull", link: "https://youtu.be/-d7lWfxxT6k", isPlyo: false, isWarmup: false },
    { name: "Kettlebell/Dumbbell Deadlift from blocks/step", category: "Hinge", link: "https://youtu.be/W0DQd-2mjJY", isPlyo: false, isWarmup: false },
    { name: "Kettlebell Goblet Forward Lunge", category: "Squat", link: "https://youtu.be/EVwZS9JxNRk", isPlyo: false, isWarmup: false },
    { name: "Kettlebell Swing START Setup", category: "Hinge", link: "https://youtu.be/OANVkSEqRsY", isPlyo: false, isWarmup: true },
    { name: "Lacrosse Ball Soft Tissue Warmup", category: "Mobility", link: "https://youtu.be/GLTc-R-FBwQ", isPlyo: false, isWarmup: true },
    { name: "Leg Supported Scapular Stretch with ER/IR", category: "Mobility", link: "https://youtu.be/bLs6-MLn__s", isPlyo: false, isWarmup: true },
    { name: "Lion Kings", category: "Mobility", link: "https://youtu.be/06ejz6byz68", isPlyo: false, isWarmup: true },
    { name: "Modified Side Planks", category: "Rotary Stability", link: "https://youtu.be/lbp4TAdIvow", isPlyo: false, isWarmup: false },
    { name: "Neutral Grip Weighted Chin Ups", category: "Pull", link: "https://youtu.be/K0IVbjcyjRw", isPlyo: false, isWarmup: false },
    { name: "Parallel Grip Pull-ups", category: "Pull", link: "https://youtu.be/CP8ZsIZy4pw", isPlyo: false, isWarmup: false },
    { name: "Russian Kettlebell Swings", category: "Hinge", link: "https://youtu.be/bSsH0p-4jsI", isPlyo: true, isWarmup: false },
    { name: "Side Lying Windmills", category: "Rotary Stability", link: "https://youtu.be/5QfrpWBbEtg", isPlyo: false, isWarmup: true },
    { name: "Side Lying Straight Leg Lifts", category: "Rotary Stability", link: "https://youtu.be/bhEPbLeU37M", isPlyo: false, isWarmup: false },
    { name: "Single Arm DB Shoulder Press, Ribs Down", category: "Press", link: "https://youtu.be/s2mQrtP_dv4", isPlyo: false, isWarmup: false },
    { name: "Single Leg Deadlift with Pause", category: "Hinge", link: "https://youtu.be/6fblP-AmLIQ", isPlyo: false, isWarmup: false },
    { name: "Single Leg Back on Bench Hip Lifts", category: "Hinge", link: "https://youtu.be/0T35lAJIeZs", isPlyo: false, isWarmup: false },
    { name: "Skips with Wings", category: "Rotary Stability", link: "https://youtu.be/13xwLIVl5oU", isPlyo: true, isWarmup: true },
    { name: "Speed Deadlifts", category: "Hinge", link: "https://youtu.be/nnirimUfyfE", isPlyo: true, isWarmup: false },
    { name: "Sphynx Breathing", category: "Breathing", link: "https://youtu.be/kwTmpqUMu6Q", isPlyo: false, isWarmup: true },
    { name: "Spiderman with Hip Lift, Reach", category: "Mobility", link: "https://youtu.be/hxN54DE11GM", isPlyo: false, isWarmup: true },
    { name: "Spiderman to Stand Rotate", category: "Mobility", link: "https://youtu.be/fG5U9hvJo_E", isPlyo: false, isWarmup: true },
    { name: "Split Stance Dowel Chest Opener", category: "Mobility", link: "https://youtu.be/SV_mnql8SpM", isPlyo: false, isWarmup: true },
    { name: "Split Stance Dumbbell Shoulder Press", category: "Press", link: "https://youtu.be/YPunfyPrNHk", isPlyo: false, isWarmup: false },
    { name: "Squat Stretch", category: "Mobility", link: "https://youtu.be/ygLvCaKSTs4", isPlyo: false, isWarmup: true },
    { name: "Squat Stretch Rotation", category: "Mobility", link: "https://youtu.be/4bqrEtA3MN4", isPlyo: false, isWarmup: true },
    { name: "Standing DB Shoulder Press", category: "Press", link: "https://youtu.be/tQGrIaSKvHo", isPlyo: false, isWarmup: false },
    { name: "Stanky Leg with Band Around Knees", category: "Rotary Stability", link: "https://youtu.be/MWvJWlRnwJU", isPlyo: false, isWarmup: true },
    { name: "Statue of Liberty to Hip Hinge", category: "Hinge", link: "https://youtu.be/Dn7UW_pFdac", isPlyo: false, isWarmup: true },
    { name: "Step Back Goblet Lunges", category: "Squat", link: "https://youtu.be/v0TJB2NtNnU", isPlyo: false, isWarmup: false },
    { name: "Stir The Pot", category: "Rotary Stability", link: "https://youtu.be/1WmxO2T8H88", isPlyo: false, isWarmup: false },
    { name: "Straight Leg Kickbacks", category: "Hinge", link: "https://youtu.be/atJqPvLjDG0", isPlyo: false, isWarmup: true },
    { name: "Suitcase Deadlift", category: "Hinge", link: "https://youtu.be/w_dwStbfXfs", isPlyo: false, isWarmup: false },
    { name: "Sumo Deadlift Off Blocks", category: "Hinge", link: "https://youtu.be/OrO3pPHyb00", isPlyo: false, isWarmup: false },
    { name: "Super Mario March", category: "Rotary Stability", link: "https://youtu.be/laye_zsTT2Q", isPlyo: false, isWarmup: true },
    { name: "Super Mario Skips", category: "Rotary Stability", link: "https://youtu.be/s9fYFgdI7ok", isPlyo: true, isWarmup: true },
    { name: "Supine Lacrosse Ball under Glute Med with Rotations", category: "Mobility", link: "https://youtu.be/0DZ1s3GzsBI", isPlyo: false, isWarmup: true },
    { name: "TRX Assisted Pistol Squat", category: "Squat", link: "https://youtu.be/O4E1sD7a9SM", isPlyo: false, isWarmup: false },
    { name: "TRX Assisted Vertical Jump", category: "Squat", link: "https://youtu.be/0BHlCh5naao", isPlyo: true, isWarmup: false },
    { name: "TRX Pull Up and Self-assisted Pullup", category: "Pull", link: "https://youtu.be/rXqzHR0jat4", isPlyo: false, isWarmup: false },
    { name: "TRX Pikes", category: "Push", link: "https://youtu.be/arQleXOxo2Y", isPlyo: false, isWarmup: false },
    { name: "TRX Single Leg Squats", category: "Squat", link: "https://youtu.be/umSoIdLyMC8", isPlyo: false, isWarmup: false },
    { name: "TRX Single Leg Squats to Hop", category: "Squat", link: "https://youtu.be/uN4ZrIfByBE", isPlyo: true, isWarmup: false },
    { name: "Up, Up, Down, Down Core Workout/Warmup", category: "Rotary Stability", link: "https://youtu.be/aDUaf8r-exs", isPlyo: false, isWarmup: true },
    { name: "Upside Down KB Carry Technique", category: "Press", link: "https://youtu.be/AcXfei1Ltzg", isPlyo: false, isWarmup: false },
    { name: "Wall Scapular Slides (Wall Angels)", category: "Pull", link: "https://youtu.be/yRl28lfrjGU", isPlyo: false, isWarmup: true },
    { name: "World's Worst Pizza Delivery Person", category: "Rotary Stability", link: "https://youtu.be/riKACXDdj14", isPlyo: false, isWarmup: true },
    { name: "Yoga Back Extensions with Hold", category: "Hinge", link: "https://youtu.be/oickljZoko0", isPlyo: false, isWarmup: false },
    { name: "Yoga Plex", category: "Mobility", link: "https://youtu.be/xu1ISiRJSJ4", isPlyo: false, isWarmup: true },
    { name: "Yoga Pushups", category: "Push", link: "https://youtu.be/F7Lzyom9hJQ", isPlyo: false, isWarmup: false }
  ];

const categories = ["All", "Mobility", "Press", "Pull", "Push", "Squat", "Hinge", "Rotary Stability", "Breathing"];

export default function WorkoutPlanner({ phase, workouts, onWorkoutsChange }: WorkoutPlannerProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isExperienced, setIsExperienced] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    warmup: false,
    a: false,
    b: false,
    c: false
  });
  
  const isExpanded = (sectionKey: string) => {
    return expandedSections[sectionKey as keyof typeof expandedSections];
  };

  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = selectedCategory === "All" || exercise.category === selectedCategory;
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) return;

    const sourceId = source.droppableId;
    const destId = destination.droppableId;

    if (destId.includes('Workout')) {
      const sectionKey = destId.includes('Soft Tissue') || destId.includes('Breathing') 
        ? 'warmup'
        : destId.includes('A') ? 'a'
        : destId.includes('B') ? 'b'
        : 'c';
      
      setExpandedSections(prev => ({
        ...prev,
        [sectionKey]: true
      }));
    }

    let newWorkouts = [...workouts];

    if (sourceId === "exercises") {
      const exercise = filteredExercises[source.index];
      const [workoutId, zoneName] = destId.split(":");
      
      newWorkouts = workouts.map(workout => {
        if (workout.name === workoutId) {
          return {
            ...workout,
            zones: workout.zones.map(zone => 
              zone.name === zoneName
                ? { ...zone, exercises: [...zone.exercises, exercise] }
                : zone
            )
          };
        }
        return workout;
      });
    } else if (sourceId !== destId) {
      const [sourceWorkoutId, sourceZoneName] = sourceId.split(":");
      const [destWorkoutId, destZoneName] = destId.split(":");
      
      const sourceWorkout = workouts.find(w => w.name === sourceWorkoutId);
      const sourceZone = sourceWorkout?.zones.find(z => z.name === sourceZoneName);
      const exercise = sourceZone?.exercises[source.index];
      
      if (exercise) {
        newWorkouts = workouts.map(workout => {
          if (workout.name === sourceWorkoutId) {
            return {
              ...workout,
              zones: workout.zones.map(zone => 
                zone.name === sourceZoneName
                  ? { ...zone, exercises: zone.exercises.filter((_, idx) => idx !== source.index) }
                  : zone
              )
            };
          }
          if (workout.name === destWorkoutId) {
            return {
              ...workout,
              zones: workout.zones.map(zone =>
                zone.name === destZoneName
                  ? { ...zone, exercises: [...zone.exercises, exercise] }
                  : zone
              )
            };
          }
          return workout;
        });
      }
    }

    onWorkoutsChange(newWorkouts);
  };

  const handleExerciseClick = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsVideoModalOpen(true);
  };

  const getTempoGuidelines = () => {
    if (isExperienced) {
      return phase.name === "Anatomical Adaptation" ? "3-1-3-1, 5-2-3-1" : "2-1-1-1";
    }
    return phase.name === "Anatomical Adaptation" ? "Self-paced, 3-1-3-1, 4-2-4-2" : "Self-paced, 3-1-2-1";
  };

  const getRestGuidelines = () => {
    if (isExperienced) {
      return phase.name === "Anatomical Adaptation" ? "1.5–3 min" : "3–5 min";
    }
    return phase.name === "Anatomical Adaptation" ? "2–3 min" : "3–4 min";
  };

  const handlePrint = (workout: Workout) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const content = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>${workout.name} - Strength Training Plan</title>
          <style>
            @page { margin: 0.5in; }
            body { 
              font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
              line-height: 1.4;
              color: #333;
              margin: 0;
              padding: 0;
            }
            .workout { max-width: 100%; }
            .header {
              border-bottom: 2px solid #000;
              margin-bottom: 1rem;
            }
            .title {
              font-size: 24px;
              font-weight: bold;
              margin: 0 0 0.5rem 0;
            }
            .header-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 0.5rem;
              margin-bottom: 0.5rem;
              font-size: 11px;
            }
            .header-item {
              margin-bottom: 0.25rem;
            }
            .label {
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .value {
              border-bottom: 1px solid #ccc;
              padding: 2px 0;
            }
            .zone {
              margin-bottom: 0.75rem;
            }
            .zone-header {
              display: flex;
              align-items: baseline;
              border-bottom: 1px solid #666;
              margin-bottom: 0.25rem;
            }
            .zone-title {
              font-size: 14px;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin: 0;
            }
            .zone-desc {
              font-size: 10px;
              color: #666;
              margin-left: 8px;
              font-style: italic;
            }
            .exercise-list {
              margin: 0;
              padding: 0;
              list-style: none;
            }
            .exercise {
              font-size: 12px;
              margin: 0.125rem 0;
              display: flex;
              align-items: baseline;
            }
            .exercise-name {
              font-weight: 500;
            }
            .exercise-category {
              font-size: 10px;
              color: #666;
              margin-left: 6px;
            }
            .notes {
              margin-top: 1rem;
              padding-top: 0.5rem;
              border-top: 1px solid #000;
            }
            .notes-title {
              font-size: 12px;
              font-weight: bold;
              text-transform: uppercase;
              margin-bottom: 0.25rem;
            }
            .notes-content {
              font-size: 11px;
              min-height: 4rem;
              border-bottom: 1px solid #ccc;
            }
            .print-button { 
              position: fixed; 
              top: 1rem; 
              right: 1rem;
              background: #000;
              color: white;
              border: none;
              padding: 0.5rem 1rem;
              cursor: pointer;
              display: flex;
              align-items: center;
              gap: 0.5rem;
              font-family: inherit;
              font-size: 14px;
            }
            .print-icon { width: 1.25rem; height: 1.25rem; }
            @media print {
              .print-button { display: none; }
            }
          </style>
        </head>
        <body>
          <button onclick="window.print()" class="print-button">
            <svg class="print-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Workout
          </button>
          
          <div class="workout">
            <div class="header">
              <h1 class="title">${workout.name}</h1>
              <div class="header-grid">
                <div class="header-item">
                  <div class="label">Athlete</div>
                  <div class="value">_____________________</div>
                </div>
                <div class="header-item">
                  <div class="label">Coach</div>
                  <div class="value">_____________________</div>
                </div>
                <div class="header-item">
                  <div class="label">Date</div>
                  <div class="value">_____________________</div>
                </div>
                <div class="header-item">
                  <div class="label">Phase</div>
                  <div class="value">${phase.name}</div>
                </div>
                <div class="header-item">
                  <div class="label">Sets & Reps</div>
                  <div class="value">${phase.setsReps}</div>
                </div>
                <div class="header-item">
                  <div class="label">Tempo</div>
                  <div class="value">${getTempoGuidelines()}</div>
                </div>
              </div>
            </div>

            ${workout.zones.map(zone => `
              <div class="zone">
                <div class="zone-header">
                  <div class="zone-title">${zone.name}</div>
                  <div class="zone-desc">${zone.description}</div>
                </div>
                <ul class="exercise-list">
                  ${zone.exercises.map(exercise => `
                    <li class="exercise">
                      <span class="exercise-name">${exercise.name}</span>
                      <span class="exercise-category">(${exercise.category})</span>
                    </li>
                  `).join('')}
                  ${zone.exercises.length === 0 ? `
                    <li class="exercise">
                      <span class="exercise-name">_____________________</span>
                      <span class="exercise-category">(___________)</span>
                    </li>
                  ` : ''}
                </ul>
              </div>
            `).join('')}

            <div class="notes">
              <div class="notes-title">Notes & Progress</div>
              <div class="notes-content"></div>
            </div>
          </div>
        </body>
        </html>
      `;
      printWindow.document.write(content);
      printWindow.document.close();
    }
  };

  const handleDeleteExercise = (workoutId: string, zoneName: string, exerciseIndex: number) => {
    const newWorkouts = workouts.map(workout => {
      if (workout.name === workoutId) {
        return {
          ...workout,
          zones: workout.zones.map(zone => 
            zone.name === zoneName
              ? { ...zone, exercises: zone.exercises.filter((_, idx) => idx !== exerciseIndex) }
              : zone
          )
        };
      }
      return workout;
    });
    onWorkoutsChange(newWorkouts);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="space-y-6">
        {/* Guidelines Panel */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="bg-indigo-600 px-4 py-3">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-white">Phase Guidelines</h3>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-indigo-100">Recreational</span>
                <button
                  onClick={() => setIsExperienced(!isExperienced)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    isExperienced ? 'bg-indigo-400' : 'bg-indigo-800'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isExperienced ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className="text-indigo-100">Experienced</span>
              </div>
            </div>
          </div>
          
          <div className="px-4 py-3 space-y-2 text-sm">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="font-medium text-gray-900">Sets & Reps</div>
                <div className="text-gray-600">{phase.setsReps}</div>
              </div>
              <div>
                <div className="font-medium text-gray-900">Tempo</div>
                <div className="text-gray-600">{getTempoGuidelines()}</div>
              </div>
              <div>
                <div className="font-medium text-gray-900">Rest</div>
                <div className="text-gray-600">{getRestGuidelines()}</div>
              </div>
            </div>
            <div>
              <div className="font-medium text-gray-900">Focus</div>
              <div className="text-gray-600">{phase.focus.join(". ")}</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-[300px_1fr] gap-6">
          {/* Exercise List */}
          <div className="space-y-3 sticky top-6 self-start">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <input
                type="text"
                placeholder="Search exercises..."
                className="w-full p-2 text-sm border border-gray-200 rounded-md focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 text-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                className="w-full mt-3 p-2 text-sm border border-gray-200 rounded-md focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 text-gray-900"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4">
              <Droppable droppableId="exercises">
                {(provided: DroppableProvided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="space-y-2 max-h-[calc(100vh-320px)] overflow-y-auto"
                  >
                    {filteredExercises.map((exercise, index) => (
                      <Draggable
                        key={exercise.name}
                        draggableId={exercise.name}
                        index={index}
                      >
                        {(provided: DraggableProvided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            onClick={() => handleExerciseClick(exercise)}
                            className="p-2 rounded border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all cursor-pointer bg-white"
                            style={provided.draggableProps.style || {}}
                          >
                            <div className="font-medium text-sm text-gray-900">{exercise.name}</div>
                            <div className="text-xs text-indigo-600">{exercise.category}</div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>

          {/* Workouts */}
          <div className="grid grid-cols-2 gap-6">
            {workouts.map((workout) => (
              <div key={workout.name} className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-gray-900">{workout.name}</h2>
                  <button
                    onClick={() => handlePrint(workout)}
                    className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                    title="Share/Print Workout"
                  >
                    <ShareIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  {/* Warmup Section */}
                  <div className="border-b border-gray-100">
                    <div 
                      className="flex items-center justify-between p-3 bg-indigo-50 cursor-pointer"
                      onClick={() => setExpandedSections(prev => ({ ...prev, warmup: !prev.warmup }))}
                    >
                      <h4 className="font-medium text-indigo-900">Warmup</h4>
                      <button className="text-indigo-600">
                        {isExpanded('warmup') ? (
                          <ChevronUpIcon className="h-5 w-5" />
                        ) : (
                          <ChevronDownIcon className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    {isExpanded('warmup') && (
                      <div className="p-3">
                        {workout.zones.slice(0, 2).map((zone) => (
                          <div key={`${workout.name}:${zone.name}`} className="mb-3 last:mb-0">
                            <div className="mb-2">
                              <h3 className="text-sm font-medium text-gray-900">{zone.name}</h3>
                              <p className="text-xs text-gray-500">{zone.description}</p>
                            </div>
                            <Droppable droppableId={`${workout.name}:${zone.name}`}>
                              {(provided: DroppableProvided) => (
                                <div
                                  {...provided.droppableProps}
                                  ref={provided.innerRef}
                                  className="min-h-[40px] p-2 bg-gray-50 rounded border border-gray-100"
                                >
                                  <div className="space-y-1">
                                    {zone.exercises.map((exercise, index) => (
                                      <Draggable
                                        key={`${workout.name}:${zone.name}:${index}`}
                                        draggableId={`${workout.name}:${zone.name}:${index}`}
                                        index={index}
                                      >
                                        {(provided: DraggableProvided) => (
                                          <div 
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            className="group p-2 bg-white rounded border border-gray-100 hover:border-indigo-200 relative"
                                          >
                                            <div 
                                              className="cursor-pointer"
                                              onClick={() => handleExerciseClick(exercise)}
                                            >
                                              <div className="text-sm font-medium text-gray-900">{exercise.name}</div>
                                              <div className="text-xs text-indigo-600">{exercise.category}</div>
                                            </div>
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleDeleteExercise(workout.name, zone.name, index);
                                              }}
                                              className="absolute top-1 right-1 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                              title="Remove exercise"
                                            >
                                              <XMarkIcon className="h-4 w-4" />
                                            </button>
                                          </div>
                                        )}
                                      </Draggable>
                                    ))}
                                  </div>
                                  {provided.placeholder}
                                </div>
                              )}
                            </Droppable>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Main Sections */}
                  {[
                    { 
                      title: "A. Fundamental & Corrective", 
                      zones: workout.zones.slice(2, 4),
                      key: "a"
                    },
                    { 
                      title: "B. Push/Pull", 
                      zones: workout.zones.slice(4, 6),
                      key: "b"
                    },
                    { 
                      title: "C. Core & Carry", 
                      zones: workout.zones.slice(6, 8),
                      key: "c"
                    }
                  ].map((section, idx) => (
                    <div 
                      key={section.title}
                      className={classNames(
                        'border-b border-gray-100',
                        idx === 2 ? 'border-b-0' : ''
                      )}
                    >
                      <div 
                        className="flex items-center justify-between p-3 bg-indigo-50 cursor-pointer"
                        onClick={() => setExpandedSections(prev => ({ ...prev, [section.key]: !prev[section.key as keyof typeof prev] }))}
                      >
                        <h4 className="font-medium text-indigo-900">{section.title}</h4>
                        <button className="text-indigo-600">
                          {isExpanded(section.key) ? (
                            <ChevronUpIcon className="h-5 w-5" />
                          ) : (
                            <ChevronDownIcon className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {isExpanded(section.key) && (
                        <div className="p-3">
                          {section.zones.map((zone) => (
                            <div key={`${workout.name}:${zone.name}`} className="mb-3 last:mb-0">
                              <div className="mb-2">
                                <h3 className="text-sm font-medium text-gray-900">{zone.name}</h3>
                                <p className="text-xs text-gray-500">{zone.description}</p>
                              </div>
                              <Droppable droppableId={`${workout.name}:${zone.name}`}>
                                {(provided: DroppableProvided) => (
                                  <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="min-h-[40px] p-2 bg-gray-50 rounded border border-gray-100"
                                  >
                                    <div className="space-y-1">
                                      {zone.exercises.map((exercise, index) => (
                                        <Draggable
                                          key={`${workout.name}:${zone.name}:${index}`}
                                          draggableId={`${workout.name}:${zone.name}:${index}`}
                                          index={index}
                                        >
                                          {(provided: DraggableProvided) => (
                                            <div 
                                              ref={provided.innerRef}
                                              {...provided.draggableProps}
                                              {...provided.dragHandleProps}
                                              className="group p-2 bg-white rounded border border-gray-100 hover:border-indigo-200 relative"
                                            >
                                              <div 
                                                className="cursor-pointer"
                                                onClick={() => handleExerciseClick(exercise)}
                                              >
                                                <div className="text-sm font-medium text-gray-900">{exercise.name}</div>
                                                <div className="text-xs text-indigo-600">{exercise.category}</div>
                                              </div>
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleDeleteExercise(workout.name, zone.name, index);
                                                }}
                                                className="absolute top-1 right-1 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                title="Remove exercise"
                                              >
                                                <XMarkIcon className="h-4 w-4" />
                                              </button>
                                            </div>
                                          )}
                                        </Draggable>
                                      ))}
                                    </div>
                                    {provided.placeholder}
                                  </div>
                                )}
                              </Droppable>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedExercise && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          videoUrl={selectedExercise.link}
          exerciseName={selectedExercise.name}
          category={selectedExercise.category}
        />
      )}
    </DragDropContext>
  );
} 