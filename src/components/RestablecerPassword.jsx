import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Keyboard, Dimensions, ActivityIndicator, Modal, TouchableOpacity, TextInput, TouchableWithoutFeedback, Image  } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const RestablecerPassword = () => {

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

  return(

    <View style={styles.container}>
              <Text style={styles.titulo}>RestablecerPassword</Text>
              <Text style={styles.subtitulo}>RestablecerPasswordRestablecerPassword</Text>
    </View>
    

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

  });


  

  export default RestablecerPassword;