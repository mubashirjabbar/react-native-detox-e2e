import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Switch,
} from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [email, setEmail] = React.useState('john@example.com');

  return (
    <ScrollView style={styles.container} testID="settings-screen">
      <Text style={styles.title} testID="settings-title">Settings</Text>
      
      <View style={styles.settingRow}>
        <Text style={styles.settingLabel} testID="settings-notifications-label">
          Push Notifications
        </Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          testID="settings-notifications-switch"
        />
      </View>
      
      <View style={styles.settingRow}>
        <Text style={styles.settingLabel} testID="settings-darkmode-label">
          Dark Mode
        </Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          testID="settings-darkmode-switch"
        />
      </View>
      
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        testID="settings-email-input"
      />
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => {}}
        testID="settings-save-button"
      >
        <Text style={styles.buttonText}>Save Settings</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Form')}
        testID="settings-form-button"
      >
        <Text style={styles.buttonText}>Open Form</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('Profile')}
        testID="settings-profile-link"
      >
        <Text style={styles.linkText}>Back to Profile</Text>
      </TouchableOpacity>
      
      <Text style={styles.info} testID="settings-info">
        Configure your app preferences and navigate to other sections.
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
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 16,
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
    backgroundColor: '#ffc107',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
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

export default SettingsScreen;
