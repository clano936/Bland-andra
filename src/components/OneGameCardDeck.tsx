import { useState } from 'react';

import styles from './OneGameCardDeck.module.css';

interface OneGameCardDeckProps {
  cards: string[];
  gameName: string;
  onClose: () => void;
}

export default function OneGameCardDeck({
  cards,
  gameName,
  onClose
}: OneGameCardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const [isFlying, setIsFlying] = useState(false);
  const [flyDirection, setFlyDirection] = useState(1);

  function handleStart(clientX: number) {
    setDragStart(clientX);
  }

  function handleEnd(clientX: number) {
    if (dragStart === null) {
      return;
    }

    const distance = clientX - dragStart;

    if (Math.abs(distance) > 100) {
      setFlyDirection(distance > 0 ? 1 : -1);
      setIsFlying(true);

      // Vänta tills animationen är klar
      setTimeout(() => {
        nextCard();
        setIsFlying(false);
      }, 400);
    } else {
      setDragOffset(0);
    }

    setDragStart(null);
  }

  function nextCard() {
    setCurrentIndex((previous) => previous + 1);
    setDragOffset(0);
  }

  // Alla kort har visats
  if (currentIndex >= cards.length) {
    return (
      <div className={styles.overlay}>
        <div className={styles.deckContainer}>
          <h2>Alla kort är spelade!</h2>
          <button onClick={onClose}>Stäng</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.deckContainer}>
        <div className={styles.header}>
          <span className={styles.deckTitle}>{gameName}</span>
          <button onClick={onClose}>✕</button>
        </div>

        <div
          className={`${styles.card} ${isFlying ? styles.flyOut : ''}`}
          style={{
            transform: isFlying
              ? `translateX(${String(flyDirection * 1200)}px) rotate(${String(flyDirection * 30)}deg)`
              : `translateX(${String(dragOffset)}px) rotate(${String(dragOffset / 20)}deg)`
          }}
          onMouseDown={(event) => handleStart(event.clientX)}
          onMouseMove={(event) => {
            if (dragStart !== null) {
              setDragOffset(event.clientX - dragStart);
            }
          }}
          onMouseUp={(event) => handleEnd(event.clientX)}
          onMouseLeave={(event) => {
            if (dragStart !== null) {
              handleEnd(event.clientX);
            }
          }}
          onTouchStart={(event) => handleStart(event.touches[0].clientX)}
          onTouchMove={(event) => {
            if (dragStart !== null) {
              setDragOffset(event.touches[0].clientX - dragStart);
            }
          }}
          onTouchEnd={(event) => {
            handleEnd(event.changedTouches[0].clientX);
          }}
        >
          <span className={styles.cardBadge}>
            Kort {currentIndex + 1} av {cards.length}
          </span>

          <p className={styles.cardText}>{cards[currentIndex]}</p>
        </div>
        {/* <Swiper
          modules={[EffectCards, Navigation]}
          effect="cards"
          grabCursor
          navigation
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={handleSlideChange}
          className={styles.swiper}
        >
          {cards.map((card) => (
            <SwiperSlide key={card}>
              <div className={styles.card}>
                <span className={styles.cardBadge}>
                  Kort {currentIndex + 1} av {cards.length}
                </span>

                <p className={styles.cardText}>{cards}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper> */}
        {/* <TinderCard
          ref={cardRef}
          key={currentIndex}
          onCardLeftScreen={handleCardLeftScreen}
          preventSwipe={['up', 'down']}
          swipeRequirementType="position"
          swipeThreshold={100}
        >
          <div className={styles.card}>
            <span className={styles.cardBadge}>
              Kort {currentIndex + 1} av {cards.length}
            </span>

            <p className={styles.cardText}>{cards[currentIndex]}</p>
          </div>
        </TinderCard> */}

        <div className={styles.footerControls}>
          <span className={styles.hintText}>Svep kortet</span>

          <button className={styles.actionBtnDone} onClick={nextCard}>
            Nästa →
          </button>
        </div>
      </div>
    </div>
  );
}
