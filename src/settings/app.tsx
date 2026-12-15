import { Button, Notice, Spinner } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import { config } from './api';
import useSettings from './hooks/use-settings';
import About from './sections/about';
import AboutLinks from './sections/about-links';
import Categories from './sections/categories';
import Featured from './sections/featured';
import Resources from './sections/resources';

import type { ReactNode } from 'react';

export default function App() {
	const { data, setData, error, setAttempt, saveSettings } = useSettings();
	let content: ReactNode = <Spinner />;
	if (error) {
		content = (
			<Notice status="error" isDismissible={false}>
				{error}{' '}
				<Button
					__next40pxDefaultSize
					variant="secondary"
					onClick={() => setAttempt((previous) => previous + 1)}
				>
					{__('Retry', 'prc-llms-txt')}
				</Button>
			</Notice>
		);
	} else if (data) {
		content = (
			<>
				<About
					settings={data.settings}
					onSaved={setData}
					saveSettings={saveSettings}
				/>
				<AboutLinks
					settings={data.settings}
					onSaved={setData}
					saveSettings={saveSettings}
				/>
				<Categories
					settings={data.settings}
					categories={data.categories_available}
					onSaved={setData}
					saveSettings={saveSettings}
				/>
				<Featured
					settings={data.settings}
					resolved={data.featured_posts_resolved}
					onSaved={setData}
					saveSettings={saveSettings}
				/>
				<Resources
					settings={data.settings}
					onSaved={setData}
					saveSettings={saveSettings}
				/>
			</>
		);
	}
	return (
		<div className="prc-llms-txt-settings">
			<h1>{__('LLMs.txt', 'prc-llms-txt')}</h1>
			<p>
				{__(
					'Choose what appears in your site’s agent discovery index.',
					'prc-llms-txt'
				)}{' '}
				<a href={config.llmsTxtUrl}>
					{__('View /llms.txt', 'prc-llms-txt')}
				</a>
			</p>
			{content}
		</div>
	);
}
