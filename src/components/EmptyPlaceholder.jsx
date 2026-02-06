import React from 'react'

const EmptyPlaceholder = ({ label }) => {
  return (
    <div className="flex-1 flex items-center justify-center h-full">
      <div className="text-center">
        <h2 className="text-lg font-medium text-white mb-2">{label}</h2>
        <p className="text-sm text-slate-500">This section is under construction.</p>
      </div>
    </div>
  )
}

export default EmptyPlaceholder
