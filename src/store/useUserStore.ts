import { create } from 'zustand';
import { auth, dbRealtime } from '../configs/firebaseConfig';
import { onValue, ref, set as setdb } from 'firebase/database';

interface UserState {
  phone: string
  coins: number;
  addCoins: (amount: number) => void;
  flappyHS: number;
  syncFirebase: () => void;
  updateScore: (newScore: number) => void;
  updatePhone: (phone: string) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  coins: 0,
  flappyHS: 0,
  phone: "",
  syncFirebase: async () => {
    const userUid = auth.currentUser?.uid;
    const dbRef = ref(dbRealtime, `/users/${userUid}`);
    console.log("sync", dbRef);

    onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        set({
          coins: data?.coins || 0,
          flappyHS: data.highScores?.flappy || 0,
          phone: data.phone?.flappy || ""
        });
        console.log('hs:' + get().flappyHS + 'coins:' + get().coins);

      }
    })
  },

  addCoins: async (coins) => {
    const userUid = auth.currentUser?.uid;
    const coinsTotal = get().coins + coins;
    set({ coins: coinsTotal })

    if (userUid) {
      const dbRef = ref(dbRealtime, `/users/${userUid}/coins`);
      await setdb(dbRef, coinsTotal)
    }

  },

  updateScore: async (newScore) => {
    const userUID = auth.currentUser?.uid;
    const currentRecord = get().flappyHS;
    console.log('newScore: ' + newScore + ' currentRecord:' + currentRecord);

    if (newScore > currentRecord) {
      set({ flappyHS: newScore })
      console.log('if: flappyHS: ' + get().flappyHS);

      if (userUID) {
        const refUser = ref(dbRealtime, `/users/${userUID}/highScores/flappy`)
        const refScores = ref(dbRealtime, `/scores/flappy/${userUID}`)
        //Actualizar en el usuario
        await setdb(refUser, newScore)
        //Actualizar en la tabla de puntajes general
        await setdb(refScores, { score: newScore, nick: auth.currentUser?.displayName })
      }
    }
  },
  updatePhone: async(phone: string)=>{
    const userUID = auth.currentUser?.uid;
    const dbRef = ref(dbRealtime, `/users/${userUID}/phone`);
    setdb(dbRef, {phone: phone})
  }
}))