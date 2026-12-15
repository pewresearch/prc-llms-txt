<?php
/**
 * Bootstrap class.
 *
 * @package PRC\Platform\Llms_Txt
 */

namespace PRC\Platform\Llms_Txt;

use Content_For_Agents\Block_Markdown_Registry;

/**
 * Registers the /llms.txt index, its cache invalidation, and its settings.
 *
 * Also connects the base plugin's context actions to the block Markdown registry.
 */
class Bootstrap {

	/**
	 * Define the plugin classes.
	 */
	public static function load_dependencies(): void {
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-loader.php';
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-llms-txt.php';
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-llms-txt-cache-invalidator.php';
		require_once plugin_dir_path( __DIR__ ) . 'includes/class-settings.php';
	}

	/**
	 * Register the index, its cache invalidation, and its settings.
	 */
	public function run(): void {
		add_action( 'content_for_agents_set_context', array( Block_Markdown_Registry::class, 'set_context' ) );
		add_action( 'content_for_agents_clear_context', array( Block_Markdown_Registry::class, 'clear_context' ) );

		$loader = new Loader();
		new LLMs_Txt( $loader );
		new Llms_Txt_Cache_Invalidator( $loader );
		new Settings( $loader );
		$loader->run();
	}
}
