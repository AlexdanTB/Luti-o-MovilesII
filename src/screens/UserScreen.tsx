import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { useFonts } from 'expo-font'
import { useNavigation } from '@react-navigation/native'
import { GameIconButton } from '../components/GameIconButton'

export const UserScreen = () => {
    const navigation = useNavigation();
    const [loaded, error] = useFonts({
        'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
    });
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
                    <GameIconButton icon="log-out" onPress={()=>{}}></GameIconButton>
                </View>

            </ImageBackground>
        </View>
    )
}
