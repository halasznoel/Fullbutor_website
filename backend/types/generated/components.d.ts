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
      'elements.link': ElementsLink;
      'elements.partners': ElementsPartners;
      'elements.process-steps': ElementsProcessSteps;
      'elements.repeatable-component': ElementsRepeatableComponent;
      'elements.value-cards': ElementsValueCards;
      'elements.value-props': ElementsValueProps;
    }
  }
}
