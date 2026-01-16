import { getBezierPath } from 'reactflow';

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data
}) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: data?.color || '#3b82f6',
          strokeWidth: 2,
          fill: 'none',
          strokeDasharray: data?.dashed ? '5,5' : 'none',
        }}
        className="animated"
        d={edgePath}
      />
      
      <text
        x={labelX}
        y={labelY}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          fill: '#1f2937',
          fontSize: '12px',
          fontWeight: '600',
          background: 'white',
          padding: '2px 6px',
        }}
        className="edge-label"
      >
        <tspan x={labelX} y={labelY}>
          {data?.label || ''}
        </tspan>
      </text>
    </>
  );
};

export default CustomEdge;