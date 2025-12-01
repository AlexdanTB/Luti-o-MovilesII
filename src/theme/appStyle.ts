import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        paddingVertical:10,
        gap:10
    },
    titles:{
        fontSize:20,
        fontWeight:"bold"
    },
    subt:{
        textAlign:"center",
        fontSize:15,
        fontWeight:"bold"
    },
    btnp:{
        width: 120,
    height: 60,
    borderRadius: 15,
    overflow: 'hidden', // importante para que el fondo respete bordes redondeados
    },
    bi:{
        flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    },
    btnimg:{
        resizeMode: 'stretch', // o 'cover' según el diseño
    borderRadius: 15,
    }
});