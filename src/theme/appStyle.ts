import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 10,
        gap: 10
    },
    titles: {
        color:"#fdfaecff",
        fontSize: 25,
        fontWeight: "bold",
        textShadowColor:"#103462ff",
        textShadowOffset:{width:1, height: 2},
        textShadowRadius:5
    },
    subt: {
        textAlign: "center",
        fontSize: 15,
        fontWeight: "bold"
    },
    txtInput:{
        width:250,
        backgroundColor:"#f5f5f5ff",
        paddingVertical: 10,
        paddingHorizontal: 15,
        margin:5,
        borderRadius:7,
        borderBottomColor:"#1E2B3D",
        borderBottomWidth:4,
        elevation:10,
        shadowRadius:22
    },
    vw2:{
        padding:12,
        borderWidth:0.5,
        borderColor: "#0b489eff",
        backgroundColor:"#ffffffdc",
        borderRadius:10
    },
    logo:{
        width:"90%",
        resizeMode:"center",
        marginEnd:20
    },
    luti0:{
        height:"60%",
        resizeMode:"center"
    }
});