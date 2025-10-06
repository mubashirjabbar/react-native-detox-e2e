import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  const [searchText, setSearchText] = React.useState('');

  return (
    <ScrollView style={styles.container} testID="home-screen">
      <Text style={styles.title} testID="home-title">Welcome to MyApp</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Search something..."
        value={searchText}
        onChangeText={setSearchText}
        testID="home-search-input"
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
        testID="home-login-button"
      >
        <Text style={styles.buttonText}>Go to Login</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Register')}
        testID="home-register-button"
      >
        <Text style={styles.buttonText}>Go to Register</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ApiGet')}
        testID="home-api-get-button"
      >
        <Text style={styles.buttonText}>API GET Example</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ApiPost')}
        testID="home-api-post-button"
      >
        <Text style={styles.buttonText}>API POST Example</Text>
      </TouchableOpacity>
      
      <Text style={styles.description} testID="home-description">
        This app demonstrates React Native navigation, UI components, and API calls with Detox E2E testing.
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
  button: {
    backgroundColor: '#007AFF',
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
  description: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
    lineHeight: 20,
  },
});

export default HomeScreen;
