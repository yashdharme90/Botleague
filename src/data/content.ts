import type {
  BracketMatch,
  UpcomingEvent,
  PastResult,
  LeaderboardRow,
  Discipline,
  Sponsor,
} from "../types";

export const liveBracket: BracketMatch[] = [
  { id: "m1", teamA: "Team Vahana", teamB: "Iron Titans" },
  { id: "m2", teamA: "Circuit Breakers", teamB: "Ashwa Robotics" },
  { id: "m3", teamA: "Drona Labs", teamB: "Team Garuda" },
  { id: "m4", teamA: "Maruti Bots", teamB: "Team Cyclone" },
];

export const upcomingEvents: UpcomingEvent[] = [
  { id: "e1", city: "Mumbai", date: "11/11/25", location: "BKC", category: "Robo Race" },
  { id: "e2", city: "Delhi", date: "24/11/25", location: "Pragati Maidan", category: "Robo War" },
];

export const pastResults: PastResult[] = [
  { id: "p1", name: "Bengaluru Regionals", subtitle: "Season 3 · Finals" },
  { id: "p2", name: "Chennai Sprints", subtitle: "Season 3 · Qualifiers" },
  { id: "p3", name: "Pune Open", subtitle: "Season 2 · Finals" },
];

export const leaderboard: LeaderboardRow[] = [
  { rank: 1, name: "Arjun Mehta", score: 508754, badge: "gold" },
  { rank: 2, name: "Kavya Rao", score: 22000, badge: "blue" },
  { rank: 3, name: "Dev Sharma", score: 20030, badge: "blue" },
  { rank: 4, name: "Naveen Iyer", score: 19500, badge: "pink" },
  { rank: 5, name: "Priya Nair", score: 15060, badge: "pink" },
  { rank: 6, name: "Rohan Kulkarni", score: 13865, badge: "pink" },
  { rank: 7, name: "Simran Kaur", score: 10954, badge: "pink" },
  { rank: 8, name: "Aditya Verma", score: 9057, badge: "pink" },
];

export const disciplines: Discipline[] = [
  { name: "Robo Race", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80" },
  { name: "Line Follower", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80" },
  { name: "RC Racing", image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&q=80" },
  { name: "FPV Drone Racing & Aeromodelling", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80" },
  { name: "Robo Hockey", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80" },
  { name: "Robo War", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
];

export const sponsors: Sponsor[] = [
  { name: "NIT Delhi", initials: "ND" },
  { name: "Indian BIT", initials: "IB" },
  { name: "NIT Silchar", initials: "NS" },
  { name: "Delhivery Robotics", initials: "DR" },
  { name: "IIT Bombay", initials: "IB" },
  { name: "General Robotics", initials: "GR" },
];
