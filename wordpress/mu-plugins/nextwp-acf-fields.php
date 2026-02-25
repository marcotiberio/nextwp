<?php
/**
 * NextWP — ACF Flexible Content Field Registration
 *
 * Drop this file into wp-content/mu-plugins/ to auto-register
 * all ACF field groups used by the Next.js frontend.
 *
 * Requires: ACF Pro + WPGraphQL for ACF
 */

if ( ! defined( 'ABSPATH' ) ) exit;

add_action( 'acf/include_fields', function () {
    if ( ! function_exists( 'acf_add_local_field_group' ) ) return;

    // ──────────────────────────────────────────────
    // Page — Flexible Content
    // ──────────────────────────────────────────────
    acf_add_local_field_group( [
        'key'      => 'group_flexible_content',
        'title'    => 'Flexible Content',
        'fields'   => [
            [
                'key'          => 'field_flexible_content',
                'label'        => 'Page Builder',
                'name'         => 'flexibleContent',
                'type'         => 'flexible_content',
                'layouts'      => [

                    // ── Hero Image ──
                    [
                        'key'        => 'layout_hero_image',
                        'name'       => 'heroImage',
                        'label'      => 'Hero Image',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_hero_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                                'required' => 1,
                            ],
                            [
                                'key'   => 'field_hero_subheading',
                                'label' => 'Subheading',
                                'name'  => 'subheading',
                                'type'  => 'text',
                            ],
                            [
                                'key'          => 'field_hero_image',
                                'label'        => 'Image',
                                'name'         => 'image',
                                'type'         => 'image',
                                'return_format' => 'array',
                                'required'     => 1,
                            ],
                            [
                                'key'     => 'field_hero_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'dark',
                            ],
                        ],
                    ],

                    // ── Block WYSIWYG ──
                    [
                        'key'        => 'layout_block_wysiwyg',
                        'name'       => 'blockWysiwyg',
                        'label'      => 'WYSIWYG Content',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_wysiwyg_content',
                                'label' => 'Content',
                                'name'  => 'content',
                                'type'  => 'wysiwyg',
                                'required' => 1,
                            ],
                            [
                                'key'     => 'field_wysiwyg_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'light',
                            ],
                        ],
                    ],

                    // ── Block Image + Text ──
                    [
                        'key'        => 'layout_block_image_text',
                        'name'       => 'blockImageText',
                        'label'      => 'Image + Text',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_imgtext_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                                'required' => 1,
                            ],
                            [
                                'key'   => 'field_imgtext_text',
                                'label' => 'Text',
                                'name'  => 'text',
                                'type'  => 'wysiwyg',
                                'required' => 1,
                            ],
                            [
                                'key'          => 'field_imgtext_image',
                                'label'        => 'Image',
                                'name'         => 'image',
                                'type'         => 'image',
                                'return_format' => 'array',
                                'required'     => 1,
                            ],
                            [
                                'key'     => 'field_imgtext_position',
                                'label'   => 'Image Position',
                                'name'    => 'imagePosition',
                                'type'    => 'select',
                                'choices' => [ 'left' => 'Left', 'right' => 'Right' ],
                                'default_value' => 'left',
                            ],
                            [
                                'key'     => 'field_imgtext_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'light',
                            ],
                        ],
                    ],

                    // ── Block Accordion ──
                    [
                        'key'        => 'layout_block_accordion',
                        'name'       => 'blockAccordion',
                        'label'      => 'Accordion',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_accordion_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'        => 'field_accordion_items',
                                'label'      => 'Items',
                                'name'       => 'items',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'block',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_accordion_item_title',
                                        'label' => 'Title',
                                        'name'  => 'title',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_accordion_item_content',
                                        'label' => 'Content',
                                        'name'  => 'content',
                                        'type'  => 'wysiwyg',
                                        'required' => 1,
                                    ],
                                ],
                            ],
                            [
                                'key'     => 'field_accordion_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'light',
                            ],
                        ],
                    ],

                    // ── Block Buttons ──
                    [
                        'key'        => 'layout_block_buttons',
                        'name'       => 'blockButtons',
                        'label'      => 'Buttons',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'        => 'field_buttons_list',
                                'label'      => 'Buttons',
                                'name'       => 'buttons',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'table',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_button_label',
                                        'label' => 'Label',
                                        'name'  => 'label',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_button_url',
                                        'label' => 'URL',
                                        'name'  => 'url',
                                        'type'  => 'url',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'     => 'field_button_style',
                                        'label'   => 'Style',
                                        'name'    => 'style',
                                        'type'    => 'select',
                                        'choices' => [ 'primary' => 'Primary', 'secondary' => 'Secondary' ],
                                        'default_value' => 'primary',
                                    ],
                                ],
                            ],
                            [
                                'key'     => 'field_buttons_alignment',
                                'label'   => 'Alignment',
                                'name'    => 'alignment',
                                'type'    => 'select',
                                'choices' => [ 'left' => 'Left', 'center' => 'Center', 'right' => 'Right' ],
                                'default_value' => 'left',
                            ],
                        ],
                    ],

                    // ── Block Spacer ──
                    [
                        'key'        => 'layout_block_spacer',
                        'name'       => 'blockSpacer',
                        'label'      => 'Spacer',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'     => 'field_spacer_size',
                                'label'   => 'Size',
                                'name'    => 'size',
                                'type'    => 'select',
                                'choices' => [
                                    'xs'  => 'Extra Small (15px)',
                                    'sm'  => 'Small (30px)',
                                    'md'  => 'Medium (50px)',
                                    'lg'  => 'Large (75px)',
                                    'xl'  => 'Extra Large (100px)',
                                    'xxl' => 'XXL (120px)',
                                ],
                                'default_value' => 'md',
                                'required' => 1,
                            ],
                        ],
                    ],

                    // ── Block Video Header ──
                    [
                        'key'        => 'layout_block_video_header',
                        'name'       => 'blockVideoHeader',
                        'label'      => 'Video Header',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_vidheader_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                                'required' => 1,
                            ],
                            [
                                'key'   => 'field_vidheader_url',
                                'label' => 'Video URL',
                                'name'  => 'videoUrl',
                                'type'  => 'url',
                                'required' => 1,
                            ],
                            [
                                'key'          => 'field_vidheader_poster',
                                'label'        => 'Poster Image',
                                'name'         => 'posterImage',
                                'type'         => 'image',
                                'return_format' => 'array',
                            ],
                            [
                                'key'     => 'field_vidheader_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'dark',
                            ],
                        ],
                    ],

                    // ── Block Project Grid (portfolio) ──
                    [
                        'key'        => 'layout_block_project_grid',
                        'name'       => 'blockProjectGrid',
                        'label'      => 'Project Grid',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_projgrid_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'   => 'field_projgrid_subheading',
                                'label' => 'Subheading',
                                'name'  => 'subheading',
                                'type'  => 'text',
                            ],
                            [
                                'key'        => 'field_projgrid_projects',
                                'label'      => 'Projects',
                                'name'       => 'projects',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'block',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_project_title',
                                        'label' => 'Title',
                                        'name'  => 'title',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_project_description',
                                        'label' => 'Description',
                                        'name'  => 'description',
                                        'type'  => 'textarea',
                                        'rows'  => 3,
                                    ],
                                    [
                                        'key'          => 'field_project_image',
                                        'label'        => 'Image',
                                        'name'         => 'image',
                                        'type'         => 'image',
                                        'return_format' => 'array',
                                        'required'     => 1,
                                    ],
                                    [
                                        'key'   => 'field_project_url',
                                        'label' => 'Project URL',
                                        'name'  => 'url',
                                        'type'  => 'url',
                                    ],
                                    [
                                        'key'        => 'field_project_tags',
                                        'label'      => 'Tags',
                                        'name'       => 'tags',
                                        'type'       => 'repeater',
                                        'layout'     => 'table',
                                        'sub_fields' => [
                                            [
                                                'key'   => 'field_project_tag',
                                                'label' => 'Tag',
                                                'name'  => 'tag',
                                                'type'  => 'text',
                                            ],
                                        ],
                                    ],
                                ],
                            ],
                            [
                                'key'     => 'field_projgrid_columns',
                                'label'   => 'Columns',
                                'name'    => 'columns',
                                'type'    => 'select',
                                'choices' => [ '2' => '2 Columns', '3' => '3 Columns' ],
                                'default_value' => '3',
                            ],
                        ],
                    ],

                    // ── Block Team ──
                    [
                        'key'        => 'layout_block_team',
                        'name'       => 'blockTeam',
                        'label'      => 'Team',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_team_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'        => 'field_team_members',
                                'label'      => 'Team Members',
                                'name'       => 'members',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'block',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_member_name',
                                        'label' => 'Name',
                                        'name'  => 'name',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_member_role',
                                        'label' => 'Role',
                                        'name'  => 'role',
                                        'type'  => 'text',
                                    ],
                                    [
                                        'key'          => 'field_member_photo',
                                        'label'        => 'Photo',
                                        'name'         => 'photo',
                                        'type'         => 'image',
                                        'return_format' => 'array',
                                        'required'     => 1,
                                    ],
                                    [
                                        'key'   => 'field_member_bio',
                                        'label' => 'Bio',
                                        'name'  => 'bio',
                                        'type'  => 'textarea',
                                        'rows'  => 3,
                                    ],
                                ],
                            ],
                        ],
                    ],

                    // ── Block Services ──
                    [
                        'key'        => 'layout_block_services',
                        'name'       => 'blockServices',
                        'label'      => 'Services',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_services_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'   => 'field_services_subheading',
                                'label' => 'Subheading',
                                'name'  => 'subheading',
                                'type'  => 'text',
                            ],
                            [
                                'key'        => 'field_services_items',
                                'label'      => 'Services',
                                'name'       => 'services',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'block',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_service_title',
                                        'label' => 'Title',
                                        'name'  => 'title',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_service_description',
                                        'label' => 'Description',
                                        'name'  => 'description',
                                        'type'  => 'textarea',
                                        'rows'  => 3,
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_service_icon',
                                        'label' => 'Icon Name',
                                        'name'  => 'icon',
                                        'type'  => 'text',
                                        'instructions' => 'CSS class or icon name (e.g. "design", "code", "strategy")',
                                    ],
                                ],
                            ],
                            [
                                'key'     => 'field_services_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'light',
                            ],
                        ],
                    ],

                    // ── Block Testimonials ──
                    [
                        'key'        => 'layout_block_testimonials',
                        'name'       => 'blockTestimonials',
                        'label'      => 'Testimonials',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_testimonials_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'        => 'field_testimonials_items',
                                'label'      => 'Testimonials',
                                'name'       => 'testimonials',
                                'type'       => 'repeater',
                                'required'   => 1,
                                'layout'     => 'block',
                                'sub_fields' => [
                                    [
                                        'key'   => 'field_testimonial_quote',
                                        'label' => 'Quote',
                                        'name'  => 'quote',
                                        'type'  => 'textarea',
                                        'rows'  => 4,
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_testimonial_author',
                                        'label' => 'Author',
                                        'name'  => 'author',
                                        'type'  => 'text',
                                        'required' => 1,
                                    ],
                                    [
                                        'key'   => 'field_testimonial_role',
                                        'label' => 'Role / Company',
                                        'name'  => 'role',
                                        'type'  => 'text',
                                    ],
                                ],
                            ],
                        ],
                    ],

                    // ── Block Contact Info ──
                    [
                        'key'        => 'layout_block_contact_info',
                        'name'       => 'blockContactInfo',
                        'label'      => 'Contact Info',
                        'display'    => 'block',
                        'sub_fields' => [
                            [
                                'key'   => 'field_contact_heading',
                                'label' => 'Heading',
                                'name'  => 'heading',
                                'type'  => 'text',
                            ],
                            [
                                'key'   => 'field_contact_text',
                                'label' => 'Text',
                                'name'  => 'text',
                                'type'  => 'wysiwyg',
                            ],
                            [
                                'key'   => 'field_contact_email',
                                'label' => 'Email',
                                'name'  => 'email',
                                'type'  => 'email',
                            ],
                            [
                                'key'   => 'field_contact_phone',
                                'label' => 'Phone',
                                'name'  => 'phone',
                                'type'  => 'text',
                            ],
                            [
                                'key'   => 'field_contact_address',
                                'label' => 'Address',
                                'name'  => 'address',
                                'type'  => 'textarea',
                                'rows'  => 3,
                            ],
                            [
                                'key'     => 'field_contact_form_id',
                                'label'   => 'Gravity Form ID',
                                'name'    => 'formId',
                                'type'    => 'number',
                                'instructions' => 'Optional: include a Gravity Form below the contact info',
                            ],
                            [
                                'key'     => 'field_contact_theme',
                                'label'   => 'Theme',
                                'name'    => 'theme',
                                'type'    => 'select',
                                'choices' => [ 'light' => 'Light', 'dark' => 'Dark' ],
                                'default_value' => 'light',
                            ],
                        ],
                    ],

                ],
                'button_label' => 'Add Section',
                'min'          => '',
                'max'          => '',
            ],
        ],
        'location'  => [
            [
                [
                    'param'    => 'post_type',
                    'operator' => '==',
                    'value'    => 'page',
                ],
            ],
        ],
        'show_in_graphql'       => 1,
        'graphql_field_name'    => 'flexibleContent',
        'menu_order'            => 0,
        'position'              => 'normal',
        'style'                 => 'default',
        'label_placement'       => 'top',
        'instruction_placement' => 'label',
        'hide_on_screen'        => [ 'the_content' ],
        'active'                => true,
    ] );
} );
