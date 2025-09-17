import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const ExclusiveOffers = () => {
  return (
    <View style={styles.container}>
      {/* Section Title */}
      <Text style={styles.title}>Exclusive Offers</Text>

      {/* Icons Row */}
      <View style={styles.iconsRow}>
        <TouchableOpacity style={styles.iconContainer}>
          <Image source={require('../assets/icons/reward.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Rewards</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}>
          <Image source={require('../assets/icons/discount.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Discounts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}>
          <Image source={require('../assets/icons/refer-and-win.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Refer & Win</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}>
          <Image source={require('../assets/icons/spin-and-win.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Spin & Win</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  iconsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,  // Adjust the size of your icons as needed
    height: 24,
  },
  iconLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default ExclusiveOffers;
