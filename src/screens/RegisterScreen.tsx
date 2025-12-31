import { CommonActions, useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { Image, ImageBackground, Text, TextInput, View } from 'react-native'
import { auth } from '../configs/firebaseConfig';
import { GameButton } from '../components/GameButton';
import { styles } from '../theme/appStyle';

// Interfaz para formulario de registro
interface FormRegister {
    email: string;
    password: string;
}


export const RegisterScreen = () => {

    const navigation = useNavigation();

    //UseState del formulario de registro
    const [formRegister, setformRegister] = useState<FormRegister>({
        email: "",
        password: ""
    });

    //Hook para actualizar el estado del formulario
    const handleInputChange = (key: string, value: string): void => {
        setformRegister({ ...formRegister, [key]: value });
    }

    //Hook registrar/validar usuario
    const handleRegister = async () => {
        if (formRegister.email === "" || formRegister.password === "") {
            console.log("Completar campos");
            return;
        }
        try {
            const response = await createUserWithEmailAndPassword(auth, formRegister.email, formRegister.password)
            console.log(response)
            //console.log("Registro Exitoso");
            setformRegister({
                email: "",
                password: ""
            })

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

                <Text onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Login' }))}>¿Ya tienes una cuenta? Inicia sesión</Text>
            </View>
        </ImageBackground>

    )
}
