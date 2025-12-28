import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameButton } from '../components/GameButton'
import { useUserStore } from '../store/useUserStore'
import { CommonActions, useNavigation } from '@react-navigation/native'

export const HomeScreen = () => {
  const coins = useUserStore((state)=> state.coins)

  const navigation = useNavigation();

  return (
    <View style={{flex:1}}>
      <ImageBackground style={{ flex: 1, justifyContent:"center", alignItems:"center" }}
      source={require('../../assets/ui/bg0.png')}>
        <View>
          <Text>Monedas: {coins}</Text>
        </View>
        <Image style={styles.luti0}
        source={require('../../assets/game/luti0.png')}></Image>
        <GameButton txt="JUGAR" onPress={()=> navigation.dispatch(CommonActions.navigate({name: 'Flappy'}))}></GameButton>
    </ImageBackground>
    </View>
    
  )
}
