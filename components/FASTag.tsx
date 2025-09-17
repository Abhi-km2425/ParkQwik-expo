import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';


const FASTag = () => {
  return (
    <View style={styles.fastagContainer}>
      <Text style={styles.title}>FASTag Recharge</Text>
      <Text style={styles.subtitle}>
        Get up to 100% cashback on first 3 FASTag Recharges
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add vehicle or chassis number"
          style={styles.input}
        />
        <TouchableOpacity style={styles.rechargeButton}>
          <Text style={styles.rechargeButtonText}>Recharge</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.poweredByContainer}>
        <Text style={styles.poweredByText}>Powered by</Text>
        <Image
          source={require('../assets/images/netc-logo.png')} // Replace with local asset
          style={styles.poweredByIcon}
        />
        <Image
          source={require('../assets/images/bharat-billpay.png')} // Replace with local asset
          style={styles.poweredByIcon}
        />
      </View>

      <View style={styles.fastagsContainer}>
        <View style={styles.fastagItem}>
          <Image
            source={require('../assets/images/tn1.png')} // Replace with local asset
            style={styles.fastagIcon}
          />
          <Text style={styles.fastagText}>TN48BZ2084</Text>
        </View>
        <View style={styles.fastagItem}>
          <Image
            source={require('../assets/images/tn2.png')} // Replace with local asset
            style={styles.fastagIcon}
          />
          <Text style={styles.fastagText}>TN48BN2084</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fastagContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
  },
  rechargeButton: {
    marginLeft: 10,
    backgroundColor: '#2AB395',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  rechargeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  poweredByContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  poweredByText: {
    fontSize: 12,
    color: '#666',
    marginRight: 10,
  },
  poweredByIcon: {
    width: 50,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  fastagsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  fastagItem: {
    alignItems: 'center',
  },
  fastagIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 5,
  },
  fastagText: {
    fontSize: 12,
    color: '#333',
  },
});

export default FASTag;
