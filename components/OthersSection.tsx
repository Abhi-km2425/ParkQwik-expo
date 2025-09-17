// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const OthersSection = () => {
//   const othersData = [
//     { label: 'Rentout Helmet', icon: 'motorbike-helmet' },
//     { label: 'Fuel Price', icon: 'fuel' },
//     { label: 'Shop Here', icon: 'shopping' },
//     { label: 'My Vehicles', icon: 'car' },
//   ];

//   return (
//     <View style={styles.discoverContainer}>
//       <Text style={styles.title}>Others</Text>
//       <View style={styles.row}>
//         {othersData.map((item, index) => (
//           <View key={index} style={styles.iconContainer}>
//             <View style={styles.iconBox}>
//               <Icon name={item.icon} size={28} color="#555" />
//             </View>
//             <Text style={styles.label}>{item.label}</Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   discoverContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 15,
//     padding: 20,
//     marginHorizontal: 20,
//     marginTop: 20,
//     elevation: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   iconContainer: {
//     alignItems: 'center',
//     flex: 1,
//     marginHorizontal: 5,
//   },
//   iconBox: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: '#f0f9f8',
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 3, // Android shadow
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//   },
//   label: {
//     marginTop: 5,
//     fontSize: 12,
//     textAlign: 'center',
//     color: '#333',
//     fontWeight: 'bold',
//   },
// });

// export default OthersSection;
