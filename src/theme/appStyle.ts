import { useFonts } from "expo-font";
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
        color: "rgb(255, 253, 245)",
        fontSize: 22,
        fontWeight: "500",
        textShadowColor: "#103462ff",
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3
    },
    subt: {
        textAlign: "center",
        fontSize: 15,
        fontWeight: "bold"
    },
    txtInput: {
        width: 250,
        backgroundColor: "#f5f5f5ff",
        paddingVertical: 10,
        paddingHorizontal: 15,
        margin: 5,
        borderRadius: 7,
        borderBottomColor: "#1E2B3D",
        borderBottomWidth: 4,
        elevation: 10,
        shadowRadius: 22
    },
    vw2: {
        padding: 12,
        borderWidth: 0.5,
        borderColor: "#0b489eff",
        backgroundColor: "#ffffff2f",
        borderRadius: 10
    },
    logo: {
        width: "90%",
        resizeMode: "center",
        marginEnd: 20
    },
    luti0: {
        height: "60%",
        resizeMode: "center"
    },
    coinvw: {
        position: 'absolute',
        left: 25,
        top: 25,
        padding: 7,
        borderWidth: 1,
        borderColor: "#83f9ffff",
        backgroundColor: "#ffffffa7",
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 7
    },
    coinnum: {
        fontFamily: "MouseMemoirs",
        fontSize: 28,
        letterSpacing: 1.5,
        color: "#1E2B3D",
    },
    coinimg: {
        height: 35,
        width: 35,
        resizeMode: "contain"
    },
    mvw1: {
        padding: 7,
        borderWidth: 1,
        borderColor: "#83f9ffff",
        backgroundColor: "#ffffffa7",
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 7
    },
    usvw1: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        margin: 10,
        alignItems: "center"
    },
    tit2: {
        fontFamily: "MouseMemoirs",
        color: "#fdfaecff",
        fontSize: 35,
        textShadowColor: "#103462ff",
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 5,
    },
    modalUser: {
        padding: 25,
        borderWidth: 1.2,
        borderColor: "#65dbfcff",
        backgroundColor: "#fffffff4",
        borderRadius: 10,
        gap: 15,
        minWidth: "80%",
        alignSelf: "center",
        position: "absolute",
        top: 50
    },
    tit3: {
        fontSize: 25,
        fontFamily: "MouseMemoirs",
        color: "#fefde8",
        textShadowColor: "#103462ff",
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3
    },
    tit3b: {
        fontSize: 25,
        fontFamily: "MouseMemoirs",
        color: "#1e3276"
    },
    ubs: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: 250,
        borderBottomColor: "#1d125bd0",
        borderBottomWidth: 0.5,
        padding:8,
        marginVertical:3
    }
});