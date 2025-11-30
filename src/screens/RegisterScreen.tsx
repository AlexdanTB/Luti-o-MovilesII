import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

// Interfaz para formulario de registro
interface FormRegister{
    email: string;
    password: string;
}


export const RegisterScreen = () => {

const navigation = useNavigation();

//UseState del formulario de registro
const [formRegister, setformRegister] = useState<FormRegister>({
    email:"",
    password:""
});

//Hook para actualizar el estado del formulario
const handleInputChange = (key: string, value: string): void=>{
    setformRegister({...formRegister, [key]: value});
}

//Hook registrar/validar usuario
const handleRegister = ()=>{
    if(formRegister.email === "" || formRegister.password === ""){
        console.log("Completar campos");
        
    }else{
        setformRegister({
            email:"",
            password:""
        })
        console.log("Registro Exitoso");
    }
}


  return (
    <View>
        <Text>Registrate</Text>
        <View>
            <Text>Correo electrónico</Text>
            <TextInput
            placeholder='Ingresa tu correo electrónico'
            onChangeText={(value)=>handleInputChange("email", value)}
            value={formRegister.email}/>
        </View> 
        <View>
            <Text>Contraseña</Text>
            <TextInput
            placeholder='Ingresa tu contraseña'
            onChangeText={(value)=>handleInputChange("password", value)}
            value={formRegister.password}/>
        </View>
        <TouchableOpacity onPress={handleRegister}>
            <Text>Registrar</Text>
        </TouchableOpacity>
        <Text onPress={()=> navigation.dispatch(CommonActions.navigate({name: 'Login'}))}>¿Ya tienes una cuenta? Inicia sesión</Text>
        
    </View>
  )
}
