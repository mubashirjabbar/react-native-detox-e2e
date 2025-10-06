import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

const FormScreen = ({ navigation }) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubmit = () => {
    if (firstName && lastName && phone && message) {
      Alert.alert('Success', 'Form submitted successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('List') }
      ]);
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };

  const handleClear = () => {
    setFirstName('');
    setLastName('');
    setPhone('');
    setMessage('');
  };

  return (
    <ScrollView style={styles.container} testID="form-screen">
      <Text style={styles.title} testID="form-title">Contact Form</Text>
      
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
        testID="form-firstname-input"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
        testID="form-lastname-input"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        testID="form-phone-input"
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Message"
        value={message}
        onChangeText={setMessage}
        multiline
        numberOfLines={4}
        testID="form-message-input"
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        testID="form-submit-button"
      >
        <Text style={styles.buttonText}>Submit Form</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        onPress={handleClear}
        testID="form-clear-button"
      >
        <Text style={styles.buttonText}>Clear Form</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('Settings')}
        testID="form-settings-link"
      >
        <Text style={styles.linkText}>Back to Settings</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="form-info">
        Fill out this contact form to test form handling and validation.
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
  button: {
    backgroundColor: '#17a2b8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#dc3545',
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

export default FormScreen;
