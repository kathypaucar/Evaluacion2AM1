import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParams } from "../navegator/StackNavegator";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styleGlobal } from "../theme/appTheme";
import { ButtonComponent } from "../components/ButtonComponent";

type Props = StackScreenProps<RootStackParams, "Pantalla1">;

export const Pantalla1Screen = ({ navigation }: Props) => {
  return (
    <View style={styleGlobal.container}>
      <Text style={styleGlobal.title}>BIENVENIDO</Text>
      <ButtonComponent
        onPress={() => navigation.navigate("Pantalla2")}
      >
        <Image
          style={styleGlobal.image}
          source={{
            uri: 'https://tse1.mm.bing.net/th/id/OIP.liChNyo4a7Wxm_NEiZHUOAHaEj?rs=1&pid=ImgDetMain&o=7&rm=3',
          }}
        />
      </ButtonComponent>
      <ButtonComponent
        onPress={() => navigation.navigate("Pantalla3")}
      >
        <Image
          style={styleGlobal.image}
          source={{
            uri: 'https://th.bing.com/th/id/R.632a1f3dfe15901897f0e73cac8942f1?rik=I9%2fiABw4yGGvKw&pid=ImgRaw&r=0',
          }}
        />
      </ButtonComponent>
      <ButtonComponent
        onPress={() => navigation.navigate("Pantalla4")}
      >
        <Text style={styleGlobal.buttonText}> &gt;= </Text>
      </ButtonComponent>

      <ButtonComponent
        onPress={() => navigation.navigate("Pantalla5")}
      >
        <Text style={styleGlobal.buttonText}> {"<"}= </Text>
      </ButtonComponent>
    </View>
  );
};
