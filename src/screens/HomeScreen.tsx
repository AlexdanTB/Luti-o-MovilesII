import React, { useEffect } from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameButton } from '../components/GameButton'
import { useUserStore } from '../store/useUserStore'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { useFonts } from 'expo-font'
import { GameIconButton } from '../components/GameIconButton'

export const HomeScreen = () => {
  const [loaded, error] = useFonts({
    'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
  });
  const navigation = useNavigation();

  const syncDB = useUserStore((state) => state.syncFirebase);
  const coins = useUserStore((state)=> state.coins)

  useEffect(()=>{
    syncDB();
  },[])

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        source={require('../../assets/ui/bg0.png')}>
        <View style={styles.coinvw}>
          <Image style={styles.coinimg}
            source={require('../../assets/ui/coin.png')} />
          <Text style={styles.coinnum}>{coins}</Text>
        </View>
        <Image style={styles.luti0}
          source={require('../../assets/game/luti0.png')}></Image>
        <GameButton txt="JUGAR" onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Flappy' }))}></GameButton>
        <View style={{ position: 'absolute', right: 25, top: 25 }}>
          <GameIconButton
            sizeBtn={50}
            sizeIcon={30}
            icon='cog'
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'User' }))} />
        </View>

      </ImageBackground>
    </View>

  )
}
