
import { useState, useEffect, useRef } from 'react';
import { KARNATAKA_LOCATIONS, Location } from '../data/locations';
import { MissionPhase, MissionStatus, MISSION_PHASES, generateMockMetrics, Alert } from '../data/simulator';
import { toast } from 'sonner';

export interface WeatherData {
  temp: number;
  humidity: number;
  trend: 'up' | 'down' | 'stable';
}

export function useMission() {
  const [currentLocation, setCurrentLocation] = useState<Location>(KARNATAKA_LOCATIONS[0]);
  const [weather, setWeather] = useState<WeatherData>({ temp: 28, humidity: 65, trend: 'stable' });
  const [missionStatus, setMissionStatus] = useState<MissionStatus>({
    phase: 'Survey',
    progress: 0,
    cropHealth: 88,
    soilMoisture: 62,
    alerts: []
  });
  const [isMissionActive, setIsMissionActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const lastPhaseRef = useRef<MissionPhase>('Survey');

  // Weather Simulation (Real + Mock Fluctuation)
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${currentLocation.lat}&longitude=${currentLocation.lon}&current=temperature_2m,relative_humidity_2m`
        );
        const data = await response.json();
        setWeather(prev => ({
          temp: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          trend: data.current.temperature_2m > prev.temp ? 'up' : data.current.temperature_2m < prev.temp ? 'down' : 'stable'
        }));
      } catch (error) {
        console.error('Weather fetch failed', error);
      }
    };
    fetchWeather();
    const fetchInterval = setInterval(fetchWeather, 300000); 
    
    // Micro-fluctuation
    const flucInterval = setInterval(() => {
        setWeather(prev => ({
            ...prev,
            temp: prev.temp + (Math.random() * 0.1 - 0.05),
            humidity: prev.humidity + (Math.random() * 0.2 - 0.1)
        }));
    }, 4000);

    return () => {
        clearInterval(fetchInterval);
        clearInterval(flucInterval);
    };
  }, [currentLocation]);

  // Simulation Engine
  useEffect(() => {
    if (!isMissionActive || isPaused) return;

    const interval = setInterval(() => {
      setMissionStatus(prev => {
        let nextProgress = prev.progress + 1.5; // Slower, more realistic progress
        let nextPhase = prev.phase;
        let nextPhaseIndex = MISSION_PHASES.indexOf(prev.phase);

        if (nextProgress >= 100) {
          nextProgress = 0;
          if (nextPhaseIndex < MISSION_PHASES.length - 1) {
            nextPhase = MISSION_PHASES[nextPhaseIndex + 1];
          } else {
              setIsMissionActive(false);
              toast.success('Mission Swarm Cycle Completed', {
                  description: `Autonomous operation at ${currentLocation.name} successful.`,
                  icon: '✅'
              });
              return prev;
          }
        }

        // Toasts for phase changes
        if (nextPhase !== lastPhaseRef.current) {
            toast.info(`Mission Phase Transition: ${nextPhase}`, {
                description: `Drone swarm entering ${nextPhase.toLowerCase()} mode.`,
            });
            lastPhaseRef.current = nextPhase;
        }

        const metrics = generateMockMetrics(nextPhase);

        // Fluctuation
        const fluctuatedHealth = prev.cropHealth + (Math.random() * 0.4 - 0.2);
        const fluctuatedMoisture = prev.soilMoisture + (Math.random() * 0.4 - 0.2);

        // Random alert generation
        const newAlerts = [...prev.alerts];
        if (Math.random() > 0.98) {
          const alert: Alert = {
            id: Math.random().toString(36).substring(2, 11),
            type: Math.random() > 0.8 ? 'danger' : 'warning',
            message: `Anomaly detected in Sector ${String.fromCharCode(65 + Math.floor(Math.random() * 6))}-${Math.floor(Math.random() * 100)}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          };
          newAlerts.unshift(alert);
          
          if (alert.type === 'danger') {
              toast.error('Critical Alert', { description: alert.message });
          }
        }

        return {
          ...prev,
          phase: nextPhase,
          progress: nextProgress,
          cropHealth: fluctuatedHealth,
          soilMoisture: fluctuatedMoisture,
          alerts: newAlerts.slice(0, 15)
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isMissionActive, isPaused, currentLocation.name]);

  const startMission = () => {
    setMissionStatus({
      phase: 'Survey',
      progress: 0,
      cropHealth: 85 + Math.random() * 5,
      soilMoisture: 60 + Math.random() * 5,
      alerts: []
    });
    setIsMissionActive(true);
    setIsPaused(false);
    lastPhaseRef.current = 'Survey';
    toast('Mission Initialized', {
        description: `Deployment authorized for ${currentLocation.name}.`,
    });
  };

  const stopMission = () => {
    setIsMissionActive(false);
    setIsPaused(false);
    toast('Mission Terminated', {
        description: 'Drone swarm returning to base station.',
        icon: '⚠️'
    });
  };

  const pauseMission = () => {
      setIsPaused(true);
      toast('Routine Paused', {
          description: 'Autonomous sequence holding position.',
      });
  };
  
  const resumeMission = () => {
      setIsPaused(false);
      toast('Routine Resumed', {
          description: 'Re-establishing mission parameters...',
      });
  };

  return {
    currentLocation,
    setCurrentLocation,
    weather,
    missionStatus,
    isMissionActive,
    isPaused,
    startMission,
    stopMission,
    pauseMission,
    resumeMission
  };
}

