import React, { useState } from 'react';
import { StyleSheet, Text, View, Dimensions, ActivityIndicator, TouchableOpacity, TextInput, Keyboard, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { moderateScale, verticalScale } from 'react-native-size-matters';



const CrearCuenta = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [checkedPolitica, setCheckedPolitica] = useState(false);
  const [checkedCookies, setCheckedCookies] = useState(false);

  const navigation = useNavigation();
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
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          <Text style={styles.titulo}>Crea tu cuenta</Text>
          <Text style={styles.subtitulo}>¿Quieres empezar tu experiencia con Convivia?</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.labelcorreo}>Correo electrónico</Text>
            <TextInput
              style={styles.input}
              placeholder="usuario@dominio"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={validateEmail}
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
            <Text style={styles.subTextEmail}>
              La dirección ingresada debe contar con un formato estándar (por ejemplo, usuario@dominio.com).
            </Text>

            {/* Checkbox Política de privacidad */}
            <View style={styles.checkboxContainer}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => setCheckedPolitica(!checkedPolitica)}
              >
                {checkedPolitica && <Ionicons name="checkmark" size={moderateScale(18)} color="#ACBF8A" />}
              </TouchableOpacity>
              <Text style={styles.politicaText}>Política de privacidad</Text>
            </View>

            {/* Checkbox Cookies */}
            <View style={styles.checkboxContainer}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => setCheckedCookies(!checkedCookies)}
              >
                {checkedCookies && <Ionicons name="checkmark" size={moderateScale(18)} color="#ACBF8A" />}
              </TouchableOpacity>
              <Text style={styles.politicaText}>Cookies</Text>
            </View>

            <TouchableOpacity
              style={[
                styles.botonIngresarMail,
                { backgroundColor: isValidEmail && checkedPolitica && checkedCookies ? '#E6ECDC' : '#ccc' },
              ]}
              disabled={!(isValidEmail && checkedPolitica && checkedCookies)}
              onPress={() => navigation.navigate('VerificacionCuentaNueva')}
            >
              <Text style={styles.textoBotonIngresarMail}>Enviar código</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: hp('7%'),
    paddingHorizontal: wp('5%'),
    borderRadius: moderateScale(25),
  },
  titulo: {
    fontSize: moderateScale(45),
    color: '#6B705C',
    fontFamily: 'DMSerifDisplay_400Regular',
  },
  subtitulo: {
    fontSize: moderateScale(12),
    color: '#4B4741',
    marginVertical: verticalScale(8),
    fontFamily: 'Montserrat_400Regular',
    marginBottom: hp('2%'),
    textAlign: 'center',
    width: wp('80%'),
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
  labelcorreo: {
    fontSize: moderateScale(14),
    marginBottom: verticalScale(2),
    alignSelf: 'flex-start',
    fontFamily: 'Montserrat_400Regular',
    color: '#4B4741',
    marginLeft: wp('5%'),
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: moderateScale(10),
    paddingHorizontal: wp('3%'),
    paddingVertical: verticalScale(8),
    fontSize: moderateScale(15),
    marginBottom: verticalScale(5),
    backgroundColor: '#F5F4F2',
    fontFamily: 'Montserrat_400Regular',
    width: wp('80%'),
  },
  subTextEmail: {
    fontFamily: 'Montserrat_400Regular',
    color: '#4B4741',
    fontSize: moderateScale(11),
    marginBottom: verticalScale(15),
    width: wp('80%'),
    textAlign: 'left',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(10),
    width: wp('80%'),
  },
  checkbox: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderWidth: 1,
    borderColor: '#4B4741',
    borderRadius: moderateScale(4),
    marginRight: wp('2%'),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  politicaText: {
    color: '#4B4741',
    fontFamily: 'Montserrat_400Regular',
    fontSize: moderateScale(11),
  },
  botonIngresarMail: {
    paddingVertical: verticalScale(10),
    borderRadius: wp('10%'),
    width: wp('70%'),
    alignSelf: 'center',
    marginTop: hp('2%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  textoBotonIngresarMail: {
    color: '#4B4741',
    fontSize: moderateScale(15),
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
    padding: verticalScale(3),
  },
  errorText: {
    color: 'red',
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
    fontFamily: 'Montserrat_400Regular',
  },
});

export default CrearCuenta;
