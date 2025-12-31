import React from 'react';
import { View, Image } from 'react-native';

// Renderizador genérico de cajas (Tuberías y suelo)
const BoxRenderer = ({ body, size, color, imageSource }: any) => {
  const width = size.width;
  const height = size.height;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  return (
    <View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: width,
        height: height,
        backgroundColor: imageSource ? undefined : color,
      }}
    >
      {imageSource && <Image source={imageSource} style={{width, height, resizeMode: 'stretch'}} />}
    </View>
  );
};

export const PipeRenderer = (props: any) => <BoxRenderer {...props} imageSource={require("../../../assets/game/pipe.png")}/>;
export const FloorRenderer = (props: any) => <BoxRenderer {...props} imageSource={require("../../../assets/game/floor.png")}/>;

// Renderizador del Pájaro (Puede rotar al caer)
export const BirdRenderer = ({ body, size }: any) => {
   // Aquí podrías usar una imagen de tu Pou volando
  const width = size.width;
  const height = size.height;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;
  
  // Cálculo simple para rotar según la velocidad vertical
  const rotation = body.velocity.y * 2; // Ajustar el multiplicador

  return (
    <Image source={require('../../../assets/game/lutif1.png')}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: width,
        height: height,
        borderRadius: 10,
        transform: [{ rotate: `${rotation}deg` }]
      }}
    />
  );
};