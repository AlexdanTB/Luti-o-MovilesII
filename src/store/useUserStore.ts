import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  coins: number;
  petName: string;
  addCoins: (amount: number) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      coins: 0,
      petName: 'Luti',
      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);