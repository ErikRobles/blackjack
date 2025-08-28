import type { Config } from 'tailwindcss';


export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            keyframes: {
                deal: {
                    '0%': { opacity: '0', transform: 'translateY(-12px) scale(0.95)' },
                    '100%': { opacity: '1', transform: 'translateY(0) scale(1)' }
                },
                flip: {
                    '0%': { transform: 'rotateY(0deg) scale(1)' },
                    '50%': { transform: 'rotateY(90deg) scale(0.98)' },
                    '100%': { transform: 'rotateY(0deg) scale(1)' }
                }
            },
            animation: {
                deal: 'deal 220ms ease-out',
                flip: 'flip 280ms ease-in-out'
            }
        }
    },
    plugins: []
} satisfies Config;