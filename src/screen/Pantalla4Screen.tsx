import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native';
import { InputComponent } from '../components/InputComponent'
import { styleGlobal } from '../theme/appTheme'
import { ButtonComponent } from '../components/ButtonComponent';

interface FormEquals {
  number1: number;
  number2: number;
  result: string;
}


export const Pantalla4Screen = () => {
  const [formEquals, setFormEquals] = useState<FormEquals>({
    number1: 0,
    number2: 0,
    result: ''
  });

  //funcion que captura los datso del formulario
    const handleChangeValue = (name: string, value: number): void => {
        //llamas funcion para actualizar el estado del formulario
        setFormEquals({...formEquals, [name]: value});
    }

    const setResult = (value: string) =>{
      setFormEquals({...formEquals, result: value})
    }

    const handleResult = (): void => {
        //console.log(formEquals);
        const {number1, number2} =formEquals
        if(number1 >= number2){
          setResult(`Numero mayor o iguales`)
        } else {
            setResult('')
        }
    }

  return (
    <View style={styleGlobal.container}>
        <Text style={styleGlobal.title}>Screen 4 </Text>
        <Text style={styleGlobal.subtitle}>Formulario: </Text>
        <InputComponent placeholder='numero 1' keyboardType='number-pad' name='number1' handleChangeValue={handleChangeValue}/>
        <InputComponent placeholder='numero 2' keyboardType='number-pad' name='number2' handleChangeValue={handleChangeValue}/>
        <ButtonComponent  onPress={handleResult}>
          <Text style={styleGlobal.buttonText}> {'>='}</Text>
        </ButtonComponent>
        <Text>{formEquals.result}</Text>
    </View>
  )
}
