import Matter from 'matter-js';
import { BirdRenderer, FloorRenderer } from './flappyRenderers';
import { collisionCat, flappyConfig } from './flappyConstants';

export default () => {
  const engine = Matter.Engine.create({ enableSleeping: false });
  const world = engine.world;
  world.gravity = flappyConfig.GRAVITY;

  const { SCREEN_WIDTH, SCREEN_HEIGHT, BIRD_SIZE, HITBOX_REDUCTION } = flappyConfig;

  // Luti
  const birdBody = Matter.Bodies.rectangle(SCREEN_WIDTH / 4, SCREEN_HEIGHT / 2, BIRD_SIZE.width * HITBOX_REDUCTION, BIRD_SIZE.height * HITBOX_REDUCTION, {
    label: 'bird',
    collisionFilter: { category: collisionCat.BIRD },
  });

  // Suelo (Game Over si toca)
  const floor = Matter.Bodies.rectangle(SCREEN_WIDTH / 2, SCREEN_HEIGHT, SCREEN_WIDTH, 50, {
    isStatic: true,
    label: 'floor',
    collisionFilter: { category: collisionCat.OBSTACLE },
  });

  Matter.World.add(world, [birdBody, floor]);

  return {
    physics: { engine, world },
    bird: { body: birdBody, size: BIRD_SIZE, renderer: BirdRenderer },
    floor: { body: floor, size: { width: SCREEN_WIDTH, height: 50 }, renderer: FloorRenderer },
    
    // Estado interno del minijuego
    gameState: {
      score: 0,
      isGameOver: false,
      ticks: 0, // Contador de frames para saber cuándo generar tuberías
    }
  };
};