import React, { useState, useEffect, useMemo } from 'react';
import { Card, View, LanguageLevel, Deck } from './types';
import { BOXES } from './constants';
import { Header } from './components/Header';
import { BoxComponent } from './components/BoxComponent';
import { AddCardForm } from './components/AddCardForm';
import { ReviewSession } from './components/ReviewSession';
import { LevelSelector } from './components/LevelSelector';
import { CreateDeckForm } from './components/CreateDeckForm';
import { GlobalNav } from './components/GlobalNav';
import { useTranslations } from './hooks/useTranslations';
import { INITIAL_CARDS, DEFAULT_DECK_ID } from './initial-cards';

const App: React.FC = () => {
  const { t } = useTranslations();

  const [decks, setDecks] = useState<Deck[]>(() => {
    try {
      const savedDecks = localStorage.getItem('leitnerDecks');
      return savedDecks ? JSON.parse(savedDecks) : [];
    } catch {
      return [];
    }
  });

  const [cards, setCards] = useState<Card[]>(() => {
    try {
      const savedCards = localStorage.getItem('leitnerCards');
      return savedCards ? JSON.parse(savedCards) : [];
    } catch {
      return [];
    }
  });
  
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  
  const [currentView, setCurrentView] = useState<View>(() => {
    const savedDecks = localStorage.getItem('leitnerDecks');
    return savedDecks && JSON.parse(savedDecks).length > 0 ? View.DECK_LIST : View.SELECT_LEVEL;
  });

  useEffect(() => {
    try {
      localStorage.setItem('leitnerCards', JSON.stringify(cards));
    } catch (error) {
      console.error("Failed to save cards to localStorage", error);
    }
  }, [cards]);

  useEffect(() => {
    try {
      localStorage.setItem('leitnerDecks', JSON.stringify(decks));
    } catch (error) {
      console.error("Failed to save decks to localStorage", error);
    }
  }, [decks]);

  const handleSetLevel = (level: LanguageLevel) => {
    const defaultDeck = { id: DEFAULT_DECK_ID, name: t('defaultDeck.name') };
    setDecks([defaultDeck]);
    
    const levelHierarchy = [LanguageLevel.BEGINNER, LanguageLevel.INTERMEDIATE, LanguageLevel.ADVANCED];
    const userLevelIndex = levelHierarchy.indexOf(level);
    const cardsForLevel = INITIAL_CARDS.filter(card => 
      levelHierarchy.indexOf(card.level) <= userLevelIndex
    );
    setCards(cardsForLevel);
    setCurrentView(View.DECK_LIST);
  };
  
  const handleStartCustomDeck = () => {
      setCurrentView(View.CREATE_DECK);
  };

  const handleCreateDeck = (name: string) => {
    const newDeck: Deck = { id: new Date().toISOString(), name };
    setDecks(prevDecks => [...prevDecks, newDeck]);
    setActiveDeckId(newDeck.id);
    setCurrentView(View.DECK_DASHBOARD);
  };

  const activeDeck = useMemo(() => decks.find(d => d.id === activeDeckId), [decks, activeDeckId]);

  const cardsForActiveDeck = useMemo(() => {
    if (!activeDeckId) return [];
    return cards.filter(card => card.deckId === activeDeckId);
  }, [cards, activeDeckId]);

  const cardsToReview = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    return cardsForActiveDeck.filter(card => {
      const reviewDate = new Date(card.nextReviewDate);
      reviewDate.setHours(0, 0, 0, 0);
      return reviewDate <= today;
    });
  }, [cardsForActiveDeck]);

  const addCard = (englishWord: string, persianMeaning: string, level: LanguageLevel, exampleSentence: string) => {
    if (!activeDeckId) return;
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() - 1); 

    const newCard: Card = {
      id: new Date().toISOString(),
      deckId: activeDeckId,
      englishWord,
      persianMeaning,
      boxNumber: 1,
      nextReviewDate: nextReviewDate.toISOString(),
      level,
      exampleSentence,
    };
    setCards(prevCards => [...prevCards, newCard]);
    setCurrentView(View.DECK_DASHBOARD);
  };

  const moveCard = (cardId: string, isCorrect: boolean) => {
    setCards(prevCards =>
      prevCards.map(card => {
        if (card.id === cardId) {
          let nextBoxNumber = card.boxNumber;
          if (isCorrect) {
            nextBoxNumber = Math.min(card.boxNumber + 1, BOXES.length);
          } else {
            nextBoxNumber = 1;
          }

          const box = BOXES.find(b => b.id === nextBoxNumber);
          const interval = box ? box.intervalDays : 1;
          const nextReviewDate = new Date();
          nextReviewDate.setDate(nextReviewDate.getDate() + interval);

          return { ...card, boxNumber: nextBoxNumber, nextReviewDate: nextReviewDate.toISOString() };
        }
        return card;
      })
    );
  };
  
  const renderDeckList = () => (
    <div className="w-full max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">{t('deckList.title')}</h2>
      <div className="space-y-4 mb-6">
        {decks.map(deck => (
          <button
            key={deck.id}
            onClick={() => {
              setActiveDeckId(deck.id);
              setCurrentView(View.DECK_DASHBOARD);
            }}
            className="w-full text-left p-4 bg-white rounded-lg shadow-sm border border-emerald-400 hover:shadow-lg hover:border-emerald-500 transition-all flex justify-between items-center"
          >
            <span className="text-lg font-bold text-gray-800">{deck.name}</span>
            <span className="text-gray-500">{cards.filter(c => c.deckId === deck.id).length} {t('box.cardUnit')}</span>
          </button>
        ))}
      </div>
      <button
        onClick={() => setCurrentView(View.CREATE_DECK)}
        className="w-full p-4 bg-emerald-600 text-white font-bold rounded-lg shadow-md hover:bg-emerald-700 transition-all"
      >
        {t('deckList.createDeck')}
      </button>
    </div>
  );

  const renderDeckDashboard = () => {
    if (!activeDeck) return null;
    return (
      <div className="w-full">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">{activeDeck.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {BOXES.map(box => (
            <BoxComponent
              key={box.id}
              title={box.title}
              cardCount={cardsForActiveDeck.filter(c => c.boxNumber === box.id).length}
            />
          ))}
        </div>
         <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={() => setCurrentView(View.REVIEW)}
            disabled={cardsToReview.length === 0}
            className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-emerald-600 rounded-lg shadow-md hover:bg-emerald-700 transition-all hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
          >
            {t('dashboard.reviewButton')} ({cardsToReview.length})
          </button>
          <button
            onClick={() => setCurrentView(View.ADD_CARD)}
            className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-emerald-600 bg-white border-2 border-emerald-600 rounded-lg shadow-md hover:bg-emerald-50 transition-all hover:scale-105"
          >
            {t('dashboard.addCardButton')}
          </button>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    const goHome = () => {
      setActiveDeckId(null);
      setCurrentView(View.DECK_LIST);
    };
    const hasDecks = decks.length > 0;

    switch (currentView) {
      case View.SELECT_LEVEL:
        return <LevelSelector onSelectLevel={handleSetLevel} onStartCustomDeck={handleStartCustomDeck} />;
      
      case View.CREATE_DECK:
        const backFromCreate = () => setCurrentView(hasDecks ? View.DECK_LIST : View.SELECT_LEVEL);
        return <div className="w-full flex flex-col">
            <GlobalNav onBack={backFromCreate} onHome={hasDecks ? goHome : undefined} />
            <CreateDeckForm onSave={handleCreateDeck} />
        </div>;

      case View.DECK_LIST:
        return renderDeckList();

      case View.DECK_DASHBOARD:
        return <div className="w-full flex flex-col">
            <GlobalNav onBack={goHome} />
            {renderDeckDashboard()}
        </div>;

      case View.ADD_CARD:
        const backFromAdd = () => setCurrentView(View.DECK_DASHBOARD);
        return <div className="w-full flex flex-col">
            <GlobalNav onBack={backFromAdd} onHome={goHome} />
            <AddCardForm onAddCard={addCard} />
        </div>;
      
      case View.REVIEW:
        const backFromReview = () => setCurrentView(View.DECK_DASHBOARD);
        return <div className="w-full flex flex-col">
            <GlobalNav onBack={backFromReview} onHome={goHome} />
            <ReviewSession cardsToReview={cardsToReview} onMoveCard={moveCard} onFinish={backFromReview} />
        </div>;

      default:
        return renderDeckList();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 md:p-8 flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-400 text-sm">
        {t('footer.credit')}
      </footer>
    </div>
  );
};

export default App;