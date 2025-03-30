'use client';

import { useState } from 'react';
import { phases } from './types/workout';
import { Tab } from '@headlessui/react';
import WorkoutPlanner from './components/WorkoutPlanner';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Home() {
  const [selectedPhase, setSelectedPhase] = useState(0);

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Strength Training Planner</h1>
      
      <div className="w-full px-2 sm:px-0">
        <Tab.Group selectedIndex={selectedPhase} onChange={setSelectedPhase}>
          <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
            {phases.map((phase) => (
              <Tab
                key={phase.name}
                className={({ selected }) =>
                  classNames(
                    'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                    'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/[0.12] hover:text-white'
                  )
                }
              >
                <div className="text-lg font-medium">{phase.name}</div>
                <div className="text-sm opacity-75">{phase.duration}</div>
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-2">
            {phases.map((phase, idx) => (
              <Tab.Panel
                key={idx}
                className={classNames(
                  'rounded-xl bg-white p-3',
                  'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2'
                )}
              >
                <WorkoutPlanner phase={phase} />
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
    </main>
  );
}
