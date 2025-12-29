import { Dimensions } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get("window");

export const flappyConfig = {
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
    GRAVITY: { x: 0, y: 1.5, scale: 0.001},
    JUMP_FORCE: { x: 0, y: -20 },
    PIPE_SPEED: -6,
    PIPE_WIDTH: 80,
    PIPE_GAP_SIZE: 220,
    SPAWN_RATE_TICKS: 120,
    BIRD_SIZE: { width: 50, height: 40 },
    HITBOX_REDUCTION: 0.7
}

export const collisionCat = {
  BIRD: 0x0001,
  OBSTACLE: 0x0002,
  SCORE_SENSOR: 0x0004,
};