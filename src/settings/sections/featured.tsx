import { Button, Notice, Spinner, TextControl } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import OrderButtons from '../components/order-buttons';
import Section from '../components/section';
import usePostSearch from '../hooks/use-post-search';
import useSection from '../hooks/use-section';

import type { ResolvedPost, SectionProps } from '../types';

export default function Featured({
	settings,
	resolved,
	onSaved,
	saveSettings,
}: SectionProps & { resolved: ResolvedPost[] }) {
	const state = useSection(
		{ featured_posts: settings.featured_posts },
		onSaved,
		saveSettings
	);
	const {
		records,
		query,
		setSearchQuery,
		results,
		page,
		setPage,
		more,
		loading,
		error,
	} = usePostSearch(resolved);
	const ids = state.draft.featured_posts;
	return (
		<Section
			title={__('Featured posts', 'prc-llms-txt')}
			state={state}
			description={__(
				'Select public posts and arrange their order. With no selection, recent posts are shown. Password-protected posts are excluded.',
				'prc-llms-txt'
			)}
		>
			<TextControl
				__nextHasNoMarginBottom
				__next40pxDefaultSize
				label={__('Search published posts', 'prc-llms-txt')}
				value={query}
				onChange={setSearchQuery}
				autoComplete="off"
			/>
			<div aria-live="polite">
				{loading && <Spinner />}
				{error && (
					<Notice status="error" isDismissible={false}>
						{error}
					</Notice>
				)}
				{query.trim() && !loading && !error && !results.length && (
					<p>{__('No posts found.', 'prc-llms-txt')}</p>
				)}
			</div>
			<ul className="prc-llms-txt-search-results">
				{results.map((post) => (
					<li key={post.id}>
						<Button
							variant="link"
							disabled={ids.includes(post.id)}
							onClick={() => {
								state.setDraft({
									featured_posts: [...ids, post.id],
								});
								setSearchQuery('');
							}}
						>
							{post.title || __('Untitled post', 'prc-llms-txt')}
						</Button>
						<p>{post.excerpt}</p>
					</li>
				))}
			</ul>
			{query.trim() && more && !error && (
				<Button
					__next40pxDefaultSize
					variant="secondary"
					disabled={loading}
					onClick={() => setPage(page + 1)}
				>
					{__('More results', 'prc-llms-txt')}
				</Button>
			)}
			<ol className="prc-llms-txt-list">
				{ids.map((id, index) => {
					const label =
						records[id]?.title ||
						sprintf(
							/* translators: %d: Post ID. */
							__('Post %d (unavailable)', 'prc-llms-txt'),
							id
						);
					return (
						<li key={id}>
							<strong>{label}</strong>
							<OrderButtons
								items={ids}
								index={index}
								onChange={(next) =>
									state.setDraft({ featured_posts: next })
								}
								label={label}
							/>
						</li>
					);
				})}
			</ol>
		</Section>
	);
}
