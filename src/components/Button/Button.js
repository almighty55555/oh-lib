import { jsx as _jsx } from "react/jsx-runtime";
export const Button = ({ children, variant = "primary", className = '', ...props }) => {
    const base = 'px-4 py-2 rounded text-white font-medium';
    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-700',
        secondary: 'bg-gray-600 hover:bg-gray-700',
    };
    return (_jsx("button", { className: `${base} ${variants[variant]} ${className}`, ...props, children: children }));
};
