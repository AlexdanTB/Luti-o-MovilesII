import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useUserStore } from '../store/useUserStore';
import flappySystems from '../minigames/flappyLuti/flappySystems';
import flappyEntities from '../minigames/flappyLuti/flappyEntities';



const FlappyScreen = () => {
  const navigation = useNavigation();
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);

  // Obtenemos la función para añadir monedas de nuestro store
  const addCoins = useUserStore((state) => state.addCoins);

  const onEvent = (e: any) => {
    switch (e.type) {
      case 'SCORE_UP':
        setScore(score + 1);
        break;
      case 'GAME_OVER':
        setRunning(false);
        // Guardamos el progreso: 1 punto = 1 moneda (por ejemplo)
        addCoins(e.score);

        break;
    }
  };

  return (
    <ImageBackground style={styles.container} source={require('../../assets/game/flbg0.png')}>
      <GameEngine
        systems={flappySystems}
        entities={flappyEntities()} // Importante llamar a la función para crear nuevas entidades
        running={running}
        onEvent={onEvent}
        style={styles.gameContainer}
      >
        {/* UI de React Native encima del juego */}
        <Text style={styles.scoreText}>{score}</Text>

        {!running && (
          <TouchableOpacity style={styles.fullScreenButton} onPress={() => navigation.goBack()}>
            <View style={styles.gameOverContainer}>
              <Text style={styles.gameOverText}>VOLVER</Text>
            </View>
          </TouchableOpacity>
        )}
      </GameEngine>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1},
  gameContainer: { flex: 1 },
  scoreText: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    fontSize: 60,
    color: 'white',
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    zIndex: 10,
  },
  fullScreenButton: {
    position: 'absolute',
    top: 0, bottom: 0, left: 0, right: 0,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(107, 27, 110, 0.5)',
  },
  gameOverContainer: { padding: 20, backgroundColor: 'white', borderRadius: 10 },
  gameOverText: { fontSize: 24, fontWeight: 'bold' }
});

export default FlappyScreen;