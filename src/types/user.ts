export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  bio?: string;
  interests: string[];
  vibeScore: number;
  createdAt: string;
  isPrivate: boolean;
}

export interface UserProfile extends User {
  connectionsCount: number;
  mutualInterests?: string[];
}
