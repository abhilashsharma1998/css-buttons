import * as React from 'react';
import { ReactNode } from 'react';
import "./style.css";

type CartoonButtonProps = {
    children: ReactNode;
    onClick: () => void
};

const CartoonButton = ({ children, onClick }: CartoonButtonProps) => {
    return (
        <button onClick={onClick} className='cartoon_button'>{children}</button>
    );
};

export default CartoonButton;
