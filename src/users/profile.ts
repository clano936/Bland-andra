import { update } from "firebase/database";

export interface UserProfile {
  saved: string[];
}

const profileKey = 'userProfile';

export function getProfile(): UserProfile {

    //försöker hämta en sparad profil 
  const savedProfile = localStorage.getItem(profileKey);

//hämtas ifall profilen finns
  if (savedProfile) {
    return JSON.parse(savedProfile) as UserProfile;
  }

  // annars skapa en ny
  const newProfile: UserProfile = {
    saved: [],
  };
 
  //sparar den nya profilen i localStorage som json-sträng
  localStorage.setItem(profileKey, JSON.stringify(newProfile));

  //retunerar den skapade profilen
  return newProfile;
}

export function saveProfile(profile: UserProfile): void{
localStorage.setItem(profileKey, JSON.stringify(profile));
} 

export function adjustSavedGames(profile: UserProfile, gameID: string): UserProfile{
  const isSaved = profile.saved.includes(gameID);

  const updatedProfile: UserProfile = {...profile, saved: isSaved ? profile.saved.filter((id) => id === gameID): [...profile.saved, gameID],
  };

  saveProfile(updatedProfile);

return updatedProfile;

}