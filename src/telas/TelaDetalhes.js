import {View, Text, StyleSheet} from 'react-native';

export default function TelaDetalhes({route}){
    const {id, nome} = route.params || {};
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Tela Detalhes</Text>
            <Text>ID: {id}</Text>
            <Text>Nome: {nome}</Text>            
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