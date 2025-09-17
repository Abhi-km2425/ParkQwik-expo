import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const discoverItems = [
  { id: '1', icon: require('../assets/icons/handbag.png'), title: 'Buy FASTag' },
  { id: '2', icon: require('../assets/icons/replace-fastag.png'), title: 'Replace FASTag' },
  { id: '3', icon: require('../assets/icons/active-fastag.png'), title: 'Active FASTag' },
  { id: '4', icon: require('../assets/icons/close-fastag.png'), title: 'Close FASTag' },
];

const Discover = () => {
  return (
    <View style={styles.discoverContainer}>
      <Text style={styles.title}>Discover</Text>
      <FlatList
        data={discoverItems}
        numColumns={4}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.discoverBox}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.discoverText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  discoverContainer: {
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
    marginBottom: 15,
  },
  discoverBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    paddingVertical: 10,  // Reduced padding to prevent unnecessary space
    borderRadius: 10,
    elevation: 0,  // No shadow or background
    shadowColor: 'transparent', // Remove shadow color
    backgroundColor: 'transparent', // No background color
  },
  icon: {
    width: 30,  // Adjust the icon size if needed
    height: 30,
    resizeMode: 'contain', // Ensures the PNG icons are not distorted
  },
  discoverText: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
});
export default Discover;
