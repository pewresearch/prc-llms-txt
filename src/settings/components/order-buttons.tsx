import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

export default function OrderButtons<T>({
	items,
	index,
	onChange,
	label,
}: {
	items: T[];
	index: number;
	onChange: (items: T[]) => void;
	label: string;
}) {
	const move = (offset: number) => {
		const next = [...items];
		[next[index], next[index + offset]] = [
			next[index + offset],
			next[index],
		];
		onChange(next);
	};
	return (
		<div className="prc-llms-txt-actions">
			<Button
				__next40pxDefaultSize
				variant="secondary"
				disabled={index === 0}
				onClick={() => move(-1)}
				aria-label={sprintf(
					/* translators: %s: Item title. */
					__('Move %s up', 'prc-llms-txt'),
					label
				)}
			>
				{__('Move up', 'prc-llms-txt')}
			</Button>
			<Button
				__next40pxDefaultSize
				variant="secondary"
				disabled={index === items.length - 1}
				onClick={() => move(1)}
				aria-label={sprintf(
					/* translators: %s: Item title. */
					__('Move %s down', 'prc-llms-txt'),
					label
				)}
			>
				{__('Move down', 'prc-llms-txt')}
			</Button>
			<Button
				__next40pxDefaultSize
				variant="tertiary"
				isDestructive
				onClick={() => onChange(items.filter((_, i) => i !== index))}
				aria-label={sprintf(
					/* translators: %s: Item title. */
					__('Remove %s', 'prc-llms-txt'),
					label
				)}
			>
				{__('Remove', 'prc-llms-txt')}
			</Button>
		</div>
	);
}
