import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { colors } from '../styles/colors';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Burgers & Ponto</Text>

        <Text style={styles.subtitle}>Escolha seu pedido</Text>
      </View>

      {/* CARDÁPIO */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 1 - LANCHE */}
        <View style={styles.card}>
          <Image
            source={require('../../assets/lanche.jpg')}
            style={styles.productImage}
            resizeMode="cover"
          />

          <View style={styles.productInfo}>
            <Text style={styles.productName}>Lanche Especial</Text>

            <Text style={styles.description}>
              Hambúrguer, queijo, alface, tomate e molho especial.
            </Text>

            <Text style={styles.price}>R$ 22,90</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>ADICIONAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 2 - CACHORRO QUENTE */}
        <View style={styles.card}>
          <Image
            source={require('../../assets/cachorro-quente.jpg')}
            style={styles.productImage}
            resizeMode="cover"
          />

          <View style={styles.productInfo}>
            <Text style={styles.productName}>Cachorro-Quente</Text>

            <Text style={styles.description}>
              Pão, salsicha, molho, milho, batata palha e ketchup.
            </Text>

            <Text style={styles.price}>R$ 12,90</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>ADICIONAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3 - BATATA */}
        <View style={styles.card}>
          <Image
            source={require('../../assets/batata-frita.jpg')}
            style={styles.productImage}
            resizeMode="cover"
          />

          <View style={styles.productInfo}>
            <Text style={styles.productName}>Batata Frita</Text>

            <Text style={styles.description}>
              Porção de batata frita crocante e sequinha.
            </Text>

            <Text style={styles.price}>R$ 16,99</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>ADICIONAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4 - REFRIGERANTE */}
        <View style={styles.card}>
          <Image
            source={require('../../assets/refrigerante.jpg')}
            style={styles.productImage}
            resizeMode="cover"
          />

          <View style={styles.productInfo}>
            <Text style={styles.productName}>Refrigerante</Text>

            <Text style={styles.description}>Refrigerante gelado 350ml.</Text>

            <Text style={styles.price}>R$ 9,00</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>ADICIONAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
  },

  header: {
    paddingTop: 35,
    paddingBottom: 15,
    alignItems: 'center',
  },

  logo: {
    width: 110,
    height: 110,
    marginBottom: 5,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
  },

  card: {
    backgroundColor: colors.border,
    borderRadius: 18,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
  },

  productImage: {
    width: '100%',
    height: 180,
  },

  productInfo: {
    padding: 16,
  },

  productName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },

  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
