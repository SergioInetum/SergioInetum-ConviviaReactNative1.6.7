import React from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

const Main = () => {
  const navigation = useNavigation();

  const [fontsLoaded] = useFonts({
    DMSerifDisplay_400Regular,
    Montserrat_400Regular,
    Montserrat_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={[styles.loadingContainer]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>¡Hola!</Text>
      <Text style={styles.subtitulo}>Bienvenido a Convivia</Text>

      <View style={styles.bloqueTexto}>
        <Text style={styles.parrafo}>
          Organiza, colabora y cumple tus metas junto a tus compañeros.{'\n'}
          ¡Aquí la productividad es compartida y las ideas fluyen en sintonía!
        </Text>
      </View>

      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.logoContainer}>
        <Text style={styles.tituloLogo}>Convivia</Text>
        <Text style={styles.esloganLogo}>JUNTOS, SIN ENREDOS</Text>
      </View>

      <TouchableOpacity style={styles.botonCrearCuenta} onPress={() => navigation.navigate('CrearCuenta')}>
        <Text style={styles.textoBoton}>Crea una cuenta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonIniciarSesion} onPress={() => navigation.navigate('IniciarSesion')}>
        <Text style={styles.textoBoton}>Inicia sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: hp('8%'),
    paddingHorizontal: wp('5%'),
  },
  titulo: {
    fontSize: moderateScale(48),
    color: '#6B705C',
    fontFamily: 'DMSerifDisplay_400Regular',
  },
  subtitulo: {
    fontSize: moderateScale(14),
    color: '#ACBF8A',
    fontFamily: 'Montserrat_700Bold',
    marginTop: hp('1%'),
  },
  bloqueTexto: {
    marginTop: hp('1%'),
    alignItems: 'center',
  },
  parrafo: {
    fontSize: moderateScale(13),
    color: '#333',
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
    width: wp('80%'),
  },
  logo: {
    width: wp('60%'),
    height: wp('60%'),
    marginTop: hp('4%'),
  },
  logoContainer: {
    width: wp('80%'),         
    alignItems: 'center',     
    marginTop: hp('2%'),
  },
  tituloLogo: {
    fontSize: moderateScale(40),
    color: '#ACBF8A',
    fontFamily: 'DMSerifDisplay_400Regular',
    textAlign: 'center',
    letterSpacing: 3,
    width: '100%',            
  },
  esloganLogo: {
    fontSize: moderateScale(15),
    fontFamily: 'Montserrat_400Regular',
    textAlign: 'center',
    width: '100%',            
    marginTop: -hp('1%'),
    letterSpacing: 1,
  },
  botonCrearCuenta: {
    backgroundColor: '#F5F4F2',
    paddingVertical: verticalScale(8),
    borderRadius: wp('10%'),
    width: wp('80%'),
    marginTop: hp('4%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  botonIniciarSesion: {
    backgroundColor: '#E6ECDC',
    paddingVertical: verticalScale(8),
    borderRadius: wp('10%'),
    width: wp('80%'),
    marginTop: hp('3%'),
    marginBottom: hp('5%'), 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  textoBoton: {
    color: '#4B4741',
    fontSize: moderateScale(14),
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
  },
});

export default Main;
