import { Avatar } from '@kolking/react-native-avatar'
import React from 'react'
import { Modal, View } from 'react-native'
import { styles } from '../theme/appStyle'
import { GameIconButton } from './GameIconButton'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

interface Props {
    visible: boolean,
    hideModal: () => void
}

export const UpdateUserComponent = ({ visible, hideModal }: Props) => {
    return (
            <Modal onDismiss={hideModal} visible={visible} transparent={true}>
            <View style={styles.modalUser}>
                <GameIconButton icon='cross' onPress={hideModal} sizeIcon={25} sizeBtn={40} />
                <Avatar size={100} source={require('../../assets/ui/icon.png')}></Avatar>
                <View style={{flexDirection:'row'}}>
                    <GameIconButton icon='camera' onPress={() => { }} />
                    <GameIconButton icon='images' onPress={() => { }} />
                </View>
            </View>
        </Modal>
      
    )
}
