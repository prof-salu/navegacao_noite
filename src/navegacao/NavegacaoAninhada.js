//NavegacaoAninhada.js
import TelaConfiguracoes from "../telas/TelaConfiguracoes";
import TelaPrincipal from "../telas/TelaPrincipal";
import TelaDetalhes from "../telas/TelaDetalhes";

import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function navegacaoPilha(){
    return(
        <Stack.Navigator screenOptions={{headerShown : false}}>
            <Stack.Screen name='Inicio' component={TelaPrincipal} 
                options={{title : 'Inicio'}}/>
            <Stack.Screen name='Detalhes' component={TelaDetalhes} />
        </Stack.Navigator>
    );
}

function navegacaoAbas(){
    return(
        <Tab.Navigator screenOptions={{headerShown : false}}>
            <Tab.Screen name="Principal" 
                    component={navegacaoPilha} />

            <Tab.Screen name="Configurações" 
                    component={TelaConfiguracoes}/>
        </Tab.Navigator>
    );
}

export default function NavegacaoAninhada(){
    return(
        <Drawer.Navigator>
            <Drawer.Screen name="Meu App" 
                    component={navegacaoAbas} />

            <Drawer.Screen name="Configurações" 
                    component={TelaConfiguracoes}/>
        </Drawer.Navigator>
    );
}