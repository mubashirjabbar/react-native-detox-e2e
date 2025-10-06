import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';

const DetailsScreen = ({ navigation, route }) => {
  const { item } = route.params || { item: { id: '1', title: 'Default Item', description: 'Default description' } };
  const [notes, setNotes] = React.useState('');
  const [rating, setRating] = React.useState('5');

  return (
    <ScrollView style={styles.container} testID="details-screen">
      <Text style={styles.title} testID="details-title">Item Details</Text>
      
      <View style={styles.itemCard}>
        <Text style={styles.itemTitle} testID="details-item-title">{item.title}</Text>
        <Text style={styles.itemDescription} testID="details-item-description">
          {item.description}
        </Text>
        <Text style={styles.itemId} testID="details-item-id">ID: {item.id}</Text>
      </View>
      
      <TextInput
        style={styles.input}
        placeholder="Rating (1-5)"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
        testID="details-rating-input"
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Add your notes..."
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={4}
        testID="details-notes-input"
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => {}}
        testID="details-save-button"
      >
        <Text style={styles.buttonText}>Save Notes</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ApiGet')}
        testID="details-api-get-button"
      >
        <Text style={styles.buttonText}>View API Data</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('List')}
        testID="details-list-link"
      >
        <Text style={styles.linkText}>Back to List</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="details-info">
        This is the details view for the selected item. Add notes and ratings.
      </Text>
    </ScrollView>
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
    marginBottom: 30,
    color: '#333',
  },
  itemCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  itemTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  itemDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    lineHeight: 22,
  },
  itemId: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    paddingTop: 15,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#fd7e14',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButton: {
    padding: 10,
    alignItems: 'center',
  },
  linkText: {
    color: '#007AFF',
    fontSize: 14,
  },
  info: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default DetailsScreen;
