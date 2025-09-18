import React from 'react';
import { Button as BootstrapButton } from 'react-bootstrap';

const Button = ({ variant = 'primary', onClick, children, size = 'md' }) => (
  <BootstrapButton variant={variant} size={size} onClick={onClick}>
    {children}
  </BootstrapButton>
);

export default Button;
