import React from 'react'

import { ButtonContainer } from './styles';

function Button({ children, ...props }) {
  return (
    <ButtonContainer type="submit" {...props}>
      {children}
    </ButtonContainer>
  )
}

export default Button
