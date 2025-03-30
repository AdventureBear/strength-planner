import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult, DroppableProvided, DraggableProvided } from '@hello-pangea/dnd';
import { Exercise, Phase, WorkoutPlan } from '../types/workout';

interface WorkoutPlannerProps {
  phase: Phase;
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

export default function WorkoutPlanner({ phase }: WorkoutPlannerProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [workoutA, setWorkoutA] = useState<WorkoutPlan>({ name: "Workout A", exercises: [] });
  const [workoutB, setWorkoutB] = useState<WorkoutPlan>({ name: "Workout B", exercises: [] });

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

    if (sourceId === "exercises" && (destId === "workoutA" || destId === "workoutB")) {
      const exercise = filteredExercises[source.index];
      if (destId === "workoutA") {
        setWorkoutA(prev => ({
          ...prev,
          exercises: [...prev.exercises, exercise]
        }));
      } else {
        setWorkoutB(prev => ({
          ...prev,
          exercises: [...prev.exercises, exercise]
        }));
      }
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="space-y-6">
        <div className="bg-indigo-900 p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-medium text-white mb-2">Phase Guidelines</h3>
          <p className="text-indigo-200">Target {phase.setsReps} for most exercises in this phase.</p>
        </div>

        <div className="grid grid-cols-[300px_1fr] gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border border-indigo-100">
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search exercises..."
                className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <select
                className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <Droppable droppableId="exercises">
              {(provided: DroppableProvided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-2 max-h-[600px] overflow-y-auto pr-2"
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
                          className="bg-white p-4 rounded-lg shadow-sm border-2 border-indigo-50 hover:border-indigo-300 transition-all cursor-grab active:cursor-grabbing"
                        >
                          <div className="font-medium text-indigo-900">{exercise.name}</div>
                          <div className="text-sm text-indigo-600">{exercise.category}</div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-white">Workout A</h3>
              <Droppable droppableId="workoutA">
                {(provided: DroppableProvided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="min-h-[400px] space-y-3 bg-white/10 p-4 rounded-lg"
                  >
                    {workoutA.exercises.map((exercise, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg shadow-md">
                        <div className="font-medium text-indigo-900">{exercise.name}</div>
                        <div className="text-sm text-indigo-600">{exercise.category}</div>
                      </div>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-white">Workout B</h3>
              <Droppable droppableId="workoutB">
                {(provided: DroppableProvided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="min-h-[400px] space-y-3 bg-white/10 p-4 rounded-lg"
                  >
                    {workoutB.exercises.map((exercise, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg shadow-md">
                        <div className="font-medium text-indigo-900">{exercise.name}</div>
                        <div className="text-sm text-indigo-600">{exercise.category}</div>
                      </div>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
} 