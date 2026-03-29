'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  mbtiType: string | null;
  mbtiName: string | null;
  zodiac: string | null;
  zodiacElement: string | null;
  birthChart: string | null;
  birthElement: string | null;
  createdAt: string | null;
}

interface UserProfileContextType {
  profile: UserProfile | null;
  updateProfile: (updates: Partial<UserProfile>) => void;
  clearProfile: () => void;
  isLoading: boolean;
  isProfileComplete: boolean;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('magic_potato_profile');
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse profile', e);
      }
    }
    setIsLoading(false);
  }, []);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => {
      const isCompleteNewProfile = !prev;
      const nextProfile = isCompleteNewProfile 
        ? {
            mbtiType: null, mbtiName: null, zodiac: null, zodiacElement: null,
            birthChart: null, birthElement: null, createdAt: new Date().toISOString(),
            ...updates
          }
        : { ...prev, ...updates };

      // Ensure that if any key properties are missing, we don't save a broken profile? No, partial is fine.
      localStorage.setItem('magic_potato_profile', JSON.stringify(nextProfile));
      return nextProfile as UserProfile;
    });
  };

  const clearProfile = () => {
    setProfile(null);
    localStorage.removeItem('magic_potato_profile');
  };

  const isProfileComplete = !!(
    profile?.mbtiType && 
    profile?.zodiac && 
    profile?.birthElement
  );

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile, clearProfile, isLoading, isProfileComplete }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export const useUserProfile = () => {
  const context = useContext(UserProfileContext);
  if (context === undefined) {
    throw new Error('useUserProfile must be used within a UserProfileProvider');
  }
  return context;
};
