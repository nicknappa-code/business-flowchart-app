import { memo } from 'react'
import { Handle, Position } from 'reactflow'

function BusinessNode({ data }) {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 min-w-[280px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-gray-400"
      />
      
      {/* Icon and Title */}
      <div className="flex items-start gap-3 mb-3">
        <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
          <svg
            className="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-lg leading-tight">
            {data.title || 'Business'}
          </h3>
          <p className="text-sm text-gray-600 mt-0.5">Micro Business</p>
        </div>
      </div>

      {/* Description */}
      {data.description && (
        <p className="text-gray-700 text-sm mb-4">{data.description}</p>
      )}

      {/* Revenue Streams */}
      {data.revenueStreams && data.revenueStreams.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Revenue Streams:
          </p>
          <ul className="space-y-1">
            {data.revenueStreams.map((stream, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-sm text-gray-700 bg-green-50 px-2 py-1.5 rounded"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <span>{stream}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-gray-400"
      />
    </div>
  )
}

export default memo(BusinessNode)

