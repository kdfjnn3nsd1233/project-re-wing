export type BackgroundType = 'ocean' | 'wetland' | 'breeding' | 'wintering' | 'tropical' | 'default' | 'arctic' | 'forest' | 'grassland';
export type BirdShapeType = 'tern' | 'crane' | 'swallow' | 'stork' | 'swan' | 'spoonbill' | 'flamingo' | 'owl' | 'falcon' | 'godwit' | 'knot' | 'default';

export interface Bird {
  id: string;
  name: string;
  latinName: string;
  illustration: string;
  avatar25d: string; // AI generated 2.5D cartoon avatar
  silhouette: string;
  status: string;
  location: string;
  progress: number;
  description: string;
  migrationRoute: string;
  conservationStatus: string;
  funFacts: string[];
  collected: boolean;
  isAdopted?: boolean; // New adoption status
  backgroundType?: BackgroundType;
  shapeType?: BirdShapeType;
  flightStates: {
    type: BirdShapeType;
    label: string;
    description: string;
  }[];
  dailyData: {
    distance: number;
    altitude: number;
    speed: number;
    totalDistance: number;
  };
  routePoints?: [number, number][]; // [longitude, latitude]
}

export interface MigrationNode {
  id: string;
  name: string;
  type: 'breeding' | 'stopover' | 'wintering';
  description: string;
  threats: string;
  images: string[]; // 1-2 images
  birdRelationship: string; // Relationship with the adopted bird
  lat: number;
  lng: number;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlocked: boolean;
}
