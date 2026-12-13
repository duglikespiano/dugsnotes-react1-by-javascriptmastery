import React, { useState } from 'react';
import { ColorPickerComponent } from '@syncfusion/ej2-react-inputs';
import { Header } from '../components';

export default function ColorPicker() {
	// Starts from the same green as the #preview rule in App.css.
	const [previewColor, setPreviewColor] = useState('#008000');

	const updateColor = (args) => setPreviewColor(args.currentValue.hex);

	return (
		<div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
			<Header category="App" title="ColorPicker" />
			<div className="text-center">
				<div id="preview" style={{ backgroundColor: previewColor }} />
				<div className="flex justify-center items-center gap-20 flex-wrap">
					<div>
						<p className="text-2xl font-semibold mt-2 mb-4 dark:text-gray-200">Inline Palette</p>
						<ColorPickerComponent
							id="inline-palette"
							mode="Palette"
							modeSwitcher={false}
							inline
							showButtons={false}
							change={updateColor}
						/>
					</div>
					<div>
						<p className="text-2xl font-semibold mt-2 mb-4 dark:text-gray-200">Inline Picker</p>
						<ColorPickerComponent
							id="inline-picker"
							mode="Picker"
							modeSwitcher={false}
							inline
							showButtons={false}
							change={updateColor}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
