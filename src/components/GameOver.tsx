import { useFonts } from 'expo-font'
import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';

interface Props {
    onPress: () => void,
    score: number,
    bestScore: number
}

export const GameOver = ({ onPress, score, bestScore }: Props) => {

    const navigation = useNavigation();
    const [loaded, error] = useFonts({
        'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
    });


    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.tit1}>¡Perdiste!</Text>
            </View>
            <View style={{ alignItems: "center" }}>
                <Text>Puntuación: {score}</Text>
                <Text>Mejor puntaje: {score}</Text>
            </View>
            <View style={styles.vwc}>
                <Image style={styles.coin}
                    source={require('../../assets/ui/coin.png')} />
                <Text style={styles.tit1}>+ {score}</Text>
            </View>
            <View style={styles.vwbtns}>
                <TouchableOpacity style={styles.btn} onPress={onPress}>
                    <ImageBackground style={styles.btni}
                        source={require('../../assets/ui/btnc.png')}>
                        <Entypo name="controller-play" size={35} color="black" />
                    </ImageBackground>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
                    <ImageBackground style={styles.btni}
                        source={require('../../assets/ui/btnc.png')}>
                        <Entypo name="home" size={35} color="black" />
                    </ImageBackground>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 25,
        borderWidth: 1.2,
        borderColor: "#65dbfcff",
        backgroundColor: "#ffffffdc",
        borderRadius: 10,
        gap: 20
    },
    vwc: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 5
    },
    vwbtns: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 50
    },
    tit1: {
        fontFamily: "MouseMemoirs",
        fontSize: 30,
        textAlign: "center",
        letterSpacing: 1.5
    },
    coin: {
        height: 40,
        width: 40,
        resizeMode: "stretch"
    },
    btn: {
        height: 60,
        width: 60
    },
    btni: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        resizeMode: "stretch"
    }

});