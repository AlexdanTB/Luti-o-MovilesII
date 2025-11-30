import { CommonActions, useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { auth } from '../configs/firebaseConfig';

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
const handleRegister = async ()=>{
    if(formRegister.email === "" || formRegister.password === ""){
        console.log("Completar campos");
        return;  
    }
    try{
        const response = await createUserWithEmailAndPassword(auth, formRegister.email, formRegister.password)
        console.log(response)
        //console.log("Registro Exitoso");
        setformRegister({
            email:"",
            password:""
        })

    }catch(error){
        console.log(error);
        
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
