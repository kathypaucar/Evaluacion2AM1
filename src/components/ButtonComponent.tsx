import React, { ReactNode } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { styleGlobal } from '../theme/appTheme';

interface Props{
    children: ReactNode;
    onPress: () => void; //funcion como propiedad
}

export const ButtonComponent = ({children, onPress}: Props) => {
  return (
    <TouchableOpacity style={styleGlobal.button}
    onPress={onPress}>
      {children}
    </TouchableOpacity>
  )
}
