import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window'); // Get screen width dynamically

const PremiumPlans = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Premium Plans</Text>

      <View style={styles.boxContainer}>
        {/* Monthly Parking Box */}
        <View style={styles.box}>
          <View style={styles.textContent}>
            <Text style={styles.boxTitle}>Monthly Parking</Text>
            <Text style={styles.boxDescription}>
              Dedicated parking available near you.
            </Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Explore</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/images/carsicon.png')} // Adjust the path as needed
              style={styles.image}
            />
          </View>
        </View>

        {/* Elite Car Wash Box */}
        <View style={styles.box}>
          <View style={styles.textContent}>
            <Text style={styles.boxTitle}>Elite Car Wash</Text>
            <Text style={styles.boxDescription}>
              Elite car grooming at your doorstep.
            </Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Explore</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/images/carwashicon.png')} // Adjust the path as needed
              style={styles.image}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  box: {
    width: (width - 50) / 2,
    backgroundColor: '#44CB86',
    borderRadius: 8,
    padding: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    position: 'relative',
    overflow: 'hidden',
  },
  textContent: {
    flex: 1,
  },
  boxTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FBFF29',
    marginBottom: 3,
  },
  boxDescription: {
    fontSize: 11,
    color: '#fff',
    marginBottom: 8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#393939',
  },
  arrow: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#44CB86',
    marginLeft: 3,
  },
  imageContainer: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 35,
    height: 35,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});

export default PremiumPlans;
