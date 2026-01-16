import { Handle, Position } from 'reactflow';

const DecisionNode = ({ data }) => {
  return (
    <div style={styles.nodeContainer}>
      <Handle
        type="target"
        position={Position.Top}
        styles={styles.handle}
      />

      <div style={styles.content}>
        <div style={styles.header}>
          <div style={styles.indicator}></div>
          <h3 style={styles.title}>{data.label}</h3>
        </div>

        <p style={styles.description}>{data.description}</p>

        <div style={styles.actions}>
          <button style={styles.yesButton}>Yes</button>
          <button style={styles.noButton}>No</button>
        </div>
      </div>

      <Handle 
        type="source"
        position={Position.Bottom}
        id="yes"
        style={{ ...styles.handle, left: '30%' }}
      />
      <Handle 
        type="source"
        position={Position.Bottom}
        id="no"
        style={{ ...styles.handle, left: '70%' }}
      />
    </div>
  );
};

const styles = {
  nodeContainer: {
    background: 'white',
    borderRadius: '8px',
    border: '2px solid #3b82f6',
    padding: '15px',
    minWidth: '200px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    position: 'relative'
  },
  handle: {
    width: '12px',
    height: '12px',
    background: '#3b82f6',
    border: '2px solid white',
    borderRadius: '50%'
  },
  content: {
    textAlign: 'center'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '10px',
    justifyContent: 'center'
  },
  indicator: {
    width: '10px',
    height: '10px',
    background: '#10b981',
    borderRadius: '50%'
  },
  title: {
    color: '#1f2937',
    fontSize: '16px',
    fontWeight: '600',
    margin: 0
  },
  description: {
    color: '#6b7280',
    fontSize: '14px',
    margin: '10px 0',
    lineHeight: '1.4'
  },
  actions: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '15px'
  },
  yesButton: {
    background: '#10b981',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '500'
  },
  noButton: {
    background: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '500'
  }
};

export default DecisionNode;