import { signInWithEmailAndPassword } from '@firebase/auth';
import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { Image, ImageBackground, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { auth } from '../configs/firebaseConfig';
import { styles } from '../theme/appStyle';
import { GameButton } from '../components/GameButton';

// Interfaz para formulario de Login
interface FormLogin {
    email: string;
    password: string;
}

export const LoginScreen = () => {

    const navigation = useNavigation();

    //UseState para formulario Login
    const [formLogin, setformLogin] = useState<FormLogin>({
        email: "",
        password: ""
    })

    //Hook para actualizar el estado del formulario
    const handleInputChange = (key: string, value: string): void => {
        setformLogin({ ...formLogin, [key]: value })
    }

    //Hook para registrar/validar login
    const handleRegister = async () => {
        if (formLogin.email === "" || formLogin.password === "") {
            console.log("Completa los campos");
            return;
        }
        try {
            const response = await signInWithEmailAndPassword(auth, formLogin.email, formLogin.password);
            console.log(response);
            setformLogin({
                email: "",
                password: ""
            })  
            navigation.dispatch(CommonActions.navigate({name:'Home'}))
            console.log("Ingreso exitoso");

        } catch (error) {
            console.log(error);
            console.log("Error en el inicio de sesión");


        }
    }

    return (
        <ImageBackground style={{ flex: 1 }}
            source={require('../../assets/ui/bg0.png')}>
            <View style={styles.container}>

                <Image style={styles.logo}
                    source={require('../../assets/ui/logo.png')}/>


                <Text style={styles.titles}>Iniciar Sesión</Text>

                <View style={styles.vw2}>
                    <Text style={styles.subt}>Correo electrónico</Text>
                    <TextInput style={styles.txtInput}
                        placeholder='Ingresa tu correo electrónico'
                        onChangeText={(value) => handleInputChange("email", value)}
                        value={formLogin.email} />
                </View>

                <View style={styles.vw2}>
                    <Text style={styles.subt}>Contraseña</Text>
                    <TextInput style={styles.txtInput}
                        placeholder='Ingresa tu contraseña'
                        secureTextEntry
                        onChangeText={(value) => handleInputChange("password", value)}
                        value={formLogin.password} />
                </View>

                <GameButton onPress={handleRegister} txt="INICIAR"></GameButton>

                <Text onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Register' }))}>¿No tienes una cuenta? Registrate ahora</Text>
            </View>
        </ImageBackground>
    )
}
