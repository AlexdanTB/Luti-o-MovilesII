import * as Matter from 'matter-js';
import { flappyConfig } from './flappyConstants';
import { createPipePair } from './pipeFactory';

// 1. Sistema de Física (Estándar)
const PhysicsSystem = (entities: any, { time }: any) => {
  Matter.Engine.update(entities.physics.engine, time.delta);
  return entities;
};

// 2. Sistema de Salto (Flap)
const TapToJumpSystem = (entities: any, { touches }: any) => {
  // Si el juego terminó, no hacer nada
  if (entities.gameState.isGameOver) return entities;

  const bird = entities.bird.body;
  // Detectar toque en la pantalla
  touches.filter((t: any) => t.type === 'start').forEach(() => {
    // Resetear velocidad Y antes de aplicar fuerza para un salto consistente
     Matter.Body.setVelocity(bird, { x: 0, y: 0 });
     // Aplicar fuerza hacia arriba
     Matter.Body.applyForce(bird, bird.position, flappyConfig.JUMP_FORCE);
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
  
  Matter.Events.on(engine, 'collisionStart', (event: Matter.IEventCollision<Matter.Engine>) => {
     // Lógica simplificada: Si el pájaro choca con CUALQUIER cosa que no sea un sensor, Game Over.
     const pairs = event.pairs;
     for (let i = 0; i < pairs.length; i++) {
       const { bodyA, bodyB } = pairs[i];
       if(bodyA.label === 'bird' || bodyB.label === 'bird') {
         const other = bodyA.label === 'bird' ? bodyB : bodyA;
         
         if(other.label === 'scoreSensor') {
           // Pasó por el medio: Sumar punto
           entities.gameState.score += 1;
           // Opcional: Despachar evento para UI externa
           // dispatch({ type: 'SCORE_UP' });
         } else {
           // Chocó con tubería o suelo: Game Over
           entities.gameState.isGameOver = true;
           dispatch({ type: 'GAME_OVER', score: entities.gameState.score });
         }
       }
     }
  });
  return entities;
};


export default [PhysicsSystem, TapToJumpSystem, ObstacleManagerSystem, CollisionSystem];