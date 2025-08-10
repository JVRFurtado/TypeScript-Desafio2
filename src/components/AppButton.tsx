import { Button as ChakraButton, ButtonProps } from '@chakra-ui/react'
import React from 'react'

type AppButtonProps = Omit<ButtonProps, 'children'> & {
  children: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

export const AppButton = ({ children, onClick, ...rest }: AppButtonProps) => {
  return (
    <ChakraButton colorScheme='teal' onClick={onClick} {...rest}>
      {children}
    </ChakraButton>
  )
}