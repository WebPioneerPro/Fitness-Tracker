export interface Exercise {
  id: string;
  name: string;
  target: string;
  bodyPart: string;
  equipment: string;
  gifUrl: string;
  instructions: string[];
  secondaryMuscles: string[];
  categoryType?: 'main' | 'warmup' | 'cooldown';
}

export interface ApiQueryParams {
  bodyPart?: string;
  target?: string;
  equipment?: string;
  limit?: number;
  offset?: number;
  search?: string;
}
