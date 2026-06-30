import type { Schema, Struct } from '@strapi/strapi';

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
    name: Schema.Attribute.String;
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
      'elements.link': ElementsLink;
      'elements.partners': ElementsPartners;
      'elements.process-steps': ElementsProcessSteps;
      'elements.repeatable-component': ElementsRepeatableComponent;
      'elements.value-props': ElementsValueProps;
    }
  }
}
