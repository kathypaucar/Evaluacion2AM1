import { Image, Text, View } from "react-native"
import { styleGlobal } from "../theme/appTheme";


export const Pantalla3Screen = () => {
  return (
    <View style={styleGlobal.container}>
      <Text style={styleGlobal.title}>Screen 3</Text>
        <Image
          style={styleGlobal.imageScreen}
          source={{
            uri: 'https://img.freepik.com/fotos-premium/cuadro-paisaje-montanas-nubes-cielo-nublado-fondo_916191-10024.jpg',
          }}
        />
      
    </View>
  );
};
