import type { Schema, Struct } from '@strapi/strapi';

export interface ElementsAdatok extends Struct.ComponentSchema {
  collectionName: 'components_elements_adatoks';
  info: {
    displayName: 'adatok';
  };
  attributes: {
    email: Schema.Attribute.String;
    facebook: Schema.Attribute.String;
    szekhely: Schema.Attribute.String;
    telefon: Schema.Attribute.String;
  };
}

export interface ElementsCards extends Struct.ComponentSchema {
  collectionName: 'components_elements_cards';
  info: {
    displayName: 'cards';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    foundedText: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsExperienceStat extends Struct.ComponentSchema {
  collectionName: 'components_elements_experience_stats';
  info: {
    displayName: 'experienceStat';
  };
  attributes: {
    iconName: Schema.Attribute.String;
    number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsGallerySection extends Struct.ComponentSchema {
  collectionName: 'components_elements_gallery_sections';
  info: {
    displayName: 'gallery_section';
  };
  attributes: {};
}

export interface ElementsHeroComponents extends Struct.ComponentSchema {
  collectionName: 'components_elements_hero_components';
  info: {
    displayName: 'hero_components';
  };
  attributes: {};
}

export interface ElementsHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_elements_hero_sections';
  info: {
    displayName: 'hero_section';
  };
  attributes: {
    hero_box_left_text: Schema.Attribute.String;
    hero_box_right_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    hero_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    hero_left_button: Schema.Attribute.String;
    hero_title: Schema.Attribute.String;
    stats_description: Schema.Attribute.String;
    stats_number: Schema.Attribute.String;
    stats_text: Schema.Attribute.String;
  };
}

export interface ElementsIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_elements_intro_sections';
  info: {
    displayName: 'intro_section';
  };
  attributes: {
    intro_description: Schema.Attribute.Text;
    intro_title_first: Schema.Attribute.String;
    intro_title_second: Schema.Attribute.String;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    displayName: 'Link';
    icon: 'archive';
  };
  attributes: {
    is_external: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface ElementsPartners extends Struct.ComponentSchema {
  collectionName: 'components_elements_partners';
  info: {
    displayName: 'partners';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface ElementsProcessSteps extends Struct.ComponentSchema {
  collectionName: 'components_elements_process_steps';
  info: {
    displayName: 'processSteps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    stepNumber: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsRepeatableComponent extends Struct.ComponentSchema {
  collectionName: 'components_elements_repeatable_components';
  info: {
    displayName: 'Repeatable component';
  };
  attributes: {
    partners: Schema.Attribute.Component<'elements.partners', true>;
    processSteps: Schema.Attribute.Component<'elements.process-steps', true>;
    valueProps: Schema.Attribute.Component<'elements.value-props', true>;
  };
}

export interface ElementsShowcaseSection extends Struct.ComponentSchema {
  collectionName: 'components_elements_showcase_sections';
  info: {
    displayName: 'showcase_section';
  };
  attributes: {
    center_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    left_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    right_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface ElementsValueCards extends Struct.ComponentSchema {
  collectionName: 'components_elements_value_cards';
  info: {
    displayName: 'valueCards';
  };
  attributes: {
    description: Schema.Attribute.String;
    iconName: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsValueProps extends Struct.ComponentSchema {
  collectionName: 'components_elements_value_props';
  info: {
    displayName: 'valueProps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'elements.adatok': ElementsAdatok;
      'elements.cards': ElementsCards;
      'elements.experience-stat': ElementsExperienceStat;
      'elements.gallery-section': ElementsGallerySection;
      'elements.hero-components': ElementsHeroComponents;
      'elements.hero-section': ElementsHeroSection;
      'elements.intro-section': ElementsIntroSection;
      'elements.link': ElementsLink;
      'elements.partners': ElementsPartners;
      'elements.process-steps': ElementsProcessSteps;
      'elements.repeatable-component': ElementsRepeatableComponent;
      'elements.showcase-section': ElementsShowcaseSection;
      'elements.value-cards': ElementsValueCards;
      'elements.value-props': ElementsValueProps;
    }
  }
}
