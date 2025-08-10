import { Box, Heading } from '@chakra-ui/react'

type HeaderProps = {
  title?: string
}

export const Header = ({ title = 'Dio Bank' }: HeaderProps) => {
  return (
    <Box backgroundColor='#FFFFFF' borderRadius='25px' padding='15px' marginBottom="16px">
      <Heading size='lg'>{title}</Heading>
    </Box>
  )
}