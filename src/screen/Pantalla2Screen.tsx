import { Image, Text, View } from "react-native"
import { styleGlobal } from "../theme/appTheme";


export const Pantalla2Screen = () => {
  return (
    <View style={styleGlobal.container}>
      <Text style={styleGlobal.title}>Screen 2</Text>
        <Image
          style={styleGlobal.imageScreen}
          source={{
            uri: 'https://img.freepik.com/fotos-premium/paisaje-montanas-nubes_777078-21141.jpg',
          }}
        />
      
    </View>
  );
};
