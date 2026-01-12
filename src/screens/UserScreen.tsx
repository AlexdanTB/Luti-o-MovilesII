import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { useFonts } from 'expo-font'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { GameIconButton } from '../components/GameIconButton'
import { auth } from '../configs/firebaseConfig'
import { signOut } from '@firebase/auth'

export const UserScreen = () => {
    const navigation = useNavigation();
    const [loaded, error] = useFonts({
        'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
    });

    //Función para cerrar sesión
    const handleSignOut = async ()=>{
        try {
            await signOut(auth);
            //Resetear todas las screens de navegacion
            navigation.dispatch(CommonActions.reset({index:0, routes:[{name: 'Login'}]}));
        } catch (error) {
            console.log(error);
            
        }
    }
    return (
        <View style={{ flex: 1 }}>
            <ImageBackground style={{ flex: 1 }}
                source={require('../../assets/ui/bg0.png')}>
                <View style={styles.usvw1}>
                    <Text style={styles.tit2}>Mi perfil</Text>
                    <View style={styles.mvw1}>
                        <Image style={styles.coinimg}
                        source={require('../../assets/ui/icon.png')}/>
                        <Text style={styles.coinnum}>alexd</Text>
                    </View>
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
    )
}
