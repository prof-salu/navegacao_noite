import TelaConfiguracoes from "../telas/TelaConfiguracoes";
import TelaDetalhes from "../telas/TelaDetalhes";
import TelaPrincipal from "../telas/TelaPrincipal";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function NavegacaoBotoes(){
    return(
        <Stack.Navigator>
            <Stack.Screen name='Inicio' component={TelaPrincipal} />
            <Stack.Screen name='Detalhes' component={TelaDetalhes} />
            <Stack.Screen name='Configurações' component={TelaConfiguracoes} />
        </Stack.Navigator>
    );
}