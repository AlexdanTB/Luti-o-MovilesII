import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

// Interfaz para formulario de Login
interface FormLogin{
    email: string;
    password: string;
}

export const LoginScreen = () => {

const navigation = useNavigation();

//UseState para formulario Login
const [formLogin, setformLogin] = useState<FormLogin>({
    email:"",
    password:""
})

//Hook para actualizar el estado del formulario
const handleInputChange = (key: string, value: string): void=>{
    setformLogin({...formLogin, [key]: value})
}

//Hook para registrar/validar login
const handleRegister = (): void=>{
    if(formLogin.email === "" || formLogin.password === ""){
        console.log("Completa los campos");
    }else{
        console.log("Login exitoso");
        
    }
}

  return (
    <View>
      <Text>Iniciar Sesión</Text>
              <View>
                  <Text>Correo electrónico</Text>
                  <TextInput
                  placeholder='Ingresa tu correo electrónico'
                  onChangeText={(value)=>handleInputChange("email", value)}/>
              </View>
              <View>
                  <Text>Contraseña</Text>
                  <TextInput
                  placeholder='Ingresa tu contraseña'
                  onChangeText={(value)=>handleInputChange("password", value)}/>
              </View>
              <TouchableOpacity onPress={handleRegister}>
                  <Text>Registrar</Text>
              </TouchableOpacity>
              <Text onPress={()=> navigation.dispatch(CommonActions.navigate({name: 'Register'}))}>¿No tienes una cuenta? Registrate ahora</Text> 
    </View>
    
  )
}
