import React from 'react'
import { ImageBackground, StyleSheet, TouchableOpacity} from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';


interface Props{
    icon: "controller-play" | "home" | "cog" | "log-out",
    onPress: ()=>void
}

export const GameIconButton = ({icon, onPress}: Props) => {
    const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
        <ImageBackground style={styles.btni}
        source={require('../../assets/ui/btnc.png')}>
            <Entypo
            name={icon}
            size={35}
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
    },
    btn:{
        height:60,
        width:60
    }
})
