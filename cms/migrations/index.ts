import * as migration_20261214_150410_initial_payload from './20261214_150410_initial_payload';
import * as migration_20261216_144926_editor_content from './20261216_144926_editor_content';
import * as migration_20261216_150021_blob_storage from './20261216_150021_blob_storage';
import * as migration_20261216_152802_homepage_editor from './20261216_152802_homepage_editor';
import * as migration_20261216_153327_homepage_image_blocks from './20261216_153327_homepage_image_blocks';
import * as migration_20261216_154851_manuvision_and_about from './20261216_154851_manuvision_and_about';
import * as migration_20261216_155335_about_professional_section from './20261216_155335_about_professional_section';
import * as migration_20261216_213646_consultation_values from './20261216_213646_consultation_values';
import * as migration_20261217_121443_about_portrait from './20261217_121443_about_portrait';
import * as migration_20261217_122935_contact_fields from './20261217_122935_contact_fields';
import * as migration_20261217_123312_pricing_editor from './20261217_123312_pricing_editor';
import * as migration_20261217_123405_pricing_sentence from './20261217_123405_pricing_sentence';
import * as migration_20261217_123758_treatment_editor from './20261217_123758_treatment_editor';
import * as migration_20261217_125308_pages_editor from './20261217_125308_pages_editor';
import * as migration_20261217_130247_blog_posts from './20261217_130247_blog_posts';
import * as migration_20261217_130432_remaining_pages from './20261217_130432_remaining_pages';
import * as migration_20261217_130502_about_cv from './20261217_130502_about_cv';
import * as migration_20261217_130600_treatment_details from './20261217_130600_treatment_details';
import * as migration_20261217_130653_additional_heroes from './20261217_130653_additional_heroes';
import * as migration_20261217_131022_contact_pricing from './20261217_131022_contact_pricing';
import * as migration_20261217_131341_booking_images from './20261217_131341_booking_images';
import * as migration_20261217_131746_new_treatments from './20261217_131746_new_treatments';

export const migrations = [
  {
    up: migration_20261214_150410_initial_payload.up,
    down: migration_20261214_150410_initial_payload.down,
    name: '20261214_150410_initial_payload',
  },
  {
    up: migration_20261216_144926_editor_content.up,
    down: migration_20261216_144926_editor_content.down,
    name: '20261216_144926_editor_content',
  },
  {
    up: migration_20261216_150021_blob_storage.up,
    down: migration_20261216_150021_blob_storage.down,
    name: '20261216_150021_blob_storage',
  },
  {
    up: migration_20261216_152802_homepage_editor.up,
    down: migration_20261216_152802_homepage_editor.down,
    name: '20261216_152802_homepage_editor',
  },
  {
    up: migration_20261216_153327_homepage_image_blocks.up,
    down: migration_20261216_153327_homepage_image_blocks.down,
    name: '20261216_153327_homepage_image_blocks',
  },
  {
    up: migration_20261216_154851_manuvision_and_about.up,
    down: migration_20261216_154851_manuvision_and_about.down,
    name: '20261216_154851_manuvision_and_about',
  },
  {
    up: migration_20261216_155335_about_professional_section.up,
    down: migration_20261216_155335_about_professional_section.down,
    name: '20261216_155335_about_professional_section',
  },
  {
    up: migration_20261216_213646_consultation_values.up,
    down: migration_20261216_213646_consultation_values.down,
    name: '20261216_213646_consultation_values',
  },
  {
    up: migration_20261217_121443_about_portrait.up,
    down: migration_20261217_121443_about_portrait.down,
    name: '20261217_121443_about_portrait',
  },
  {
    up: migration_20261217_122935_contact_fields.up,
    down: migration_20261217_122935_contact_fields.down,
    name: '20261217_122935_contact_fields',
  },
  {
    up: migration_20261217_123312_pricing_editor.up,
    down: migration_20261217_123312_pricing_editor.down,
    name: '20261217_123312_pricing_editor',
  },
  {
    up: migration_20261217_123405_pricing_sentence.up,
    down: migration_20261217_123405_pricing_sentence.down,
    name: '20261217_123405_pricing_sentence',
  },
  {
    up: migration_20261217_123758_treatment_editor.up,
    down: migration_20261217_123758_treatment_editor.down,
    name: '20261217_123758_treatment_editor',
  },
  {
    up: migration_20261217_125308_pages_editor.up,
    down: migration_20261217_125308_pages_editor.down,
    name: '20261217_125308_pages_editor',
  },
  {
    up: migration_20261217_130247_blog_posts.up,
    down: migration_20261217_130247_blog_posts.down,
    name: '20261217_130247_blog_posts',
  },
  {
    up: migration_20261217_130432_remaining_pages.up,
    down: migration_20261217_130432_remaining_pages.down,
    name: '20261217_130432_remaining_pages',
  },
  {
    up: migration_20261217_130502_about_cv.up,
    down: migration_20261217_130502_about_cv.down,
    name: '20261217_130502_about_cv',
  },
  {
    up: migration_20261217_130600_treatment_details.up,
    down: migration_20261217_130600_treatment_details.down,
    name: '20261217_130600_treatment_details',
  },
  {
    up: migration_20261217_130653_additional_heroes.up,
    down: migration_20261217_130653_additional_heroes.down,
    name: '20261217_130653_additional_heroes',
  },
  {
    up: migration_20261217_131022_contact_pricing.up,
    down: migration_20261217_131022_contact_pricing.down,
    name: '20261217_131022_contact_pricing',
  },
  {
    up: migration_20261217_131341_booking_images.up,
    down: migration_20261217_131341_booking_images.down,
    name: '20261217_131341_booking_images',
  },
  {
    up: migration_20261217_131746_new_treatments.up,
    down: migration_20261217_131746_new_treatments.down,
    name: '20261217_131746_new_treatments'
  },
];
