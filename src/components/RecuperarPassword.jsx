import React, { useState } from 'react';
import { StyleSheet, Text, View, Keyboard, Dimensions, ActivityIndicator, TouchableOpacity, TextInput, TouchableWithoutFeedback } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const RecuperarPassword = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const [fontsLoaded] = useFonts({
    DMSerifDisplay_400Regular,
    Montserrat_400Regular,
    Montserrat_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(text)) {
      setEmailError('Por favor, introduce un correo válido');
    } else {
      setEmailError('');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Recuperar contraseña</Text>
        <Text style={styles.subtitulo}>¿Has olvidado tu contraseña?</Text>

        <View style={styles.containerBloque}>
          <Text style={styles.labelcorreo}>Correo electrónico</Text>
          <TextInput
            style={[styles.input, { width: wp('80%') }]}
            placeholder="usuario@dominio"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={validateEmail}
          />
          {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          <Text style={styles.subTextEmail}>
            Ingresa tu dirección de correo electrónico y te enviaremos un enlace para que puedas crear una nueva contraseña de forma segura.{'\n'}{'\n'}
            La dirección ingresada debe contar con un formato estándar (por ejemplo, usuario@dominio.com).
          </Text>
          <TouchableOpacity
            style={[
              styles.botonRecuperarPassword,
              { backgroundColor: isValidEmail ? '#E6ECDC' : '#ccc' }
            ]}
            disabled={!isValidEmail}
          >
            <Text style={styles.textoRecuperarPassword}>Enviar correo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: hp('5%'),
    paddingHorizontal: wp('5%'),
  },
  containerBloque: {
  width: wp('85%'),
  alignItems: 'flex-start', // todo alineado a la izquierda
  marginTop: hp('5%'),
},
  titulo: {
    fontSize: wp('10%'),
    color: '#6B705C',
    fontFamily: 'DMSerifDisplay_400Regular',
    textAlign: 'center',
    lineHeight: wp('12%'),
  },
  subtitulo: {
    fontSize: wp('3%'),
    color: '#4B4741',
    marginVertical: hp('1%'),
    fontFamily: 'Montserrat_400Regular',
  },
  labelcorreo: {
    fontSize: wp('3.5%'),
    alignSelf: 'flex-start',
    marginBottom: hp('0.1%'),
    color: '#4B4741',
    fontFamily: 'Montserrat_400Regular',
  },
  input: {
  width: '100%',             // ocupa todo el ancho del bloque
  borderWidth: 1,
  borderColor: '#CCC',
  borderRadius: 10,
  paddingHorizontal: wp('3%'),
  paddingVertical: hp('1.5%'),
  fontSize: wp('4%'),
  marginBottom: hp('1%'),
  backgroundColor: '#F5F4F2',
  fontFamily: 'Montserrat_400Regular',
},
  subTextEmail: {
    fontFamily: 'Montserrat_400Regular',
    color: '#4B4741',
    fontSize: wp('3%'),
    textAlign: 'justify',
    width: wp('80%'),
    marginTop: hp('1%'),
  },
  botonRecuperarPassword: {
    paddingVertical: hp('1.5%'),
    borderRadius: 25,
    width: wp('80%'),
    alignSelf: 'center',
    marginTop: hp('3%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  textoRecuperarPassword: {
    color: '#4B4741',
    fontSize: wp('4%'),
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
  },
  errorText: {
    color: 'red',
    fontSize: wp('3.5%'),
    marginTop: hp('0.5%'),
    fontFamily: 'Montserrat_400Regular',
  },
});

export default RecuperarPassword;
