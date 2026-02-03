
export interface Greeting {
  text: string;
  subtext: string;
  language: string;
  themeColor: string;
  accentColor: string;
}

export enum GreetingTone {
  POETIC = 'poetic',
  MINIMALIST = 'minimalist',
  VIBRANT = 'vibrant',
  ANCIENT = 'ancient'
}
