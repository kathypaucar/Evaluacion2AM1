import { StyleSheet } from "react-native";

export const styleGlobal = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#C291B4',
        gap: 50,
    },
    title: {
      fontSize: 30,
      color: '#753C59',
      fontWeight: 'bold'
    },
    button:{
      borderRadius: 8,
      backgroundColor: '#EDCEE4',
      paddingHorizontal: 16,
      paddingVertical: 6
    }, 
    image:{
      width: 100,
      height: 100
    },
    buttonText:{
      fontSize: 35
    },
    input:{
        backgroundColor: '#f1f4f5',
        paddingHorizontal: 20,
        borderRadius: 8,
        marginVertical: 7
    },
    imageScreen:{
      width: 300,
      height: 250
    }, 
    subtitle: {
      fontSize: 20
    }
})