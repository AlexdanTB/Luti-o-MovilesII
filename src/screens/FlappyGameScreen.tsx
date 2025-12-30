import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../store/useUserStore';
import flappySystems from '../minigames/flappyLuti/flappySystems';
import flappyEntities from '../minigames/flappyLuti/flappyEntities';
import { GameOver } from '../components/GameOver';



const FlappyScreen = () => {
  const navigation = useNavigation();
  const [engine, setEngine] = useState<any>(null); // Referencia al motor
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);

  // Función para reiniciar
  const resetGame = () => {
    setScore(0);
    setRunning(true);
    // Al llamar a entities() de nuevo, Matter.js crea un mundo limpio
    engine.swap(flappyEntities());
  };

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
      ref={(ref) => setEngine(ref)} // Guardamos la referencia del motor  
        systems={flappySystems}
        entities={flappyEntities()} // Importante llamar a la función para crear nuevas entidades
        running={running}
        onEvent={onEvent}
        style={styles.gameContainer}
      >
        {/* UI de React Native encima del juego */}
        <Text style={styles.scoreText}>{score}</Text>

        {!running && (
          <View style={styles.gml}>
            <GameOver score={score} onPress={()=> resetGame()}/>
          </View>
          
        )}
      </GameEngine>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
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
  gml: {
    flex:1,
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: 'rgba(10, 4, 31, 0.5)',
  }
});

export default FlappyScreen;