export interface BracketMatch {
  id: string;
  teamA: string;
  teamB: string;
}

export interface UpcomingEvent {
  id: string;
  city: string;
  date: string;
  location: string;
  category: string;
}

export interface PastResult {
  id: string;
  name: string;
  subtitle: string;
}

export interface LeaderboardRow {
  rank: number;
  name: string;
  score: number;
  badge: "gold" | "blue" | "pink";
}

export interface JourneyStep {
  step: number;
  title: string;
  icon: "build" | "compete" | "rank" | "join";
}

export interface CategoryCard {
  title: string;
  tagline: string;
  icon: "makers" | "innovators" | "engineers" | "minds";
  highlighted?: boolean;
}

export interface Discipline {
  name: string;
  image: string;
}

export interface Sponsor {
  name: string;
  initials: string;
}

export type EnrollmentTrack = "judge" | "volunteer" | "community";
