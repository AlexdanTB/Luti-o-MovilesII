import { create } from 'zustand';
import { auth, dbRealtime, storage } from '../configs/firebaseConfig';
import { onValue, ref } from 'firebase/database';

interface UserState {
  coins: number;
  addCoins: (amount: number) => void;
  flappyHS: number;
  syncFirebase: () => void;
  updateScore: (newScore: number) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  coins: 0,
  flappyHS: 0,
  syncFirebase: async () => {
    const userUid = auth.currentUser?.uid;
    const dbRef = ref(dbRealtime, "users/" + userUid);
    onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        set({
          coins: data.coins || 0,
          flappyHS: data.highScores?.flappyHS || 0
        });
      }
    })
  },



  addCoins: () => {
    console.log("addcoins");
  },

  updateScore: () => {
    console.log("updatescore")
  }
}))