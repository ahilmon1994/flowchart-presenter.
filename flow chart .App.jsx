import React, { useState } from 'react';

// Helper component for consistent arrow styling
const Arrow = () => (
  <div className="w-8 h-8 mx-auto my-2 flex items-center justify-center">
    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
    </svg>
  </div>
);

// Helper component for styling the nodes in the flowchart
const Node = ({ children, onClick, active = true, wide = false, extraWide = false, superWide = false }) => (
  <div
    onClick={active ? onClick : null}
    className={`
      ${superWide ? 'w-full max-w-2xl' : extraWide ? 'w-96' : wide ? 'w-64' : 'w-48'} p-4 rounded-lg shadow-lg text-center font-semibold text-lg
      transition-all duration-300 ease-in-out break-words
      ${active ? 'bg-blue-500 text-white cursor-pointer hover:bg-blue-600 hover:shadow-xl transform hover:-translate-y-1' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
    `}
  >
    {children}
  </div>
);

// Main Application Component
export default function App() {
  // State to manage the user's progress through the flowchart
  const [flowState, setFlowState] = useState({
    step: 'start',      // 'start', 'options', 'location', 'steelSource', 'transport', 'final'
    selection: null,    // 'building', 'equipment', 'piping'
    location: null,     // 'United States', 'EU', 'Asia Pacific'
    steelSource: null,  // 'Conventional', 'Green', 'Recycled'
    transport: null    // 'Maritime', 'Air', 'Road'
  });

  const handleTransportSelection = (transportChoice) => {
    // Set the final step and the transport choice, no calculation needed
    setFlowState({ ...flowState, step: 'final', transport: transportChoice });
  };

  // Function to reset the flow to the beginning
  const handleReset = () => {
    setFlowState({ step: 'start', selection: null, location: null, steelSource: null, transport: null });
  };

  // Renders the content based on the current step in the flowState
  const renderContent = () => {
    switch (flowState.step) {
      case 'options':
        return (
          <>
            <Node active={false}>Application</Node>
            <Arrow />
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
              <Node onClick={() => setFlowState({ ...flowState, step: 'location', selection: 'Building' })}>Building</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'location', selection: 'Equipment' })}>Equipment</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'location', selection: 'Piping' })}>Piping</Node>
            </div>
          </>
        );

      case 'location':
        return (
          <>
            <Node active={false}>{flowState.selection}</Node>
            <Arrow />
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
              <Node onClick={() => setFlowState({ ...flowState, step: 'steelSource', location: 'United States' })} wide={true}>United States</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'steelSource', location: 'EU' })}>EU</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'steelSource', location: 'Asia Pacific' })} wide={true}>Asia Pacific</Node>
            </div>
          </>
        );
        
      case 'steelSource':
        return (
          <>
            <Node active={false} wide={true}>{flowState.selection} - {flowState.location}</Node>
            <Arrow />
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
              <Node onClick={() => setFlowState({ ...flowState, step: 'transport', steelSource: 'Conventional Steel' })} wide={true}>Conventional Steel</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'transport', steelSource: 'Green Steel' })} wide={true}>Green Steel</Node>
              <Node onClick={() => setFlowState({ ...flowState, step: 'transport', steelSource: 'Recycled Steel' })} wide={true}>Recycled Steel</Node>
            </div>
          </>
        );

      case 'transport':
        return (
            <>
              <Node active={false} extraWide={true}>{flowState.selection} - {flowState.location} - {flowState.steelSource}</Node>
              <Arrow />
              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
                <Node onClick={() => handleTransportSelection('Maritime Transport')} wide={true}>Maritime Transport</Node>
                <Node onClick={() => handleTransportSelection('Air Freight')} wide={true}>Air Freight</Node>
                <Node onClick={() => handleTransportSelection('Road Transport')} wide={true}>Road Transport</Node>
              </div>
            </>
        );

      case 'final':
        return (
          <>
            <Node active={false} superWide={true}>{flowState.selection} - {flowState.location} - {flowState.steelSource} - {flowState.transport}</Node>
            <div className="mt-4 p-6 bg-white rounded-lg shadow-md w-full max-w-lg text-center">
              <p className="text-gray-700 text-lg mb-4">You have selected '{flowState.selection}' in '{flowState.location}' using '{flowState.steelSource}', delivered by '{flowState.transport}'.</p>
              <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md">
                <p className="font-bold text-xl text-center mb-2">Calculated Emission:</p>
                <p className="text-3xl font-mono text-center">
                  <span className="text-lg ml-2 align-baseline">tCO2/t steel</span>
                </p>
              </div>
            </div>
          </>
        );

      // Default case is the 'start' screen
      default:
        return (
          <Node onClick={() => setFlowState({ ...flowState, step: 'options' })}>
            Start Flow
          </Node>
        );
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl flex flex-col items-center">
        {renderContent()}
      </div>
      {/* Show reset button only after the flow has started */}
      {flowState.step !== 'start' && (
        <button
          onClick={handleReset}
          className="mt-12 bg-indigo-600 text-white font-bold py-2 px-6 rounded-full
                     hover:bg-indigo-700 transition-colors duration-300 shadow-md
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Reset Flow
        </button>
      )}
    </div>
  );
}
