import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

const ApiGetScreen = ({ navigation }) => {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [searchTerm, setSearchTerm] = React.useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Using JSONPlaceholder API for demonstration
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setData(response.data.slice(0, 10)); // Limit to first 10 posts
    } catch (err) {
      setError('Failed to fetch data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setData(response.data);
    } catch (err) {
      setError('Failed to fetch users: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter(item =>
    (item.title && item.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer} testID={`api-get-item-${item.id}`}>
      <Text style={styles.itemTitle}>
        {item.title || item.name || 'No Title'}
      </Text>
      <Text style={styles.itemDescription}>
        {item.body || item.email || 'No description'}
      </Text>
      {item.website && <Text style={styles.itemWebsite}>Website: {item.website}</Text>}
    </View>
  );

  return (
    <View style={styles.container} testID="api-get-screen">
      <Text style={styles.title} testID="api-get-title">API GET Example</Text>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={fetchData}
          testID="api-get-fetch-posts-button"
        >
          <Text style={styles.buttonText}>Fetch Posts</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={fetchUsers}
          testID="api-get-fetch-users-button"
        >
          <Text style={styles.buttonText}>Fetch Users</Text>
        </TouchableOpacity>
      </View>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search data..."
        value={searchTerm}
        onChangeText={setSearchTerm}
        testID="api-get-search-input"
      />
      
      {loading && (
        <View style={styles.loadingContainer} testID="api-get-loading">
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
      
      {error ? (
        <Text style={styles.errorText} testID="api-get-error">{error}</Text>
      ) : null}
      
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        testID="api-get-flatlist"
        showsVerticalScrollIndicator={false}
        style={styles.list}
      />
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('ApiPost')}
        testID="api-get-post-link"
      >
        <Text style={styles.linkText}>Go to API POST Example</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="api-get-info">
        This screen demonstrates GET API calls using Axios with real data.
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#20c997',
  },
  secondaryButton: {
    backgroundColor: '#6610f2',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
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
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  errorText: {
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f8d7da',
    borderRadius: 8,
  },
  list: {
    flex: 1,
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
    marginBottom: 5,
  },
  itemWebsite: {
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic',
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
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default ApiGetScreen;
