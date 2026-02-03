
export interface Character {
  name: string;
  title: string;
  description: string;
  tag: 'Loyalty' | 'Wisdom' | 'Ambition' | 'Heroism' | 'Power';
  image: string;
  bioLink: string;
  bio?: string; // Detailed life story
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
