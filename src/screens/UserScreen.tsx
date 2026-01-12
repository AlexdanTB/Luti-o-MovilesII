import React, { useState } from 'react'
import { Image, ImageBackground, Text, TouchableOpacity, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { useFonts } from 'expo-font'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { GameIconButton } from '../components/GameIconButton'
import { auth } from '../configs/firebaseConfig'
import { signOut } from '@firebase/auth'
import { UpdateUserComponent } from '../components/UpdateUserComponent'
import { Avatar } from '@kolking/react-native-avatar'

export const UserScreen = () => {
    const navigation = useNavigation();
    const [loaded, error] = useFonts({
        'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
    });

    //Función para cerrar sesión
    const handleSignOut = async () => {
        try {
            await signOut(auth);
            //Resetear todas las screens de navegacion
            navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }));
        } catch (error) {
            console.log(error);

        }
    }

    //Modal de actualización de datos
    const [showModalUser, setshowModalUser] = useState<boolean>(false)


    return (
        <>
            <View style={{ flex: 1 }}>
                <ImageBackground style={{ flex: 1 }}
                    source={require('../../assets/ui/bg0.png')}>
                    <View style={styles.usvw1}>
                        <Text style={styles.tit2}>Mi perfil</Text>
                        <TouchableOpacity style={styles.mvw1}
                            onPress={() => setshowModalUser(true)}>
                            <Avatar size={35} source={require('../../assets/ui/icon.png')}></Avatar>
                            <Text style={styles.coinnum}>alexd</Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <Text style={styles.titles}>Información de la cuenta</Text>
                    </View>
                    <View style={styles.vw2}></View>
                    <View>
                        <GameIconButton icon="log-out" onPress={handleSignOut}></GameIconButton>
                    </View>
                </ImageBackground>
            </View>
                <UpdateUserComponent visible={showModalUser} hideModal={() => setshowModalUser(false)}></UpdateUserComponent>
        </>
    )
}
