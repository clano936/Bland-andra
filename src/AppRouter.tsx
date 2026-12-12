import { BrowserRouter, Route, Routes } from 'react-router';

import App from './App';
import OneGamePage from './components/OneGamePage';
import ProfilePage from './components/ProfilePage';
import { ProfileProvider } from './users/ProfileContext';

export default function AppRouter() {
  return (
    <BrowserRouter>
        <ProfileProvider>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/game/:id" element={<OneGamePage />} />
        <Route path="*" element={<p>Sidan finns inte.</p>} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
      </ProfileProvider>
    </BrowserRouter>
  );
}
