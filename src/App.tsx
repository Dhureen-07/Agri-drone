/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useMission } from './hooks/useMission';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { MissionControl } from './pages/MissionControl';
import { MapIntelligence } from './pages/MapIntelligence';
import { Analytics } from './pages/Analytics';
import { AlertCenter } from './pages/AlertCenter';
import { Assistant } from './pages/Assistant';
import { Settings } from './pages/Settings';
import { Toaster } from 'sonner';

export default function App() {
  const mission = useMission();

  return (
    <Router>
      <Toaster position="top-right" theme="dark" richColors closeButton />
      <div className="flex min-h-screen bg-[#02040a]">
        <Sidebar />
        
        <div className="flex-1 flex flex-col lg:pl-64">
          <Navbar 
            currentLocation={mission.currentLocation} 
            onLocationChange={mission.setCurrentLocation} 
          />
          
          <main className="flex-1 p-8 pt-28 overflow-y-auto">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard 
                    missionStatus={mission.missionStatus} 
                    weather={mission.weather} 
                    location={mission.currentLocation}
                  />
                } 
              />
              <Route 
                path="/mission" 
                element={
                  <MissionControl 
                    missionStatus={mission.missionStatus} 
                    isMissionActive={mission.isMissionActive}
                    isPaused={mission.isPaused}
                    onStart={mission.startMission}
                    onStop={mission.stopMission}
                    onPause={mission.pauseMission}
                    onResume={mission.resumeMission}
                  />
                } 
              />
              <Route 
                path="/map" 
                element={<MapIntelligence />} 
              />
              <Route 
                path="/analytics" 
                element={<Analytics />} 
              />
              <Route 
                path="/alerts" 
                element={<AlertCenter missionStatus={mission.missionStatus} />} 
              />
              <Route 
                path="/assistant" 
                element={<Assistant />} 
              />
              <Route 
                path="/settings" 
                element={<Settings />} 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>

        {/* Global Atmospheric Effects */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
            <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] liquid-glow-purple" />
            <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] liquid-glow-primary opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" 
                 style={{ backgroundImage: "radial-gradient(circle, #6bff8f 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>
      </div>
    </Router>
  );
}
