import { TextareaControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import Section from '../components/section';
import useSection from '../hooks/use-section';

import type { SectionProps } from '../types';

export default function About({
	settings,
	onSaved,
	saveSettings,
}: SectionProps) {
	const state = useSection(
		{
			site_summary: settings.site_summary,
			about_description: settings.about_description,
		},
		onSaved,
		saveSettings
	);
	return (
		<Section title={__('Site summary', 'prc-llms-txt')} state={state}>
			<TextareaControl
				__nextHasNoMarginBottom
				label={__('Site summary', 'prc-llms-txt')}
				help={__(
					'Shown below the site name in /llms.txt. Defaults to the WordPress tagline.',
					'prc-llms-txt'
				)}
				value={state.draft.site_summary}
				onChange={(value) =>
					state.setDraft({ ...state.draft, site_summary: value })
				}
			/>
			<TextareaControl
				__nextHasNoMarginBottom
				label={__('About description', 'prc-llms-txt')}
				value={state.draft.about_description}
				onChange={(value) =>
					state.setDraft({
						...state.draft,
						about_description: value,
					})
				}
			/>
		</Section>
	);
}
