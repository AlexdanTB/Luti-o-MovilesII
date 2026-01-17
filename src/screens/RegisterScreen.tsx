import { CommonActions, useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword, updatePhoneNumber, updateProfile } from 'firebase/auth';
import React, { useState } from 'react'
import { Image, ImageBackground, Text, TextInput, View } from 'react-native'
import { auth } from '../configs/firebaseConfig';
import { GameButton } from '../components/GameButton';
import { styles } from '../theme/appStyle';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Interfaz para formulario de registro
export interface FormRegister {
    email: string;
    password: string;
    nick: string;
    age: number | string,
    phone: string
}


export const RegisterScreen = () => {

    const navigation = useNavigation();

    //UseState del formulario de registro
    const [formRegister, setformRegister] = useState<FormRegister>({
        email: "",
        password: "",
        nick: "",
        age: "",
        phone:""
    });

    //Hook para actualizar el estado del formulario
    const handleInputChange = (key: string, value: string): void => {
        setformRegister({ ...formRegister, [key]: value });
    }

    //Hook registrar/validar usuario
    const handleRegister = async () => {
        if (formRegister.email === "" || formRegister.password === "" || formRegister.nick==="" || formRegister.age === "") {
            console.log("Completar campos");
            return;
        }
        try {
            const response = await createUserWithEmailAndPassword(auth, formRegister.email, formRegister.password)
            .then((createdUser)=>{updateProfile(createdUser.user,{displayName: formRegister.nick})})
            console.log(response)
            console.log("Registro Exitoso");
            setformRegister({
                email: "",
                password: "",
                nick: "",
                age: "",
                phone:""
            });
            navigation.goBack();

        } catch (error) {
            console.log(error);

        }
    }

    return (
        <ImageBackground style={{ flex: 1 }}
            source={require('../../assets/ui/bg0.png')}>
            <View style={styles.container}>

                <Image style={styles.logo}
                    source={require('../../assets/ui/logo.png')} />

                <Text style={styles.titles}>Registrate</Text>


                <View style={[styles.vw2, {flexDirection:'row'}]}>
                    <View>
                        <Text style={styles.subt}>Nick/Usuario</Text>
                        <TextInput style={[styles.txtInput, {width:175}]}
                            placeholder='Escribe el nombre de usuario'
                            onChangeText={(value) => handleInputChange("nick", value)}
                            value={formRegister.nick} />
                    </View>
                    <View>
                        <Text style={styles.subt}>Edad</Text>
                        <TextInput style={[styles.txtInput, {width:75}]}
                            placeholder='Ej: 18'
                            onChangeText={(value) => handleInputChange("age", value)}
                            value={formRegister.age.toString()}
                            keyboardType='numeric' />
                    </View>
                    <Text style={styles.subt}>Edad</Text>
                        <TextInput style={[styles.txtInput, {width:75}]}
                            placeholder='Ingresa tu número de teléfono'
                            onChangeText={(value) => handleInputChange("age", value)}
                            value={formRegister.age.toString()}
                            keyboardType='numeric' />

                </View>

                <View style={styles.vw2}>
                    <Text style={styles.subt}>Correo electrónico</Text>
                    <TextInput style={styles.txtInput}
                        placeholder='Ingresa tu correo electrónico'
                        onChangeText={(value) => handleInputChange("email", value)}
                        value={formRegister.email} />
                </View>
                <View style={styles.vw2}>
                    <Text style={styles.subt}>Contraseña</Text>
                    <TextInput style={styles.txtInput}
                        placeholder='Ingresa tu contraseña'
                        onChangeText={(value) => handleInputChange("password", value)}
                        value={formRegister.password} />
                </View>

                <GameButton onPress={handleRegister} txt="Registrar"></GameButton>

                <Text onPress={() => navigation.goBack()}>¿Ya tienes una cuenta? Inicia sesión</Text>
            </View>
        </ImageBackground>

    )
}
