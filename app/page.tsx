'use client';

import { useState } from 'react';
import { phases } from './types/workout';
import { Tab } from '@headlessui/react';
import WorkoutPlanner from './components/WorkoutPlanner';
import { WorkoutState } from './types/workout';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const defaultZones = [
  { name: "Soft Tissue", description: "Mobility and tissue preparation", exercises: [] },
  { name: "Breathing", description: "Breathing and posture drills", exercises: [] },
  { name: "A1 - Fundamental", description: "Main movement pattern (e.g., Squat, Hinge)", exercises: [] },
  { name: "A2 - Corrective", description: "Stability and corrective exercises", exercises: [] },
  { name: "B1 - Push/Pull", description: "Primary push or pull movement", exercises: [] },
  { name: "B2 - Variation", description: "Secondary push/pull variation", exercises: [] },
  { name: "C1 - Core", description: "Core stability work", exercises: [] },
  { name: "C2 - Carry", description: "Loaded carries and challenges", exercises: [] },
];

export default function Home() {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const [workoutsByPhase, setWorkoutsByPhase] = useState<Record<number, WorkoutState>>({
    0: {
      workouts: [
        { name: "Workout A", zones: JSON.parse(JSON.stringify(defaultZones)) },
        { name: "Workout B", zones: JSON.parse(JSON.stringify(defaultZones)) },
      ]
    }
  });

  const handleWorkoutsChange = (phaseIndex: number, newWorkouts: WorkoutState['workouts']) => {
    setWorkoutsByPhase(prev => ({
      ...prev,
      [phaseIndex]: { workouts: newWorkouts }
    }));
  };

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Strength Training Planner</h1>
        </div>
        
        <div className="w-full">
          <Tab.Group selectedIndex={selectedPhase} onChange={setSelectedPhase}>
            <Tab.List className="flex bg-white rounded-lg shadow-sm mb-6 p-1">
              {phases.map((phase) => (
                <Tab
                  key={phase.name}
                  className={({ selected }) =>
                    classNames(
                      'w-full py-3 px-4 text-sm transition-colors rounded-md',
                      'focus:outline-none',
                      selected
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    )
                  }
                >
                  <div className="text-base font-bold">{phase.name}</div>
                  <div className="text-sm opacity-75">{phase.duration}</div>
                </Tab>
              ))}
            </Tab.List>
            <Tab.Panels>
              {phases.map((phase, idx) => (
                <Tab.Panel
                  key={idx}
                  className="focus:outline-none"
                >
                  <WorkoutPlanner 
                    phase={phase} 
                    workouts={workoutsByPhase[idx]?.workouts || [
                      { name: "Workout A", zones: JSON.parse(JSON.stringify(defaultZones)) },
                      { name: "Workout B", zones: JSON.parse(JSON.stringify(defaultZones)) },
                    ]}
                    onWorkoutsChange={(newWorkouts) => handleWorkoutsChange(idx, newWorkouts)}
                  />
                </Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </main>
  );
}
