import { View, Text, Image } from 'react-native';
import styles from '../res/style';

export default function Profile() {
    return (
    <View style={styles.containerCenter}>
        <Image source={require('../../assets/adaptive-icon.png')} style={styles.imgRounded} />

        <Text style={styles.title}>Perfil del usuario</Text>
        <Text style={styles.subtitle}>Usuario IA • cruz.com</Text>

        <View style={styles.section}>
        <Text style={styles.subtitle}>Estado</Text>
        <Text style={styles.footerText}>Modo: Tuany</Text>
        <Text style={styles.footerText}>Rol: Estudiante</Text>
    </View>
    </View>
    );
}
