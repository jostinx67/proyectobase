import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Instituto Tecnológico Superior</Text>
      <Text>¡Bienvenido a nuestra institución educativa!</Text>
      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras carreras y programas de estudio')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Clases disponibles en jornada matutina, vespertina y nocturna')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Escríbenos a info@institucion.edu o llámanos al 123-4567')}
      />
    </View>
  );
}
