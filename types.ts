export enum UserRole {
  VICTIM = 'VICTIM', // Femmes, filles, vulnérables
  PARENT = 'PARENT', // Pour la géolocalisation
  POLICE = 'POLICE', // Forces de sécurité
  NGO = 'NGO', // Centres d'écoute
}

export interface Alert {
  id: string;
  type: 'VBG' | 'FUGUE' | 'MEDICAL';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: 'PENDING' | 'ASSIGNED' | 'RESOLVED';
  victimName?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  status: 'SAFE' | 'DANGER' | 'UNKNOWN';
  lastLocation: string;
  batteryLevel: number;
  isChild: boolean;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}