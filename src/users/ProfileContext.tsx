import { createContext, useContext, useState } from 'react';

import type { UserProfile } from './profile';
import { getProfile, saveProfile } from './profile';

interface ProfileContextType {
  profile: UserProfile;
  updateProfile: (profile: UserProfile) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(getProfile);

  function updateProfile(updatedProfile: UserProfile) {
    saveProfile(updatedProfile);
    setProfile(updatedProfile);
  }

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile måste användas inom ProfileProvider');
  }

  return context;
}