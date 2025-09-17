import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, FlatList } from 'react-native';

// Define the type for a deal
type Deal = {
  id: string;
  title: string;
  description: string;
  button: string;
  bgImage: any; // Or use ImageSourcePropType
};

const DealsForYou = () => {
  // Typed deals array
  const deals: Deal[] = [
    {
      id: '1',
      title: 'Recharge FASTag',
      description: 'Get petrol worth ₹30',
      button: 'Recharge Now',
      bgImage: require('../assets/images/Dealbox1.png'),
    },
    {
      id: '2',
      title: 'Get 25% Off',
      description: 'On your first car wash',
      button: 'Book Now',
      bgImage: require('../assets/images/Dealbox2.png'),
    },
  ];

  // Render each deal
  const renderDeal = ({ item }: { item: Deal }) => (
    <ImageBackground
      source={item.bgImage}
      style={styles.dealBox}
      imageStyle={styles.bgImageStyle}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>{item.button}</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Deals For You</Text>
      <FlatList
        data={deals}
        renderItem={renderDeal}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.dealsContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  dealsContainer: {
    paddingHorizontal: 5,
  },
  dealBox: {
    width: 200,
    height: 150,
    marginHorizontal: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },
  bgImageStyle: {
    borderRadius: 10,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.0)',
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#EDEDED',
    marginBottom: 12,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default DealsForYou;
