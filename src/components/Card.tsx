import { Box, Center, Heading, Input, Stack } from '@chakra-ui/react'
import { AppButton } from './AppButton'
import { login } from '../services/login'

export const Card = () => {
  return (
    <Box backgroundColor='#FFFFFF' borderRadius='25px' padding='15px'>
      <Center>
        <Stack spacing={4} width='100%' maxW='400px' align='stretch'>
          <Heading as='h1' size='md' textAlign='center'>
            Faça o login
          </Heading>

          <Input placeholder='email' type='email' />
          <Input placeholder='password' type='password' />

          <AppButton onClick={login} width='100%'>
            Entrar
          </AppButton>
        </Stack>
      </Center>
    </Box>
  )
}