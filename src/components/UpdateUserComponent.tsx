import { Avatar } from '@kolking/react-native-avatar'
import React, { useEffect, useState } from 'react'
import { Modal, Text, TextInput, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameIconButton } from './GameIconButton'
import { GameButton } from './GameButton'
import * as ImagePicker from 'expo-image-picker'


interface User {
    nick: string,
    photo: string,
    phone: string
}

interface Props {
    visible: boolean,
    hideModal: () => void,
    user: User;
    onUpdate: (user: User) => void
}

export const UpdateUserComponent = ({ visible, hideModal, user, onUpdate }: Props) => {
    const [formEdit, setformEdit] = useState<User>(user)
    console.log("usestate component: ", formEdit);


    const handleInputChange = (key: string, value: string) => {
        setformEdit({ ...formEdit, [key]: value })
    }

    //Función para abrir cámara y tomar foto
    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('Se requieren permisos para usar la cámara');
            return;
        }

        let result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5
        })
        if (!result.canceled) {
            setformEdit({ ...formEdit, "photo": result.assets[0].uri })
        }
    }



    //Función para seleccinar imagen desde el dispositivo
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: "images",
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5
        });

        if (!result.canceled) {
            setformEdit({ ...formEdit, "photo": result.assets[0].uri })
        }
    }


    const handleUpdate = () => {
        onUpdate(formEdit)
    }

    useEffect(() => {
        console.log("useeffect", user);
        setformEdit(user)
    }, [user])
    return (
        <Modal onDismiss={hideModal} visible={visible} transparent={true}>
            <View style={styles.modalUser}>
                <GameIconButton icon='cross' onPress={hideModal} sizeIcon={25} sizeBtn={40} />
                <Avatar size={100} source={{ uri: formEdit.photo }}></Avatar>
                <View style={{ gap: 15, alignItems: "center" }}>
                    <Text>Cambiar foto de perfil</Text>
                    <View style={{ flexDirection: 'row', gap: 15 }}>
                        <GameIconButton icon='camera' sizeBtn={55} sizeIcon={28} onPress={takePhoto} />
                        <GameIconButton icon='images' sizeBtn={55} sizeIcon={28} onPress={pickImage} />
                    </View>
                    <Text>Cambiar nick</Text>
                    <TextInput style={styles.txtInput}
                        value={formEdit.nick}
                        onChangeText={(value) => handleInputChange("nick", value)} />
                    <Text>Cambiar número de teléfono</Text>
                    <TextInput style={[styles.txtInput, { width: 150}]}
                        placeholder='Ingresa tu número de teléfono'
                        onChangeText={(value) => handleInputChange("phone", value)}
                        value={formEdit.phone}
                        keyboardType='numeric' />
                    <GameButton txt='Actualizar' onPress={handleUpdate} />
                    
                </View>

            </View>
        </Modal>
    )
}
