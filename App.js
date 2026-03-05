//Import das bibliotecas/componentes
import {View, Text, TextInput, Image,
        StyleSheet, Button} from 'react-native';


//JSX e Javascript (frontend/backend)
export default function App(){
  const path_logo = 'https://ogimg.infoglobo.com.br/in/25368441-e11-65f/FT1086A/Campus-Maracana.png';
  
  return(
    <View style={styles.container}>

      <Image 
        style={styles.logo1}
        source={require('./img/estacio.png')}/>
      
      <Image 
        style={styles.logo2}
        source={{uri : path_logo}} />

      <Text style={styles.titulo}>Bem-vindos!</Text>
      <Text style={styles.paragrafo}>Insira suas credencias para acessar o sistema</Text>
    
      <TextInput 
        style={styles.entrada}
        placeholder='E-mail'
        keyboardType='email-address'/>
      
      <TextInput 
        style={styles.entrada}
        placeholder='Senha' 
        secureTextEntry={true}/>

      <Button 
        title='Login'
        color={'red'}
        onPress={() => alert('Senha inválida')}/>
    </View>
  )
}
//Estilização (equivalente ao CSS)
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ccc', width: '100%', alignItems: 'center',
  }, titulo: {
    fontSize: 24, fontWeight: 'bold', 
  }, paragrafo: {
    fontSize: 16, fontStyle: 'italic', color: 'orange',
  }, entrada: {
    borderWidth: 1, width: '80%', height: 40, borderRadius: 10, marginBottom: 10,
    paddingLeft: 10,
  }, logo1: {
    width: 300,
    height: 100,
  }, logo2: {
    width: 200,
    height: 150,
  }
})