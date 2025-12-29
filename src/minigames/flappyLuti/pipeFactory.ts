import Matter from 'matter-js';
import { collisionCat, flappyConfig } from './flappyConstants';
import { PipeRenderer } from './flappyRenderers';

let pipeIndex = 0;

export const createPipePair = (xPosition: number) => {
  pipeIndex++;
  const { SCREEN_HEIGHT, PIPE_WIDTH, PIPE_GAP_SIZE, PIPE_SPEED } = flappyConfig;

  // Calcular altura aleatoria para el hueco
  // El hueco debe estar entre el 20% y el 80% de la altura de la pantalla
  const minGapY = SCREEN_HEIGHT * 0.2;
  const maxGapY = SCREEN_HEIGHT * 0.8 - PIPE_GAP_SIZE;
  const gapStartY = minGapY + Math.random() * (maxGapY - minGapY);

  // Alturas de las tuberías
  const topPipeHeight = gapStartY;
  const bottomPipeHeight = SCREEN_HEIGHT - gapStartY - PIPE_GAP_SIZE;

  // Opciones físicas comunes para obstáculos
  const obstacleOptions = {
    isStatic: true, // Importante: usamos isStatic para moverlas manualmente
    isSensor: false,
    collisionFilter: { category: collisionCat.OBSTACLE },
  };

  // 1. Tubería Superior (El punto de origen en Matter es el centro del objeto)
  const pipeHitboxWidth = flappyConfig.PIPE_WIDTH * 0.8;

  const topPipe = Matter.Bodies.rectangle(
    xPosition,
    topPipeHeight / 2, // Centro Y
    pipeHitboxWidth,
    topPipeHeight,
    { ...obstacleOptions, label: 'pipeTop' }
  );

  // 2. Tubería Inferior
  const bottomPipe = Matter.Bodies.rectangle(
    xPosition,
    SCREEN_HEIGHT - bottomPipeHeight / 2, // Centro Y
    PIPE_WIDTH,
    bottomPipeHeight,
    { ...obstacleOptions, label: 'pipeBottom' }
  );

  // 3. Sensor de Puntuación (Invisible, en medio del hueco)
  const scoreSensor = Matter.Bodies.rectangle(
    xPosition + PIPE_WIDTH / 2, // Un poco después de las tuberías
    gapStartY + PIPE_GAP_SIZE / 2,
    10, // Muy fino
    PIPE_GAP_SIZE,
    {
      isStatic: true,
      isSensor: true, // ¡Crucial! No provoca rebote física, solo detecta el paso
      label: 'scoreSensor',
      collisionFilter: { category: collisionCat.SCORE_SENSOR },
      render: { visible: false } // No lo dibujaremos
    }
  );

  // Devolvemos un objeto con las tres entidades listas para ECS
  // Usamos IDs únicos para que no se sobrescriban
  return {
    [`pipeTop_${pipeIndex}`]: { body: topPipe, size: { width: PIPE_WIDTH, height: topPipeHeight }, renderer: PipeRenderer, type: 'obstacle' },
    [`pipeBottom_${pipeIndex}`]: { body: bottomPipe, size: { width: PIPE_WIDTH, height: bottomPipeHeight }, renderer: PipeRenderer, type: 'obstacle' },
    [`sensor_${pipeIndex}`]: { body: scoreSensor, renderer: null }, // El renderer es null, no se ve
  };
};