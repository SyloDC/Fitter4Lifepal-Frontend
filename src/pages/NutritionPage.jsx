import React from 'react'

const today = [
  {type:'Breakfast', items:'Oats + Banana + Peanut Butter', calories:400},
  {type:'Lunch', items:'Chicken + Rice + Veggies', calories:600},
  {type:'Dinner', items:'Salmon + Quinoa + Broccoli', calories:700},
]

export default function NutritionPage(){
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Nutrition</h2>
      <div className="bg-white rounded shadow p-4">
        {today.map((m,idx)=>(
          <div key={idx} className="flex justify-between py-2 border-b">
            <div>
              <div className="font-medium">{m.type}</div>
              <div className="text-sm text-gray-600">{m.items}</div>
            </div>
            <div className="text-sm text-gray-700">{m.calories} kcal</div>
          </div>
        ))}
      </div>
    </div>
  )
}
