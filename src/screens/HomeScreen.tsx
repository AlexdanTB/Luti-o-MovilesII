import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameButton } from '../components/GameButton'

export const HomeScreen = () => {
  return (
    <ImageBackground style={{ flex: 1, justifyContent:"center", alignItems:"center" }}
      source={require('../../assets/ui/bg0.png')}>
        <Image style={styles.luti0}
        source={require('../../assets/game/luti0.png')}></Image>
        <GameButton txt="JUGAR"></GameButton>
    </ImageBackground>
  )
}
