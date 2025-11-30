import React from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

// Interfaz para formulario de registro
interface FormRegister{
    email: string;
    password: string;
}


export const RegisterScreen = () => {
  return (
    <View>
        <Text>Registrate</Text>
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
        <Text>¿Ya tienes una cuenta? Inicia sesión</Text>
        
    </View>
  )
}
