import { createStackNavigator } from '@react-navigation/stack';
import { Pantalla1Screen } from '../screen/Pantalla1Screen';
import { Pantalla2Screen } from '../screen/Pantalla2Screen';
import { Pantalla3Screen } from '../screen/Pantalla3Screen';
import { Pantalla4Screen } from '../screen/Pantalla4Screen';
import { Pantalla5Screen } from '../screen/Pantalla5Screen';

export type RootStackParams ={
  Pantalla1: undefined,
  Pantalla2: undefined,
  Pantalla3: undefined,
  Pantalla4: undefined,
  Pantalla5: undefined,
}


const Stack = createStackNavigator<RootStackParams>();

export const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Pantalla1" component={Pantalla1Screen} />
      <Stack.Screen name="Pantalla2" component={Pantalla2Screen} />
       <Stack.Screen name="Pantalla3" component={Pantalla3Screen} />
      <Stack.Screen name="Pantalla4" component={Pantalla4Screen} />
      <Stack.Screen name="Pantalla5" component={Pantalla5Screen} />


    </Stack.Navigator>
  );
}