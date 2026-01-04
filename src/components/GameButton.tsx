import { useFonts } from 'expo-font'
import React from 'react'
import { ImageBackground, StyleSheet, Text, TouchableOpacity } from 'react-native'

interface Props{
    onPress: ()=> void,
    txt: string
}

export const GameButton = ({onPress, txt}: Props) => {

const [loaded, error] = useFonts({
    'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
});

    return (
        <TouchableOpacity style={styles.btnp}
        onPress={onPress}>
            <ImageBackground style={styles.bi}
                source={require('../../assets/ui/btn0.png')}
                imageStyle={styles.btnimg}>
                <Text style={styles.txt}>{txt}</Text>
            </ImageBackground>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    btnp: {
        width: 120,
        height: 60,
        borderRadius: 15,
        overflow: 'hidden'
    },
    bi: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    btnimg: {
        resizeMode: 'stretch',
        borderRadius: 15
    },
    txt:{
        fontFamily:"MouseMemoirs",
        fontSize:25,
        textAlign:"center",
        letterSpacing:1.5
    }
});
