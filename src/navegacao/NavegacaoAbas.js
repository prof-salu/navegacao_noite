import TelaConfiguracoes from "../telas/TelaConfiguracoes";
import TelaDetalhes from "../telas/TelaDetalhes";
import TelaPrincipal from "../telas/TelaPrincipal";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

export default function NavegacaoAbas(){
    return(
        <Tab.Navigator>
            <Tab.Screen name='Inicio' component={TelaPrincipal} />
            <Tab.Screen name='Detalhes' component={TelaDetalhes} />
            <Tab.Screen name='Configurações' component={TelaConfiguracoes} />
        </Tab.Navigator>
    );
}