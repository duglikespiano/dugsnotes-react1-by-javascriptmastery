import React from 'react';

import { useStateContext } from '../contexts/ContextProvider';

// Full class names (not built from strings) so Tailwind can detect them at build time.
const sizeClasses = { xl: 'text-xl', '2xl': 'text-2xl' };
const widthClasses = { full: 'w-full' };
const hoverBgClasses = { 'light-gray': 'hover:bg-light-gray' };

export default function Button({ icon, color, bgColor, bgHoverColor, size, text, borderRadius, width, onClick, closesPopups }) {
	const { closePopups } = useStateContext();

	const handleClick = (e) => {
		if (closesPopups) closePopups();
		if (onClick) onClick(e);
	};

	const className = ['p-3 hover:drop-shadow-xl', sizeClasses[size], widthClasses[width], hoverBgClasses[bgHoverColor]]
		.filter(Boolean)
		.join(' ');

	return (
		<button
			type="button"
			onClick={handleClick}
			aria-label={text ? undefined : 'Close'}
			style={{ backgroundColor: bgColor, color, borderRadius }}
			className={className}
		>
			{icon}
			{text}
		</button>
	);
}
