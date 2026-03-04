/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				cream: {
					DEFAULT: '#F5F0E8',
					dark: '#EDE5D4'
				},
				bark: {
					DEFAULT: '#3C2E1E',
					light: '#5C4A35',
					muted: '#7A6552'
				},
				olive: {
					DEFAULT: '#6B7C3A',
					light: '#8A9B52',
					dark: '#4E5C28',
					muted: '#9AAB68'
				},
				crimson: {
					DEFAULT: '#8B1F26',
					light: '#B02A33',
					dark: '#6A1720',
					muted: '#C45A62'
				}
			},
			fontFamily: {
				display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
				body: ['Jost', 'system-ui', 'sans-serif']
			},
			fontSize: {
				'display-xl': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
				'display-lg': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
				'display-md': ['clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.2' }]
			},
			animation: {
				'fade-up': 'fadeUp 0.8s ease forwards',
				'fade-in': 'fadeIn 1s ease forwards',
				'slide-left': 'slideLeft 0.8s ease forwards',
				'slide-right': 'slideRight 0.8s ease forwards',
				'scale-in': 'scaleIn 0.6s ease forwards',
				'draw-line': 'drawLine 1.5s ease forwards',
				'shimmer': 'shimmer 2.5s ease-in-out infinite',
				'float': 'float 6s ease-in-out infinite',
				'spin-slow': 'spin 12s linear infinite',
				'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
				'marquee': 'marquee 20s linear infinite'
			},
			keyframes: {
				fadeUp: {
					'0%': { opacity: '0', transform: 'translateY(40px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				slideLeft: {
					'0%': { opacity: '0', transform: 'translateX(60px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				slideRight: {
					'0%': { opacity: '0', transform: 'translateX(-60px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				scaleIn: {
					'0%': { opacity: '0', transform: 'scale(0.85)' },
					'100%': { opacity: '1', transform: 'scale(1)' }
				},
				drawLine: {
					'0%': { strokeDashoffset: '1000' },
					'100%': { strokeDashoffset: '0' }
				},
				shimmer: {
					'0%, 100%': { backgroundPosition: '-200% center' },
					'50%': { backgroundPosition: '200% center' }
				},
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-18px)' }
				},
				pulseSoft: {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.6' }
				},
				marquee: {
					'0%': { transform: 'translateX(0%)' },
					'100%': { transform: 'translateX(-50%)' }
				}
			},
			transitionTimingFunction: {
				'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
				'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)'
			},
			backgroundImage: {
				'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
			}
		}
	},
	plugins: []
};
