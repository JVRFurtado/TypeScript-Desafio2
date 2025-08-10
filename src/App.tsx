import { ChakraProvider, Box } from '@chakra-ui/react'
import { Header } from './components/Header'
import { Card } from './components/Card'

function App() {
  return (
    <ChakraProvider>
      <Header title="Dio Bank" />
      <Box minHeight='100vh' backgroundColor='#9413dc' padding='25px'>
        <Card />
      </Box>
    </ChakraProvider>
  );
}

export default App;