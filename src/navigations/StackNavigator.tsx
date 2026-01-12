import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "@firebase/auth";
import { auth } from "../configs/firebaseConfig";
import { ActivityIndicator, Image, ImageBackground, Text, View } from "react-native";
import FlappyScreen from "../screens/FlappyGameScreen";
import { UserScreen } from "../screens/UserScreen";
import { styles } from "../theme/appStyle";

const Stack = createStackNavigator();

export const MyStack = () => {

    //Hook UseState: Verificar si está autenticado  
    const [isAuth, setisAuth] = useState<boolean>(false);

    //COntrolar el estado de carga de inicio de sesion
    const [isLoading, setisLoading] = useState<boolean>(true)

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) { //Si existe un usuario autenticado
                setisAuth(true)
            }
            setisLoading(false)
        })
    }, [])//si está vacio, se ejecuta una sola vez;

    return (
        <>
            {
                isLoading ?
                    (
                        <ImageBackground style={{flex:1, justifyContent:'center', alignItems:'center', gap:15}}
                        source={require('../../assets/ui/bg0.png')}>
                            <ActivityIndicator size='large' color="#FFEC33" />
                            <Image style={styles.logo}
                                source={require('../../assets/ui/logo.png')} />
                        </ImageBackground>
                    )
                    :
                    (
                        <NavigationContainer>
                            <Stack.Navigator initialRouteName={isAuth ? 'Home' : 'Login'}>
                                <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                                <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
                                <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                                <Stack.Screen name="Flappy" component={FlappyScreen} options={{ headerShown: false }} />
                                <Stack.Screen name="User" component={UserScreen} options={{ headerShown: false }} />
                            </Stack.Navigator>
                        </NavigationContainer>
                    )
            }
        </>

    );
}