import { create } from 'zustand';
import { auth, dbRealtime} from '../configs/firebaseConfig';
import { onValue, push, ref, set as setdb } from 'firebase/database';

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

  addCoins: async (coins) => {
    const userUid = auth.currentUser?.uid;
    const coinsTotal = get().coins + coins;
    set({coins: coinsTotal})
    const dbRef = ref(dbRealtime, `/users/${userUid}/coins`);
    setdb(dbRef, coins)
  },

  updateScore: () => {
    console.log("updatescore")
  }
}))