import { signInWithEmailAndPassword } from '@firebase/auth';
import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { auth } from '../configs/firebaseConfig';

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
const handleRegister = async ()=>{
    if(formLogin.email === "" || formLogin.password === ""){
        console.log("Completa los campos");
        return;
    }
    try{
        const response = await signInWithEmailAndPassword(auth, formLogin.email, formLogin.password);
        console.log(response);
        setformLogin({
            email:"",
            password:""
        })
        console.log("Ingreso exitoso");
        
    }catch(error){
        console.log(error);
        console.log("Error en el inicio de sesión");
        
        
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
