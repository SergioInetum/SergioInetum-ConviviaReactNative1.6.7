import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Keyboard, Dimensions, ActivityIndicator, Modal, ScrollView, TouchableOpacity, TextInput, TouchableWithoutFeedback, Image  } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window'); 

//ESTA NO ES RESPONSIVE DA DESAJUSTES

const VerificacionCuentaNueva = () => {

  const navigation = useNavigation();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); 
  const [password2, setPassword2] = useState('');
  const [showPassword2, setShowPassword2] = useState(false);
  const [codigo, setCodigo] = useState('');
  const [errorMatch, setErrorMatch] = useState('');
  const [contador, setContador] = useState(60);
  const [activo, setActivo] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTipo, setModalTipo] = useState('exito', 'fail', 'reenviar'); 
  


  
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

  useEffect(() => {
   if (contador === 0) {
    setActivo(true); // habilita cuando llegue a 0
    return;
  }
  
   const timer = setInterval(() => {
    setContador((prev) => prev - 1);
   }, 1000);

   return () => clearInterval(timer); 
}, [contador]);


  const handleChange = (text) => {
    // Eliminar cualquier carácter que no sea número
    const numeros = text.replace(/\D/g, '').slice(0, 6); // Solo 6 dígitos
    setCodigo(numeros);
  };

  // Formato tipo 0-0-0-0-0-0
  const formateado = codigo.split('').join('-');


   return(

<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
  <KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
>
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
<View style={styles.container}>
          <Text style={styles.titulo}>Verificación</Text>
          <Text style={styles.subtitulo}>¡Ya estás a punto de poder utilizar la aplicación de Convivia!</Text>

    <Text style={styles.labelCodigo}>Código de verificación</Text>
    <TextInput
            style={[styles.input, { width: width * 0.8 }]}
            placeholder="0-0-0-0-0-0"
            keyboardType="numeric"  
            autoCorrect={false}            
            value={formateado}                 
            onChangeText={handleChange}
            fontSize={14}
            paddingVertical={10}
            maxLength={11} // 6 números + 5 guiones
        
        
          />
    
<TouchableOpacity
  disabled={!activo} // desactivado mientras no esté activo
  onPress={() => {
    
    setContador(60); // reinicia contador
    setActivo(false); // vuelve a desactivar
    setModalVisible(true);
    setModalTipo('reenviar');//entrara en el else de mas abajo en el Modal
  
  }}
>
  <Text
    style={[
      styles.enviarCodigoNuevo,
      !activo && { color: 'gray', textDecorationLine: 'line-through' }
    ]}
  >Enviar código de nuevo
  </Text>

</TouchableOpacity>

    <Text style={styles.contador}>{contador}s</Text>

     <View style={styles.containerPassword}>
          <Text style={styles.labelpassword}>Contraseña</Text>
          <View style={styles.inputPasswordContainer}>
           <TextInput
             style={[styles.inputpassword2, ]}
             placeholder="••••••••"
             secureTextEntry={!showPassword}
             paddingHorizontal={5}
             autoCorrect={false}               
             value={password}
             maxLength={8} //limikto a 8 mejor la password asi se evita erres anuqe el boton iene que la pass debe tener lenght a 8
             onChangeText={setPassword}
             fontSize={14}
             
             paddingVertical={10}
             
             //keyboardType="number-pad" ste es solo numerico no lo necesito me confundi
           />
     
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIconButton}>
               <Ionicons
                 name={showPassword ? 'eye-off' : 'eye'} 
                 size={23}
                 color="#ACBF8A"
                 
               />
             </TouchableOpacity>
          </View>
      </View>
    
    <Text style={styles.labelpasswordReq}>La contraseña requiere al menos 8 símbolos, incluyendo como mínimo un número.</Text>
     
    <View style={styles.containerPassword}>
          <Text style={styles.labelpassword}>Confirma la Contraseña</Text>
          <View style={styles.inputPasswordContainer}>
           <TextInput
             style={[styles.inputpassword, ]}
             placeholder="••••••••"
             secureTextEntry={!showPassword2}
             paddingHorizontal={5}
             autoCorrect={false}               
             value={password2}
             maxLength={8}
              
             onChangeText={(text) => {
                 setPassword2(text);
                   if (password !== text) {
                   setErrorMatch('Las contraseñas no coinciden');
                    } else {
                     setErrorMatch('');
                        }
                    }}
             fontSize={14}
             
             paddingVertical={10}
             
             //keyboardType="number-pad" ste es solo numerico no lo necesito me confundi :(
           />
     
            <TouchableOpacity onPress={() => setShowPassword2(!showPassword2)} style={styles.eyeIconButton}>
               <Ionicons
                 name={showPassword2 ? 'eye-off' : 'eye'}
                 size={23}
                 color="#ACBF8A"
                 
               />
             </TouchableOpacity>
          </View>
      </View>


<TouchableOpacity
  style={[
    styles.botonLogearse,
    (password !== password2 || password.length < 8 || codigo.length !== 6) && { opacity: 0.5 },
  ]}
  disabled={password !== password2 || password.length < 8 || codigo.length !== 6}
  onPress={() => {
    setModalVisible(true);
    setModalTipo('exito');
  }}
>
  <Text style={styles.textoBotonLogearse}>Finalizar registro</Text>
</TouchableOpacity>


<Modal
  transparent={true}
  animationType="fade"
  visible={modalVisible}
  onRequestClose={() => setModalVisible(false)}
