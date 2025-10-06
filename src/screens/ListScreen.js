import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';

const ListScreen = ({ navigation }) => {
  const [searchText, setSearchText] = React.useState('');
  const [items] = React.useState([
    { id: '1', title: 'React Native Basics', description: 'Learn the fundamentals' },
    { id: '2', title: 'Navigation Setup', description: 'Configure React Navigation' },
    { id: '3', title: 'State Management', description: 'Handle app state effectively' },
    { id: '4', title: 'API Integration', description: 'Connect to REST APIs' },
    { id: '5', title: 'Testing Setup', description: 'Configure E2E testing' },
    { id: '6', title: 'UI Components', description: 'Build reusable components' },
    { id: '7', title: 'Performance', description: 'Optimize app performance' },
    { id: '8', title: 'Deployment', description: 'Deploy to app stores' },
  ]);

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase()) ||
    item.description.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('Details', { item })}
      testID={`list-item-${item.id}`}
    >
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container} testID="list-screen">
      <Text style={styles.title} testID="list-title">Items List</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search items..."
        value={searchText}
        onChangeText={setSearchText}
        testID="list-search-input"
      />
      
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        testID="list-flatlist"
        showsVerticalScrollIndicator={false}
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Form')}
        testID="list-form-button"
      >
        <Text style={styles.buttonText}>Back to Form</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="list-info">
        Tap on any item to view details. Use search to filter items.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  searchInput: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    backgroundColor: '#6f42c1',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  info: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default ListScreen;
