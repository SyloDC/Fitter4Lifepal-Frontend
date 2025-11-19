import React from 'react'

const sample = [
  {name:'Full Body - Beginner', duration:30, exercises:4},
  {name:'Upper Body - Dumbbells', duration:25, exercises:5}
]

export default function WorkoutsPage(){
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Your Workouts</h2>
      <div className="grid gap-4">
        {sample.map((w,idx)=>(
          <div key={idx} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{w.name}</h3>
                <p className="text-sm text-gray-500">{w.duration} mins • {w.exercises} exercises</p>
              </div>
              <button className="px-3 py-1 rounded bg-blue-50 text-blue-600">Start</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
