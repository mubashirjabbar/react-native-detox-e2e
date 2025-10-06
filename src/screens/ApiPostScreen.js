import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

const ApiPostScreen = ({ navigation }) => {
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');
  const [userId, setUserId] = React.useState('1');
  const [loading, setLoading] = React.useState(false);
  const [response, setResponse] = React.useState(null);
  const [error, setError] = React.useState('');

  const handleSubmit = async () => {
    if (!title || !body) {
      Alert.alert('Error', 'Please fill in title and body fields');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      // Using JSONPlaceholder API for demonstration
      const postData = {
        title,
        body,
        userId: parseInt(userId),
      };

      const result = await axios.post('https://jsonplaceholder.typicode.com/posts', postData);
      setResponse(result.data);
      Alert.alert('Success', 'Post created successfully!');
    } catch (err) {
      setError('Failed to create post: ' + err.message);
      Alert.alert('Error', 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTitle('');
    setBody('');
    setUserId('1');
    setResponse(null);
    setError('');
  };

  return (
    <ScrollView style={styles.container} testID="api-post-screen">
      <Text style={styles.title} testID="api-post-title">API POST Example</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Post Title"
        value={title}
        onChangeText={setTitle}
        testID="api-post-title-input"
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Post Body"
        value={body}
        onChangeText={setBody}
        multiline
        numberOfLines={4}
        testID="api-post-body-input"
      />
      
      <TextInput
        style={styles.input}
        placeholder="User ID"
        value={userId}
        onChangeText={setUserId}
        keyboardType="numeric"
        testID="api-post-userid-input"
      />
      
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.submitButton]}
          onPress={handleSubmit}
          disabled={loading}
          testID="api-post-submit-button"
        >
          <Text style={styles.buttonText}>
            {loading ? 'Submitting...' : 'Submit Post'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.clearButton]}
          onPress={handleClear}
          testID="api-post-clear-button"
        >
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>
      
      {loading && (
        <View style={styles.loadingContainer} testID="api-post-loading">
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Creating post...</Text>
        </View>
      )}
      
      {error ? (
        <Text style={styles.errorText} testID="api-post-error">{error}</Text>
      ) : null}
      
      {response && (
        <View style={styles.responseContainer} testID="api-post-response">
          <Text style={styles.responseTitle}>Response:</Text>
          <Text style={styles.responseText}>ID: {response.id}</Text>
          <Text style={styles.responseText}>Title: {response.title}</Text>
          <Text style={styles.responseText}>Body: {response.body}</Text>
          <Text style={styles.responseText}>User ID: {response.userId}</Text>
        </View>
      )}
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('Home')}
        testID="api-post-home-link"
      >
        <Text style={styles.linkText}>Back to Home</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="api-post-info">
        This screen demonstrates POST API calls using Axios to create new data.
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
  submitButton: {
    backgroundColor: '#198754',
  },
  clearButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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
  responseContainer: {
    backgroundColor: '#d1ecf1',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bee5eb',
  },
  responseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0c5460',
    marginBottom: 10,
  },
  responseText: {
    fontSize: 14,
    color: '#0c5460',
    marginBottom: 5,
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

export default ApiPostScreen;
