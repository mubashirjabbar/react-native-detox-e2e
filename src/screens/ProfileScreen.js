import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';

const ProfileScreen = ({ navigation }) => {
  const [name, setName] = React.useState('John Doe');
  const [bio, setBio] = React.useState('React Native Developer');
  const [location, setLocation] = React.useState('San Francisco, CA');

  return (
    <ScrollView style={styles.container} testID="profile-screen">
      <Text style={styles.title} testID="profile-title">User Profile</Text>
      
      <View style={styles.profileImage} testID="profile-image">
        <Text style={styles.profileImageText}>JD</Text>
      </View>
      
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        testID="profile-name-input"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Bio"
        value={bio}
        onChangeText={setBio}
        testID="profile-bio-input"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        testID="profile-location-input"
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => {}}
        testID="profile-save-button"
      >
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Settings')}
        testID="profile-settings-button"
      >
        <Text style={styles.buttonText}>Settings</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('Home')}
        testID="profile-home-link"
      >
        <Text style={styles.linkText}>Back to Home</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="profile-info">
        Update your profile information and navigate to other screens.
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
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImageText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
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
    backgroundColor: '#6c757d',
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

export default ProfileScreen;
