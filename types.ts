export enum LanguageLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
}

export interface Card {
  id: string;
  deckId: string;
  englishWord: string;
  persianMeaning: string;
  boxNumber: number;
  nextReviewDate: string; // ISO string format
  level: LanguageLevel;
  exampleSentence?: string;
}

export interface Deck {
  id: string;
  name: string;
}

export interface LeitnerBox {
  id: number;
  intervalDays: number;
  title: string;
}

export enum View {
  DECK_LIST,
  DECK_DASHBOARD,
  ADD_CARD,
  REVIEW,
  CREATE_DECK,
  SELECT_LEVEL,
}
