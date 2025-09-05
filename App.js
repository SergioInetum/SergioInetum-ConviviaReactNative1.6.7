import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
//import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack'; 
import Main from './src/components/Main';
import CrearCuenta from './src/components/CrearCuenta';
import IniciarSesion from './src/components/IniciarSesion';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import RecuperarPassword from './src/components/RecuperarPassword';
import VerificacionCuentaNueva from './src/components/VerificacionCuentaNueva';

const Stack = createStackNavigator();


export default function App() {
  return (
    //<Main/>
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen name="Main" component={Main} options={{ headerShown: false }} />
        <Stack.Screen name="CrearCuenta" component={CrearCuenta}  
        options={{ 
    title: 'Volver a Bienvenida', 
    headerBackTitle: 'Volver a Bienvenida',    // Cambia el texto junto a la flecha (solo iOS)
    headerShown: true,           
    headerTintColor: '#ACBF8A',  
    headerTitleStyle: {
      
      fontSize: 20,
      fontFamily: 'DMSerifDisplay_400Regular',
      color: '#ACBF8A',
      
    },
    gestureEnabled: true, 
    gestureDirection: 'horizontal', // gesto horizontal (volver)
     headerShadowVisible: false, // iOS y Android nuevos QUITA EL SEPARADOR QUE VIENE CON por DEFECTO
    headerStyle: { 
      backgroundColor: '#F5F4F2',
      elevation: 0, 
      height: 150,
      shadowOpacity: 0, 
      borderBottomWidth: 0, // Android antiguo
      
    },
  }} />
      <Stack.Screen name="IniciarSesion" component={IniciarSesion}
      options={{ 
    title: 'Volver a Bienvenida', 
    headerBackTitle: 'Volver a Bienvenida',    // Cambia el texto junto a la flecha (solo iOS)
    headerShown: true,           // Puedes poner false para ocultar el header completo
    headerTintColor: '#ACBF8A',  
    headerTitleStyle: {
      
      fontSize: 20,
      fontFamily: 'DMSerifDisplay_400Regular',
      color: '#ACBF8A',
      
    },
    gestureEnabled: true, 
    gestureDirection: 'horizontal', // gesto horizontal (volver)
     headerShadowVisible: false, // iOS y Android nuevos QUITA EL SEPARADOR QUE VIENE CON por DEFECTO
    headerStyle: { 
      backgroundColor: '#F5F4F2',
      elevation: 0, 
      height: 150,
      shadowOpacity: 0, 
      borderBottomWidth: 0, 
      
    },
  }}   />

   <Stack.Screen name="RecuperarPassword" component={RecuperarPassword}  
        options={{ 
    title: 'Volver a Iniciar sesión', 
    headerBackTitle: 'Volver a Iniciar sesión',    // Cambia el texto junto a la flecha (solo iOS)
    headerShown: true,           // Puedes poner false para ocultar el header completo
    headerTintColor: '#ACBF8A',  // Cambia el color de la flecha y el texto
    headerTitleStyle: {
      
      fontSize: 20,
      fontFamily: 'DMSerifDisplay_400Regular',
      color: '#ACBF8A',
      // O usa tus fuentes personalizadas aquí
    },
    gestureEnabled: true, // habilita gesto
    gestureDirection: 'horizontal', // gesto horizontal (volver)
     headerShadowVisible: false, // iOS y Android nuevos QUITA EL SEPARADOR QUE VIENE CON por DEFECTO
    headerStyle: { 
      backgroundColor: '#F5F4F2',
      elevation: 0, // Android
      height: 150,
      shadowOpacity: 0, // iOS
      borderBottomWidth: 0, // Android antiguo
      
    },
  }} />

  <Stack.Screen name="VerificacionCuentaNueva" component={VerificacionCuentaNueva}  
        options={{ 
    title: 'Volver a Crea tu cuenta', 
    headerBackTitle: 'Volver a Crea tu cuenta',    // Cambia el texto junto a la flecha (solo iOS)
    headerShown: true,           // Puedes poner false para ocultar el header completo
    headerTintColor: '#ACBF8A',  // Cambia el color de la flecha y el texto
    headerTitleStyle: {
      
      fontSize: 20,
      fontFamily: 'DMSerifDisplay_400Regular',
      color: '#ACBF8A',
      
    },
    gestureEnabled: true, // habilita gesto
    gestureDirection: 'horizontal', // gesto horizontal (volver)
     headerShadowVisible: false, // iOS y Android nuevos QUITA EL SEPARADOR QUE VIENE CON por DEFECTO
    headerStyle: { 
      backgroundColor: '#F5F4F2',
      elevation: 0, // Android
      height: 150,
      shadowOpacity: 0, // iOS
      borderBottomWidth: 0, // Android antiguo
      
    },
  }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


