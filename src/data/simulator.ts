
export type MissionPhase = 'Survey' | 'Processing' | 'Detection' | 'Spraying' | 'Completed';

export interface MissionStatus {
  phase: MissionPhase;
  progress: number;
  cropHealth: number;
  soilMoisture: number;
  alerts: Alert[];
}

export interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

export const MISSION_PHASES: MissionPhase[] = ['Survey', 'Processing', 'Detection', 'Spraying', 'Completed'];

export const generateMockMetrics = (phase: MissionPhase) => {
    // Variations based on phase
    const baseHealth = 85;
    const baseMoisture = 60;
    
    return {
        health: baseHealth + (Math.random() * 10 - 5),
        moisture: baseMoisture + (Math.random() * 10 - 5)
    };
};
