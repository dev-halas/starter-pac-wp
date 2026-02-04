<!DOCTYPE html>
<html <?php language_attributes();?>>
	<head>
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<?php if(is_search()):?>
			<meta name="robots" content="noindex, nofollow" />
		<?php endif;?>
		
		<?php wp_head() ?>
		<title><?php echo bloginfo('name'); echo ' - '; bloginfo('description');?></title> 
		<meta charset="<?php bloginfo('charset')?>" />
	</head>
	

	<body <?php body_class()?>>
		<header class="header">
			<div class="headerInner container">
				<a href="<?php echo esc_url(home_url('/')) ?>">
					<h3><strong>PA<span style="font-size: 32px;">C.</span></strong></h3>
				</a>
				<div class="hamburger">
					<div class="toggle">
						<div class="bar bar--top"></div>
						<div class="bar bar--middle"></div>
						<div class="bar bar--bottom"></div>
					</div>
				</div>
			</div>
			<nav class="navbar">
				<?php wp_nav_menu(['theme_location' => 'main_nav']); ?>
			</nav>
		</header>




