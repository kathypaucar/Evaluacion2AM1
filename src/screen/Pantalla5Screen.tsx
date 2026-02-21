import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native';
import { InputComponent } from '../components/InputComponent'
import { styleGlobal } from '../theme/appTheme'

interface FormEquals {
  number1: number;
  number2: number;
  result: string;
}


export const Pantalla5Screen = () => {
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
        if(number1 <= number2){
          setResult(`Numero menor o iguales`)
        } else {
            setResult('')
        }
        
        
    }

  return (
    <View style={styleGlobal.container}>
        <Text style={styleGlobal.title}>Screen 5 </Text>
                <Text style={styleGlobal.subtitle}>Formulario: </Text>
        <InputComponent placeholder='numero 1' keyboardType='number-pad' name='number1' handleChangeValue={handleChangeValue}/>
        <InputComponent placeholder='numero 2' keyboardType='number-pad' name='number2' handleChangeValue={handleChangeValue}/>
        <TouchableOpacity style={styleGlobal.button} onPress={handleResult}>
          <Text style={styleGlobal.buttonText}> {'<='}</Text>
        </TouchableOpacity>
        <Text>{formEquals.result}</Text>
    </View>
  )
}
