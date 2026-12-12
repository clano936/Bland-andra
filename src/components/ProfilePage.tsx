
import { onValue, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { db } from '../firebase';
import type { GameProps } from '../types/game';
import { useProfile } from '../users/ProfileContext';
import GameList from './GameList';

function ProfilePage() {
  const navigate = useNavigate();
  const { profile } = useProfile();

  const [games, setGames] = useState<GameProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const gamesRef = ref(db, 'games');

    const unsubscribe = onValue(gamesRef, (snapshot) => {
      const data = snapshot.val() as Record<string, Omit<GameProps, 'id'>> | null;

      const list = data
        ? Object.entries(data).map(([id, value]) => ({ id, ...value }))
        : [];

      setGames(list);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const savedGames = games.filter((game) =>
    profile.saved.includes(game.id)
  );

  return (
    <main>
      <button onClick={() => void navigate('/')}>
        ← Tillbaka
      </button>

      <GameList games={savedGames} loading={loading} heading="Mina sparade spel" />
    </main>
  );
}

export default ProfilePage;
