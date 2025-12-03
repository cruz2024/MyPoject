import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import styles from '../res/style';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.containerCenter}>
      <View style={styles.imageContainer}>
        <Image source={require('../../assets/adaptive-icon.png')} style={styles.imgRounded} />
      </View>

      <Text style={styles.title}>Iniciar sesión</Text>
      <Text style={styles.subtitle}>Mi Mini IA</Text>

      <Text style={styles.label}>Usuario</Text>
      <TextInput
        style={styles.input}
        placeholder="username"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        style={styles.input}
        placeholder="password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>¿No tienes cuenta?</Text>
        <Text style={[styles.footerText, { color: '#007bff', fontWeight: '700' }]}>Regístrate</Text>
      </View>
    </View>
  );
}
