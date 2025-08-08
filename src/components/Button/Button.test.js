import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';
import { describe, it, expect, vi } from 'vitest';
describe('Button', () => {
    it('renders with text', () => {
        render(_jsx(Button, { children: "Click me" }));
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });
    it('applies variant class', () => {
        render(_jsx(Button, { variant: 'secondary', children: "Test" }));
        expect(screen.getByText('Test')).toHaveClass('bg-gray-600');
    });
    it('calls onClick handler', () => {
        const handleClick = vi.fn();
        render(_jsx(Button, { onClick: handleClick, children: "Click" }));
        fireEvent.click(screen.getByText('Click'));
        expect(handleClick).toHaveBeenCalled();
    });
});
