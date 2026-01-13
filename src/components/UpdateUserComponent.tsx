import { Avatar } from '@kolking/react-native-avatar'
import React, { useEffect, useState } from 'react'
import { Modal, Text, TextInput, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameIconButton } from './GameIconButton'
import { GameButton } from './GameButton'


interface User {
    nick: string,
    photo: string,
}

interface Props {
    visible: boolean,
    hideModal: () => void,
    user : User;
    onSave: (user: User) => void
}

export const UpdateUserComponent = ({ visible, hideModal, user, onSave }: Props) => {
    const [formEdit, setformEdit] = useState<User>(user)
    console.log("usestate init", formEdit);
    

    const handleInputChange = (key: string, value: string)=>{
        setformEdit({...formEdit, [key]: value})
    }


    const handleUpdate = ()=>{
        onSave(formEdit)
    }

    useEffect(()=>{
        console.log("useeffect", user);        
        setformEdit(user)
    },[user])
    return (
        <Modal onDismiss={hideModal} visible={visible} transparent={true}>
            <View style={styles.modalUser}>
                <GameIconButton icon='cross' onPress={hideModal} sizeIcon={25} sizeBtn={40}/>
                <Avatar size={100} source={require('../../assets/ui/icon.png')}></Avatar>
                <View style={{gap:15, alignItems:"center"}}>
                    <Text>Cambiar foto de perfil</Text>
                    <View style={{ flexDirection: 'row', gap: 15 }}>
                        <GameIconButton icon='camera' sizeBtn={55} sizeIcon={28} onPress={() => { }} />
                        <GameIconButton icon='images' sizeBtn={55} sizeIcon={28} onPress={() => { }} />
                    </View>
                    <Text>Cambiar nick</Text>
                    <TextInput style={styles.txtInput}
                    value={formEdit.nick}
                    onChangeText={(value)=>handleInputChange("nick", value)}/>
                    <GameButton txt='Actualizar' onPress={handleUpdate}/>
                </View>

            </View>
        </Modal>
    )
}
