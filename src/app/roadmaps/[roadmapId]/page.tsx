'use client';

import { Metadata } from 'next';
import React, { useEffect, useState } from 'react';
import ReactFlow, { MiniMap, Controls, Background, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { getRoadmapById } from '../../../../lib/api';

interface RoadmapDetail {
  id: string;
  title: string;
  description: string;
  steps: string[];
  nodes: Node[];
  edges: Edge[];
}

async function getRoadmapData(roadmapId: string): Promise<RoadmapDetail> {
  const roadmap = await getRoadmapById(roadmapId);

  if (!roadmap) {
    return {
      id: roadmapId,
      title: 'Roadmap Not Found',
      description: 'The requested roadmap could not be found.',
      steps: [],
      nodes: [],
      edges: [],
    };
  }

  const nodes: Node[] = roadmap.steps.map((step: string, index: number) => ({
    id: `node-${index}`,
    position: { x: 250, y: 50 + index * 100 },
    data: { label: step },
    type: 'default',
  }));

  const edges: Edge[] = roadmap.steps.slice(0, -1).map((_: any, index: number) => ({
    id: `edge-${index}-${index + 1}`,
    source: `node-${index}`,
    target: `node-${index + 1}`,
    type: 'default',
    animated: true,
  }));

  return { ...roadmap, nodes, edges };
}

export default function RoadmapDetailPage({ params }: { params: { roadmapId: string } }) {
  const [roadmap, setRoadmap] = useState<RoadmapDetail | null>(null);

  useEffect(() => {
    const fetchRoadmap = async () => {
      const data = await getRoadmapData(params.roadmapId);
      setRoadmap(data);
      if (typeof window !== 'undefined') {
        const viewedRoadmaps = JSON.parse(localStorage.getItem('viewedRoadmaps') || '[]');
        if (!viewedRoadmaps.includes(params.roadmapId)) {
          localStorage.setItem('viewedRoadmaps', JSON.stringify([...viewedRoadmaps, params.roadmapId]));
        }
      }
    };
    fetchRoadmap();
  }, [params.roadmapId]);

  if (!roadmap) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{roadmap.title}</h1>
      <p className="text-lg mb-6">{roadmap.description}</p>

      <h2 className="text-2xl font-semibold mb-3">Key Steps:</h2>
      <ul className="list-disc pl-5 space-y-2">
        {roadmap.steps.map((step, index) => (
          <li key={index} className="text-gray-700">{step}</li>
        ))}
      </ul>

      <div className="my-5 p-4 border rounded" style={{ height: '500px' }}>
        <h3 className="mb-3 text-center">Interactive Roadmap Flow</h3>
        <ReactFlow
          nodes={roadmap.nodes}
          edges={roadmap.edges}
          fitView
          attributionPosition="bottom-left"
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}
