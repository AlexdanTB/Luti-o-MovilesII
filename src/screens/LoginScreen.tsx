import React from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

export const LoginScreen = () => {
  return (
    <View>
      <Text>Iniciar Sesión</Text>
              <View>
                  <Text>Correo electrónico</Text>
                  <TextInput
                  placeholder='Ingresa tu correo electrónico'/>
              </View>
              <View>
                  <Text>Contraseña</Text>
                  <TextInput
                  placeholder='Ingresa tu contraseña'/>
              </View>
              <TouchableOpacity>
                  <Text>Registrar</Text>
              </TouchableOpacity>
              <Text>¿No tienes una cuenta? Registrate ahora</Text> 
    </View>
    
  )
}
