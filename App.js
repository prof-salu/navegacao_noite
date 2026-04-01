import { NavigationContainer } from "@react-navigation/native";

import NavegacaoLateral from "./src/navegacao/NavegacaoLateral";
import NavegacaoAbas from "./src/navegacao/NavegacaoAbas";
import NavegacaoBotoes from "./src/navegacao/NavegacaoBotoes";

export default function App() {
  return (
    <NavigationContainer>
      <NavegacaoBotoes />
    </NavigationContainer>
  );
}

