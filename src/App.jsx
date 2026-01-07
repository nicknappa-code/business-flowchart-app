import { useState, useCallback } from 'react'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowProvider,
} from 'reactflow'
import 'reactflow/dist/style.css'
import BusinessNode from './components/BusinessNode'
import CanvasControls from './components/CanvasControls'
import FeedbackBar from './components/FeedbackBar'

const nodeTypes = {
  business: BusinessNode,
}

const initialNodes = [
  {
    id: '1',
    type: 'business',
    position: { x: 400, y: 200 },
    data: {
      title: 'Example Business',
      description: 'A sample micro business.',
      revenueStreams: ['Product Sales', 'Subscriptions'],
    },
  },
]

const initialEdges = []

function Flow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [showFeedback, setShowFeedback] = useState(false)

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const addBusiness = () => {
    const newId = `${nodes.length + 1}`
    const newNode = {
      id: newId,
      type: 'business',
      position: {
        x: Math.random() * 500 + 200,
        y: Math.random() * 400 + 200,
      },
      data: {
        title: `Business ${newId}`,
        description: 'A new micro business.',
        revenueStreams: [],
      },
    }
    setNodes((nds) => [...nds, newNode])
    setShowFeedback(true)
  }

  return (
    <div className="w-screen h-screen flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-start p-6 bg-white border-b">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Business Opportunity Flowchart
          </h1>
          <p className="text-gray-600 mt-1">
            Visualize your micro businesses and revenue streams.
          </p>
        </div>
        <button
          onClick={addBusiness}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Business
        </button>
      </div>

      {/* Flow Canvas */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-white"
        >
          <Background patternId="dots" gap={16} size={1} />
          <MiniMap
            nodeColor={(node) => {
              return node.type === 'business' ? '#3b82f6' : '#94a3b8'
            }}
            maskColor="rgba(255, 255, 255, 0.1)"
            className="bg-gray-100 border border-gray-300 rounded"
          />
          <Controls
            className="bg-gray-800 border-gray-700"
            showInteractive={false}
          />
        </ReactFlow>

        {/* Canvas Controls */}
        <CanvasControls />

        {/* Feedback Bar */}
        {showFeedback && (
          <FeedbackBar onClose={() => setShowFeedback(false)} />
        )}

        {/* Help Button */}
        <button
          className="absolute bottom-4 right-4 bg-gray-800 text-white w-8 h-8 rounded flex items-center justify-center hover:bg-gray-700 transition-colors"
          title="Help"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  )
}

export default App

