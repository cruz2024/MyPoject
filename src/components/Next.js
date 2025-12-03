import { useState } from 'react';
import { View } from 'react-native';
import { Button, PaperProvider, TextInput, Text, Menu, Divider } from 'react-native-paper';
import styles from '../res/style';
import colors from '../res/colors';

export default function Next() {
  const [secure, setSecure] = useState(true);
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <PaperProvider>
      <View style={{ flex: 1, backgroundColor: colors.grayLight }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Configuración IA</Text>
        </View>

        <View style={styles.section}>
          <Menu visible={visible} onDismiss={closeMenu} anchor={<Button onPress={openMenu}>Mostrar menú</Button>}>
            <Menu.Item onPress={() => {}} title="Tema: Claro" />
            <Menu.Item onPress={() => {}} title="Tema: Oscuro" />
            <Divider />
            <Menu.Item onPress={() => {}} title="Reiniciar demo" />
          </Menu>

          <Text style={[styles.label, { marginTop: 12 }]}>Campo y icono seguridad</Text>
          <TextInput
            mode="outlined"
            label="Token (demo)"
            secureTextEntry={secure}
            right={
              secure ? (
                <TextInput.Icon icon="eye" onPress={() => setSecure(false)} />
              ) : (
                <TextInput.Icon icon="eye-off" onPress={() => setSecure(true)} />
              )
            }
          />
          <View style={[styles.buttonContainer, { marginTop: 16 }]}>
            <Button mode="contained" onPress={() => {}} style={{ backgroundColor: colors.primary }}>
              Guardar
            </Button>
            <Button mode="text" onPress={() => {}}>Cancelar</Button>
          </View>
        </View>
      </View>
    </PaperProvider>
  );
}
