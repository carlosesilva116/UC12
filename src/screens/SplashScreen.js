import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors } from '../styles/colors';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.subtitle}>O ponto certo do seu lanche!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>VER CARDÁPIO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    width: 320,
    height: 320,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    color: colors.text,
    marginBottom: 35,
    fontWeight: '500',
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 45,
    borderRadius: 30,
    elevation: 5,
  },

  buttonText: {
    color: colors.border,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
