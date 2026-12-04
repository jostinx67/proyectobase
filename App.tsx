import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Jostin Castro</Text>
      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Hoy tienes Programación Móvil a las 08:00 AM')}
      />
      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Entregar la práctica de React Native antes de las 18:00')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Revisar la lista de verificación antes de enviar el proyecto')}
      />
    </View>
  );
}
