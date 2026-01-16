import { useCallback, useState } from "react";
import ReactFlow, {
  addEdge,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  ConnectionLineType,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './App.css';
import DecisionNode from "./components/DecisionNode";
import CustomEdge from "./components/customEdge";

const nodeTypes = {
  decision: DecisionNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

const initialNodes = [
  {
    id: 1,
    type: 'decision',
    position: { x: 250, y: 50 },
    data: {
      label: 'Start Decision',
      description: 'Should we proceed with the project?'
    }
  },
  {
    id: 2,
    type: 'decision',
    position: { x: 100, y: 200 },
    data: {
      label: 'Research Phase',
      description: 'Conduct market research'
    }
  },

  {
    id: '3',
    type: 'decision',
    position: { x: 400, y: 200 },
    data: { 
      label: 'Development',
      description: 'Start building the product'
    }
  }
];

const initialEdges = [
  {
    id: 'e1-2',
    source: 1,
    target: 2,
    sourceHandle: 'no',
    type: 'custom',
    data: { 
      label: 'No', 
      color: '#ef4444',
      dashed: true
    }
  },

  {
    id: 'e1-3',
    source: '1',
    target: '3',
    sourceHandle: 'yes', // Connecting from "Yes" handle
    type: 'custom',
    data: { 
      label: 'Yes', 
      color: '#10b981' 
    }
  }
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [newNodeLabel, setNewNodeLabel] = useState('New Decision');

  const onConnect = useCallback(
    (connection) => {
      const edge = {
        ...connection,
        type: 'custom',
        data: {
          label: connection.sourceHandle === 'yes' ? 'Yes' : 'No',
          color: connection.sourceHandle === 'yes' ? '#10b981' : '#ef4444'
        },
        animated: true,
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges]
  );

  const addNode = () => {
    const newNodeId = (nodes.length + 1).toString();
    const newNode = {
      id: newNodeId,
      type: 'decision',
      position: { 
        x: Math.random() * 400,
        y: Math.random() * 400
      },
      data: {
        label: newNodeLabel,
        description: 'New decision point'
      }
    };
    setNodes([...nodes, newNode]);
    setNewNodeLabel('New Decision');
  };

  const exportFlow = () => {
    const flowData = {
      nodes: nodes,
      edges: edges
    };
    console.log('Flow Data:', flowData);
    alert('Check console for flow data!');
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>Decision Tree Builder</h2>
        
        <div style={styles.controlGroup}>
          <h3>Add New Node</h3>
          <input
            type="text"
            value={newNodeLabel}
            onChange={(e) => setNewNodeLabel(e.target.value)}
            style={styles.input}
            placeholder="Node label"
          />
          <button onClick={addNode} style={styles.button}>
            Add Decision Node
          </button>
        </div>

        <div style={styles.controlGroup}>
          <h3>Actions</h3>
          <button onClick={exportFlow} style={styles.exportButton}>
            Export Tree
          </button>
          <button 
            onClick={() => setNodes(initialNodes)} 
            style={styles.resetButton}
          >
 
          </button>
        </div>

        <div style={styles.instructions}>
          <h4>How to Use:</h4>
          <ul style={styles.instructionList}>
            <li>Drag nodes to reposition</li>
            <li>Drag from handles (dots) to connect nodes</li>
            <li>Connect "Yes" handle to positive path</li>
            <li>Connect "No" handle to negative path</li>
            <li>Use controls to zoom/pan</li>
          </ul>
        </div>

        <div style={styles.stats}>
          <p>Nodes: {nodes.length}</p>
          <p>Connections: {edges.length}</p>
        </div>
      </div>

      <div style={styles.flowContainer}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          connectionLineType={ConnectionLineType.SmoothStep}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    width: '100vw',
    height: '100vh'
  },
  sidebar: {
    width: '300px',
    background: '#f8fafc',
    padding: '20px',
    borderRight: '1px solid #e2e8f0',
    overflowY: 'auto'
  },
  sidebarTitle: {
    color: '#1e293b',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #3b82f6'
  },
  controlGroup: {
    marginBottom: '25px',
    background: 'white',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0'
  },
  input: {
    width: '100%',
    padding: '8px',
    margin: '10px 0',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '14px'
  },
  button: {
    width: '100%',
    padding: '10px',
    background: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '14px'
  },
  exportButton: {
    width: '100%',
    padding: '10px',
    background: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '10px',
    fontWeight: '500'
  },
  resetButton: {
    width: '100%',
    padding: '10px',
    background: '#6b7280',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  instructions: {
    marginTop: '20px',
    color: '#4b5563'
  },
  instructionList: {
    paddingLeft: '20px',
    marginTop: '10px'
  },
  stats: {
    marginTop: '20px',
    padding: '15px',
    background: '#e0f2fe',
    borderRadius: '8px',
    fontSize: '14px'
  },
  flowContainer: {
    flex: 1,
    height: '100vh'
  }
};


export default App;