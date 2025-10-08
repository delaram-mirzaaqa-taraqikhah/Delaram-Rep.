import { Card, LanguageLevel } from './types';

// Set date to yesterday to ensure all initial cards are ready for review immediately for a new user.
const yesterday = new Date();
yesterday.setDate(new Date().getDate() - 1);
const yesterdayISO = yesterday.toISOString();

export const DEFAULT_DECK_ID = 'default-english-deck';

export const INITIAL_CARDS: Card[] = [
  // Beginner
  { id: 'initial-1', deckId: DEFAULT_DECK_ID, englishWord: 'Hello', persianMeaning: 'سلام', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'She said hello to me.' },
  { id: 'initial-2', deckId: DEFAULT_DECK_ID, englishWord: 'Book', persianMeaning: 'کتاب', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'I am reading a good book.' },
  { id: 'initial-3', deckId: DEFAULT_DECK_ID, englishWord: 'Water', persianMeaning: 'آب', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'Please drink more water.' },
  { id: 'initial-4', deckId: DEFAULT_DECK_ID, englishWord: 'Friend', persianMeaning: 'دوست', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'He is my best friend.' },
  { id: 'initial-5', deckId: DEFAULT_DECK_ID, englishWord: 'Thank you', persianMeaning: 'متشکرم', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'Thank you for your help.' },
  { id: 'initial-6', deckId: DEFAULT_DECK_ID, englishWord: 'Apple', persianMeaning: 'سیب', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'An apple a day keeps the doctor away.' },
  { id: 'initial-7', deckId: DEFAULT_DECK_ID, englishWord: 'House', persianMeaning: 'خانه', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'They live in a big house.' },
  { id: 'initial-8', deckId: DEFAULT_DECK_ID, englishWord: 'Car', persianMeaning: 'ماشین', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'My car is red.' },
  { id: 'initial-9', deckId: DEFAULT_DECK_ID, englishWord: 'Sun', persianMeaning: 'خورشید', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'The sun is very bright today.' },
  { id: 'initial-10', deckId: DEFAULT_DECK_ID, englishWord: 'Goodbye', persianMeaning: 'خداحافظ', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.BEGINNER, exampleSentence: 'It is time to say goodbye.' },

  // Intermediate
  { id: 'initial-11', deckId: DEFAULT_DECK_ID, englishWord: 'Achieve', persianMeaning: 'دست یافتن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'You can achieve anything if you work hard.' },
  { id: 'initial-12', deckId: DEFAULT_DECK_ID, englishWord: 'Consequence', persianMeaning: 'نتیجه', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'Every action has a consequence.' },
  { id: 'initial-13', deckId: DEFAULT_DECK_ID, englishWord: 'Develop', persianMeaning: 'توسعه دادن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'We need to develop a new plan.' },
  { id: 'initial-14', deckId: DEFAULT_DECK_ID, englishWord: 'Environment', persianMeaning: 'محیط', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'We must protect the environment.' },
  { id: 'initial-15', deckId: DEFAULT_DECK_ID, englishWord: 'Frequently', persianMeaning: 'اغلب', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'I frequently visit my grandparents.' },
  { id: 'initial-16', deckId: DEFAULT_DECK_ID, englishWord: 'Consider', persianMeaning: 'در نظر گرفتن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'You should consider all the options.' },
  { id: 'initial-17', deckId: DEFAULT_DECK_ID, englishWord: 'Improve', persianMeaning: 'بهبود بخشیدن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'I want to improve my English skills.' },
  { id: 'initial-18', deckId: DEFAULT_DECK_ID, englishWord: 'Knowledge', persianMeaning: 'دانش', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'Knowledge is power.' },
  { id: 'initial-19', deckId: DEFAULT_DECK_ID, englishWord: 'Necessary', persianMeaning: 'ضروری', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'It is necessary to finish your homework.' },
  { id: 'initial-20', deckId: DEFAULT_DECK_ID, englishWord: 'Opportunity', persianMeaning: 'فرصت', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.INTERMEDIATE, exampleSentence: 'This is a great opportunity for you.' },

  // Advanced
  { id: 'initial-21', deckId: DEFAULT_DECK_ID, englishWord: 'Ubiquitous', persianMeaning: 'همه جا حاضر', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'Smartphones have become ubiquitous in our daily lives.' },
  { id: 'initial-22', deckId: DEFAULT_DECK_ID, englishWord: 'Ephemeral', persianMeaning: 'زودگذر', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'Fashion trends are often ephemeral.' },
  { id: 'initial-23', deckId: DEFAULT_DECK_ID, englishWord: 'Juxtaposition', persianMeaning: 'کنار هم قرار دادن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'The juxtaposition of old and new buildings was interesting.' },
  { id: 'initial-24', deckId: DEFAULT_DECK_ID, englishWord: 'Meticulous', persianMeaning: 'موشکافانه', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'She was meticulous in her research.' },
  { id: 'initial-25', deckId: DEFAULT_DECK_ID, englishWord: 'Ambiguous', persianMeaning: 'مبهم', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'The instructions were ambiguous and confusing.' },
  { id: 'initial-26', deckId: DEFAULT_DECK_ID, englishWord: 'Exacerbate', persianMeaning: 'تشدید کردن', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'His angry words only served to exacerbate the situation.' },
  { id: 'initial-27', deckId: DEFAULT_DECK_ID, englishWord: 'Profound', persianMeaning: 'عمیق', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'The book had a profound impact on my thinking.' },
  { id: 'initial-28', deckId: DEFAULT_DECK_ID, englishWord: 'Resilience', persianMeaning: 'تاب‌آوری', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'The community showed great resilience after the disaster.' },
  { id: 'initial-29', deckId: DEFAULT_DECK_ID, englishWord: 'Subsequently', persianMeaning: 'متعاقباً', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'He escaped from prison and was subsequently recaptured.' },
  { id: 'initial-30', deckId: DEFAULT_DECK_ID, englishWord: 'Clandestine', persianMeaning: 'مخفیانه', boxNumber: 1, nextReviewDate: yesterdayISO, level: LanguageLevel.ADVANCED, exampleSentence: 'They held a clandestine meeting in the dead of night.' },
];
