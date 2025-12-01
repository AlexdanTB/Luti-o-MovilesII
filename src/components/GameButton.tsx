import React from 'react'
import { ImageBackground, StyleSheet, Text, TouchableOpacity } from 'react-native'

export const GameButton = ({onPress}: any) => {
    return (
        <TouchableOpacity style={styles.btnp}
        onPress={onPress}>
            <ImageBackground style={styles.bi}
                source={require('../../assets/ui/btn0.png')}
                imageStyle={styles.btnimg}>
                <Text>Iniciar</Text>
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
    }
});
