import React from 'react'

export default function ProfilePage(){
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <div className="bg-white rounded shadow p-4 space-y-3">
        <div><strong>App:</strong> Fitter4Lifepal</div>
        <div><strong>Age:</strong> 30</div>
        <div><strong>Gender:</strong> male</div>
        <div><strong>Goal:</strong> gain muscle</div>
      </div>
    </div>
  )
}
