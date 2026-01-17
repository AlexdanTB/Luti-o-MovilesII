import React, { useEffect, useState } from 'react'
import { FlatList, Image, ImageBackground, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { useFonts } from 'expo-font'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { GameIconButton } from '../components/GameIconButton'
import { auth, dbRealtime, storage } from '../configs/firebaseConfig'
import firebase, { signOut, updatePhoneNumber, updateProfile } from '@firebase/auth'
import { UpdateUserComponent } from '../components/UpdateUserComponent'
import { Avatar } from '@kolking/react-native-avatar'
import { getDownloadURL, ref as refStorage, uploadBytes } from 'firebase/storage'
import { onValue, ref, set as setDB} from 'firebase/database'
import { useUserStore } from '../store/useUserStore'



interface User {
    nick: string,
    photo: string,
    phone: string
}

interface UserBestScore {
    uid: string,
    nick: string,
    score: number
}

export const UserScreen = () => {

    const updateScore = useUserStore.getState().updateScore;
    const navigation = useNavigation();
    const [loaded, error] = useFonts({
        'MouseMemoirs': require('../../assets/fonts/MouseMemoirs-Regular.ttf'),
    });


    //useState para establecer la interfaz del usuario autenticado
    const [userAuth, setUserAuth] = useState<firebase.User | null>(null)

    //useState para trabajr con los datos de usuario
    const [user, setuser] = useState<User>({
        nick: "",
        photo: "",
        phone: ""
    })

    //Estado de los mejores puntajes
    const [listBestScores, setlistBestScores] = useState<UserBestScore[]>([])

    useEffect(() => {
        const unsuscribe = auth.onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUserAuth(currentUser);
                setuser({
                    nick: currentUser?.displayName ?? "",
                    photo: currentUser?.photoURL ?? "",
                    phone: currentUser?.phoneNumber ?? ""
                })
            }
        })
        getBestScores();
        return unsuscribe;
    }, [])


    //Función para cerrar sesión
    const handleSignOut = async () => {
        try {
            await signOut(auth);
            //Resetear todas las screens de navegacion
            navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }));
        } catch (error) {
            console.log(error);

        }
    }

    //Modal de actualización de datos
    const [showModalUser, setshowModalUser] = useState<boolean>(false)

    //Función para subir imagen a Firebase Storage
    const uploadImage = async (uri: string) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        const fileRef = refStorage(storage, `avatars/${userAuth?.uid}`);
        console.log('refStorage: ', `avatars/${userAuth?.uid}`);
        await uploadBytes(fileRef, blob);
        return await getDownloadURL(fileRef);
    }

    const handleUpdateUser = async (userNew: User) => {
        let photoURL = userAuth?.photoURL;
        if (userNew.photo !== userAuth?.photoURL) {
            photoURL = await uploadImage(userNew.photo)
            console.log("Imagen subida");
        }
        setuser(userNew)
        await updateProfile(userAuth!, {
            displayName: userNew.nick,
            photoURL: photoURL
        })
        const dbRef = ref(dbRealtime, `/users/${userAuth?.uid}/phone`);
        await setDB(dbRef, userNew.phone)
    }

    const getBestScores = async () => {
        const dbRef = ref(dbRealtime, "scores/flappy")
        await onValue(dbRef, (snapshot) => {
            const data = snapshot.val();
            const getKeys = Object.keys(data);
            console.log('getKeys: ' + getKeys);
            const listUsers: UserBestScore[] = [];
            getKeys.forEach((key) => {
                const value = { ...data[key], id: key }
                listUsers.push(value);
            })
            setlistBestScores(listUsers)


        })
    }


    return (
        <>
            <View style={{ flex: 1 }}>
                <ImageBackground style={{ flex: 1 }}
                    source={require('../../assets/ui/bg0.png')}>
                    <View style={styles.usvw1}>
                        <View style={{ gap: 10, flexDirection: "row", alignItems: "center" }}>
                            <GameIconButton icon='chevron-left' sizeBtn={30} sizeIcon={26} onPress={() => navigation.goBack()} />
                            <Text style={styles.tit2}>Mi perfil</Text>
                        </View>

                        <TouchableOpacity style={styles.mvw1}
                            onPress={() => setshowModalUser(true)}>
                            {user.photo ?
                                (<Avatar size={35} source={{ uri: user.photo }}></Avatar>)
                                :
                                (<Avatar size={35} source={require('../../assets/ui/icon.png')}></Avatar>)}

                            <Text style={styles.coinnum}>{user.nick}</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ alignItems: "center", gap: 10 }}>
                        <View>
                            <Text style={styles.titles}>Información de la cuenta</Text>
                        </View>
                        <View style={styles.vw2}>
                            <Text style={styles.subt}>Correo electrónico</Text>
                            <TextInput style={styles.txtInput}
                                value={userAuth?.email!}
                                editable={false} />
                            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, marginTop: 10 }}>
                                <Text style={styles.tit3}>Cerrar sesión</Text>
                                <GameIconButton icon='log-out'
                                    sizeBtn={45}
                                    sizeIcon={25}
                                    onPress={handleSignOut} />
                            </View>


                        </View>
                        <Text style={styles.titles}>Puntuación</Text>
                        <View style={styles.vw2}>
                            <FlatList style={{ maxHeight: "65%" }}
                                data={listBestScores.sort((a, b) => b.score - a.score)}
                                renderItem={({ item, index }) => (
                                    <View style={styles.ubs}>
                                        <Text style={styles.tit3}>{index + 1}</Text>
                                        <Text style={styles.tit3b}>{item.nick}</Text>
                                        <Text style={styles.tit3b}>{item.score}</Text>
                                    </View>
                                )} />
                        </View>
                    </View>

                </ImageBackground>
            </View>
            <UpdateUserComponent visible={showModalUser} hideModal={() => setshowModalUser(false)} user={user} onUpdate={handleUpdateUser}></UpdateUserComponent>
        </>
    )
}
