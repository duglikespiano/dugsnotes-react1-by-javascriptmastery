import React from 'react';
import {
	GridComponent,
	ColumnsDirective,
	ColumnDirective,
	Page,
	Selection,
	Inject,
	Edit,
	Toolbar,
	Sort,
	Filter,
} from '@syncfusion/ej2-react-grids';
import { customersData, customersGrid } from '../data/dummy';
import { Header } from '../components';

export default function Customers() {
	return (
		<div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
			<Header category="page" title="Customers" />
			<GridComponent
				id="gridcomp"
				dataSource={customersData}
				allowPaging
				toolbar={['Delete']}
				editSettings={{ allowDeleting: true, allowEditing: true }}
				width="auto"
			>
				<ColumnsDirective>
					{customersGrid.map((item, index) => (
						<ColumnDirective key={index} {...item} />
					))}
				</ColumnsDirective>
				<Inject services={[Page, Selection, Edit, Toolbar, Sort, Filter]} />
			</GridComponent>
		</div>
	);
}
