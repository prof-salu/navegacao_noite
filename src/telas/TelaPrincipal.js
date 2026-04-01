import {View, Text, Button, StyleSheet} from 'react-native';

export default function TelaPrincipal({navigation}){
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Tela Principal</Text>

            <Button title='Tela Detalhes' color={'red'}
                    onPress={() => navigation.navigate('Detalhes', 
                                                        {id : 1001,
                                                         nome : 'Juca'
                                                        })}/>
            <Button title='Tela Configurações' color={'green'}
                    onPress={() => navigation.navigate('Configurações')}/>
            
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, justifyContent: 'center', alignItems: 'center'
    }, titulo: {
        fontSize: 24, fontWeight: 'bold', marginBottom: 20,
        textAlign: 'center'
    }
});