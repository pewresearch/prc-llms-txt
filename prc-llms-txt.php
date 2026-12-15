<?php
/**
 * PRC LLMs.txt
 *
 * @package           PRC_Llms_Txt
 * @author            Pew Research Center
 * @copyright         2026 Pew Research Center
 * @license           GPL-2.0-or-later
 *
 * @wordpress-plugin
 * Plugin Name:       PRC LLMs.txt
 * Plugin URI:        https://github.com/pewresearch/prc-platform
 * Description:       Serve the site-wide /llms.txt agent index and its settings for Content for Agents.
 * Version:           1.0.0
 * Requires at least: 7.0
 * Requires PHP:      8.2
 * Author:            Pew Research Center
 * Author URI:        https://pewresearch.org
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       prc-llms-txt
 */

namespace PRC\Platform\Llms_Txt;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die;
}
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Content for Agents must load first. See client-mu-plugins/content-for-agents.php.
if ( ! defined( 'CONTENT_FOR_AGENTS_FILE' ) || defined( 'PRC_LLMS_TXT_FILE' ) ) {
	return;
}

define( 'PRC_LLMS_TXT_FILE', __FILE__ );
define( 'PRC_LLMS_TXT_DIR', __DIR__ );
define( 'PRC_LLMS_TXT_VERSION', '1.0.0' );

/**
 * The core bootstrap class that registers the index, its cache invalidation, and its settings.
 *
 * Loading the classes now, not on plugins_loaded, matters. PRC plugins that load
 * alphabetically before this one check for them while WordPress includes them.
 */
require plugin_dir_path( __FILE__ ) . 'includes/class-bootstrap.php';
Bootstrap::load_dependencies();

// Register hooks before the base plugin initializes at priority 10.
add_action(
	'plugins_loaded',
	static function (): void {
		( new Bootstrap() )->run();
	},
	5
);
