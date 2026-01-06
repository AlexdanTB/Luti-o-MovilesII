import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "@firebase/auth";
import { auth } from "../configs/firebaseConfig";
import { Text, View } from "react-native";
import FlappyScreen from "../screens/FlappyGameScreen";
import { UserScreen } from "../screens/UserScreen";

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
                        <View>
                            <Text>Cargando</Text>
                        </View>
                    )
                    :
                    (
                        <NavigationContainer>
                            <Stack.Navigator>
                                {
                                    !isAuth ?
                                        (<>
                                            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                                            <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
                                        </>)
                                        :
                                        (
                                            <>
                                            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                                            <Stack.Screen name="Flappy" component={FlappyScreen} options={{headerShown: false}}/>
                                            <Stack.Screen name="User" component={UserScreen} options={{headerShown: false}}/>
                                            </>
                                        )
                                }
                            </Stack.Navigator>
                        </NavigationContainer>
                    )
            }
        </>

    );
}