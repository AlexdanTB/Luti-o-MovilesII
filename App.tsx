import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { MyStack } from './src/navigations/StackNavigator';

export default function App() {
  return (
    <MyStack></MyStack>
  );
}
