import React from 'react'
import { ImageBackground, StyleSheet, TouchableOpacity} from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';


interface Props{
    icon: "controller-play" | "home" | "cog" | "log-out" | "camera" | "images" | "cross",
    onPress: ()=>void,
    sizeIcon?: number,
    sizeBtn?: number,
}

export const GameIconButton = ({icon, onPress, sizeIcon=35, sizeBtn=60}: Props) => {
    const navigation = useNavigation();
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
