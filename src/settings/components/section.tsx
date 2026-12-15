import { Button, Notice } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import type { SaveState } from '../types';
import type { ReactNode } from 'react';

export default function Section({
	title,
	description,
	state,
	children,
}: {
	title: string;
	description?: string;
	state: SaveState;
	children: ReactNode;
}) {
	return (
		<section className="prc-llms-txt-section" aria-label={title}>
			<h2>{title}</h2>
			{description && <p>{description}</p>}
			{state.notice && (
				<Notice status={state.notice.status} isDismissible={false}>
					{state.notice.message}
				</Notice>
			)}
			<fieldset disabled={state.busy} className="prc-llms-txt-fields">
				<legend className="screen-reader-text">{title}</legend>
				{children}
				<Button
					__next40pxDefaultSize
					variant="primary"
					onClick={() => void state.save()}
					isBusy={state.busy}
					disabled={state.busy}
				>
					{sprintf(
						/* translators: %s: Settings section name. */
						__('Save %s', 'prc-llms-txt'),
						title
					)}
				</Button>
			</fieldset>
		</section>
	);
}
