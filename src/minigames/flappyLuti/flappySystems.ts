import * as Matter from 'matter-js';
import { flappyConfig } from './flappyConstants';
import { createPipePair } from './pipeFactory';

// 1. Sistema de Física (Estándar)
const PhysicsSystem = (entities: any, { time }: any) => {
  Matter.Engine.update(entities.physics.engine, 1000/60);
  return entities;
};

// 2. Sistema de Salto (Flap)
const TapToJumpSystem = (entities: any, { touches }: any) => {
  // Si el juego terminó, no hacer nada
  if (entities.gameState.isGameOver) return entities;

  const bird = entities.bird.body;
  // Detectar toque en la pantalla
  touches.filter((t: any) => t.type === 'start').forEach((t: any) => {
    // Resetear velocidad Y antes de aplicar fuerza para un salto consistente
     Matter.Body.setVelocity(bird, { x: 0, y: -8 });
     // Aplicar fuerza hacia arriba
     //Matter.Body.applyForce(bird, bird.position, flappyConfig.JUMP_FORCE);
  });

  return entities;
};

// 3. Sistema Gestor de Obstáculos (Mover, Crear, Borrar)
const ObstacleManagerSystem = (entities: any, { dispatch }: any) => {
  const { gameState, physics } = entities;
  const world = physics.world;
  
  if (gameState.isGameOver) return entities;

  gameState.ticks += 1;

  // A. Mover tuberías existentes hacia la izquierda y borrar las antiguas
  Object.keys(entities).forEach(key => {
    const entity = entities[key];
    // Si es un obstáculo o sensor y tiene cuerpo físico...
    if (key.startsWith('pipe') || key.startsWith('sensor')) {
      // Mover manualmente (porque son isStatic: true para que la gravedad no les afecte a ellos)
      Matter.Body.translate(entity.body, { x: flappyConfig.PIPE_SPEED, y: 0 });

      // Si sale de la pantalla por la izquierda, BORRARLO
      if (entity.body.position.x < -flappyConfig.PIPE_WIDTH) {
        Matter.World.remove(world, entity.body);
        delete entities[key]; // Eliminar del objeto de entidades
      }
    }
  });

  // B. Generar nuevas tuberías periódicamente
  if (gameState.ticks % flappyConfig.SPAWN_RATE_TICKS === 0) {
    // Crear nuevas tuberías fuera de la pantalla a la derecha
    const newPipes = createPipePair(flappyConfig.SCREEN_WIDTH + flappyConfig.PIPE_WIDTH);
    
    // Añadir los cuerpos físicos al mundo
    Object.values(newPipes).forEach((pipeEntity: any) => {
        if(pipeEntity.body) Matter.World.add(world, pipeEntity.body)
    });

    // Fusionar las nuevas entidades con las existentes
    return { ...entities, ...newPipes };
  }

  return entities;
};

// 4. Sistema de Colisiones (Game Over y Puntos)
const CollisionSystem = (entities: any, { dispatch }: any) => {
  const engine = entities.physics.engine;
  if (entities.gameState.isGameOver) return entities;
  
  Matter.Events.on(engine, 'collisionStart', (event: Matter.IEventCollision<Matter.Engine>) => {
    // Usamos pares de colisión directamente del motor
  const collisions = engine.pairs.list;

  collisions.forEach((pair: any) => {
    const { bodyA, bodyB } = pair;
    const labels = [bodyA.label, bodyB.label];

    // DETECTAR PUNTOS
    if (labels.includes('bird') && labels.includes('scoreSensor')) {
      // Para evitar que sume mil puntos al pasar por el sensor:
      // Verificamos si este sensor ya fue "contado"
      const sensor = bodyA.label === 'scoreSensor' ? bodyA : bodyB;
      
      if (!sensor.isUsed) {
        sensor.isUsed = true; // Marcamos el sensor como usado
        entities.gameState.score += 1;
        dispatch({ type: 'SCORE_UP' }); // Avisamos a la pantalla
      }
    }

    // DETECTAR MUERTE (Suelo o Tuberías)
    if (labels.includes('bird') && (labels.includes('pipeTop') || labels.includes('pipeBottom') || labels.includes('floor'))) {
      if (!entities.gameState.isGameOver) {
        entities.gameState.isGameOver = true; // Bloqueamos futuros disparos
        dispatch({ type: 'GAME_OVER', score: entities.gameState.score });
      }
    }
  });
  });
  return entities;
};


export default [PhysicsSystem, TapToJumpSystem, ObstacleManagerSystem, CollisionSystem];