>
  <View style={styles.overlay}>
    <View style={styles.popup}>
      {modalTipo === 'exito' ? ( //quitar el operador trnatio y meter 3 if y ya
        <>
          <Image
            source={require('../../assets/exito.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.popupTextTitle}>¡Felicidades!</Text>
          <Text style={styles.popupTextSubTitle}>Puedes utilizar tu cuenta</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              setModalVisible(false);
              navigation.navigate("IniciarSesion");
            }}
          >
            <Text style={styles.closeButtonText}>Iniciar sesión</Text>
          </TouchableOpacity>
        </>
      ) : ( //Aqui meterle  modalTipo === 'reenviar'
        <>
          <Image
            source={require('../../assets/exito.png')} // otro icono si quieres
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.popupTextTitle}>Código reenviado</Text>
          <Text style={styles.popupTextSubTitle}>Revise su correo y spam </Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Cerrar</Text>
          </TouchableOpacity>
        </>//justo despues del ) meterle el modalTipo === 'fail'
      ) } 
    </View>
  </View>
</Modal>


</View>
</ScrollView>
</TouchableWithoutFeedback>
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
    paddingTop: 38,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  titulo: {
    fontSize: 45,
    color: '#6B705C',
    fontFamily: 'DMSerifDisplay_400Regular',
    textAlign: 'center',
    lineHeight: 55, 
    
     
  },
  subtitulo: {
    fontSize: 12,
    color: '#4B4741',
    marginVertical: 8,
    fontFamily: 'Montserrat_400Regular',
    width: width * 0.75,
    textAlign: 'center',
    marginBottom: 7,
  },
  labelCodigo:{
    marginTop: 15,
    fontSize: 15,
    marginBottom: -2,
    marginLeft: -136,
    color: '#4B4741',
    fontFamily: 'Montserrat_400Regular',

  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    marginBottom: 5,
    backgroundColor: '#F5F4F2',
    fontFamily: 'Montserrat_400Regular',
    
    
  },
  enviarCodigoNuevo: {
    fontSize: 14,
    marginTop: 2,
    //marginBottom: 6,
    marginLeft: -136,
    fontFamily: 'Montserrat_400Regular',
    color: '#ACBF8A',
    textDecorationLine: 'underline',
    
  },
  contador: {
    fontSize: 14,
    marginTop: -20,
    //marginBottom: 6,
    marginLeft: 285,
    fontFamily: 'Montserrat_400Regular',
    color: '#4B4741',
    
    
  },
  eyeIconButton: {
  padding:1,           
  marginLeft: -2,
  
},
containerPassword: {
    //flex: 1,
    backgroundColor: '#fff',
    //alignItems: 'center',
    //justifyContent: 'flex-start',
    paddingTop: 58,
    paddingHorizontal: 20,
    borderRadius: 25,
    
    
  },
   labelpassword: {
    marginTop: -45,
    fontSize: 15,
    marginBottom: -2,
    marginLeft: 7,
    color: '#4B4741',
    fontFamily: 'Montserrat_400Regular',
  },
  inputpassword: {
    //borderWidth: 1,
    borderColor: '#CCC',
    //borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    width: width * 0.7,  
    backgroundColor: '#F5F4F2',
    fontFamily: 'Montserrat_400Regular',
  },
  inputpassword2: {
    //borderWidth: 1,
    borderColor: '#CCC',
    //borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    width: width * 0.7,  
    backgroundColor: '#F5F4F2',
    fontFamily: 'Montserrat_400Regular',
  },
  inputPasswordContainer: {
    //este es el que hace que se centero el eye dentro del input dando margen y padding
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#CCC',
  borderRadius: 10,
  paddingHorizontal: 12,
  width: width * 0.8,
  height: 38,           // altura fija para que no se vea muy pequeña hacerlo responsive
  marginBottom: 5,
  backgroundColor: '#F5F4F2',
    
    
  },
   botonLogearse: {
    backgroundColor: '#E6ECDC', 
   paddingVertical: 5, 
    borderRadius: 25, 
    width: width * 0.7,  // mismo ancho que el párrafo
    alignSelf: 'center', 
    marginTop: 20,
    // Sombra para iOS
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.15,
  shadowRadius: 3,

  // Sombra para Android
  elevation: 3,
  },
  textoBotonLogearse: {
    color: '#4B4741', // color del texto
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
    padding: 3,
    
  },
  labelpasswordReq: {
    fontFamily: 'Montserrat_400Regular',
    color: '#4B4741',
    fontSize: 11,
    width: width * 0.8,

  },
  overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},
popup: {
  width: width * 0.7,
  padding: 19,
  backgroundColor: '#fff',
  borderRadius: 25,
  alignItems: 'center',
  
},
popupTextTitle: {
  fontSize: 25,
  marginBottom: 5,
  textAlign: 'center',
  fontFamily: 'DMSerifDisplay_400Regular',
  color: '#6B705C',
},
popupTextSubTitle: {
  fontSize: 12,
  marginBottom: 12,
  textAlign: 'center',
  fontFamily: 'Montserrat_400Regular',
  color: '#4B4741',
},
logo: {
    width: width * 0.6, 
    height: width * 0.6, // mantiene la forma cuadrada
    marginTop: -25,
    borderRadius: 25,
   
    
  },
closeButton: {
  backgroundColor: '#ACBF8A',
  paddingVertical: 8,
  paddingHorizontal: 20,
  borderRadius: 8,
},
closeButtonText: {
  color: '#fff',
  fontWeight: 'bold',
},
scrollContent: {
  flexGrow: 1,
  justifyContent: 'flex-start',
  alignItems: 'center',
}

    });


  

  export default VerificacionCuentaNueva;