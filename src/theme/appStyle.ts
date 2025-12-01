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
        fontSize: 20,
        fontWeight: "bold"
    },
    subt: {
        textAlign: "center",
        fontSize: 15,
        fontWeight: "bold"
    },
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
    vw2:{padding:12,
        borderWidth:0.5,
        borderColor: "#0b489eff",
        backgroundColor:"#ffffff2f",
        borderRadius:10
    }
});