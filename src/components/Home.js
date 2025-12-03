import { View, Text, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../res/style';
import colors from '../res/colors';

export default function Home() {
  return (
    <View style={styles.containerCenter}>
      <View style={styles.imageContainer}>
        <Image source={require('../../assets/adaptive-icon.png')} style={styles.imgRounded} />
      </View>

      <Text style={styles.title}>Asistente IA</Text>

      <View style={styles.section}>
        <Text style={styles.subtitle}>Funciones simuladas</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 }}>
          <MaterialCommunityIcons name="brain" size={36} color={colors.purple} />
          <MaterialCommunityIcons name="message-text" size={36} color={colors.purple} />
          <MaterialCommunityIcons name="robot" size={36} color={colors.purple} />
        </View>
      </View>
    </View>
  );
}
