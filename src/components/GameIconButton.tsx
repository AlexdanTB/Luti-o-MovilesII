import React from 'react'
import { ImageBackground, StyleSheet, TouchableOpacity} from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';

interface Props{
    icon: "controller-play" | "home" | "cog" | "chevron-left" | "camera" | "images" | "cross" | "log-out",
    onPress: ()=>void,
    sizeIcon?: number,
    sizeBtn?: number,
}

export const GameIconButton = ({icon, onPress, sizeIcon=35, sizeBtn=60}: Props) => {
  return (
    <TouchableOpacity style={{height:sizeBtn, width:sizeBtn}} onPress={onPress}>
        <ImageBackground style={styles.btni}
        source={require('../../assets/ui/btnc.png')}>
            <Entypo
            name={icon}
            size={sizeIcon}
            color="black"/>
        </ImageBackground>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
    btni: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        resizeMode: "stretch"
    }
})
