import { gql } from "graphql-request";

/**
 * Fragments shared between page queries.
 * Adjust the fieldGroupName values to match your ACF field group names.
 */
const FLEXIBLE_CONTENT_FRAGMENT = gql`
  fragment FlexibleContentFields on Page_Flexiblecontent {
    components {
      ... on Page_Flexiblecontent_Components_HeroImage {
        fieldGroupName
        heading
        subheading
        image {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockWysiwyg {
        fieldGroupName
        content
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockImageText {
        fieldGroupName
        heading
        text
        image {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
        imagePosition
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockAccordion {
        fieldGroupName
        heading
        items {
          title
          content
        }
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockButtons {
        fieldGroupName
        buttons {
          label
          url
          style
        }
        alignment
      }
      ... on Page_Flexiblecontent_Components_BlockSpacer {
        fieldGroupName
        size
      }
      ... on Page_Flexiblecontent_Components_BlockVideoHeader {
        fieldGroupName
        heading
        videoUrl
        posterImage {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockProjectGrid {
        fieldGroupName
        heading
        subheading
        projects {
          title
          description
          image {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
          url
          tags {
            tag
          }
        }
        columns
      }
      ... on Page_Flexiblecontent_Components_BlockTeam {
        fieldGroupName
        heading
        members {
          name
          role
          photo {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
          bio
        }
      }
      ... on Page_Flexiblecontent_Components_BlockServices {
        fieldGroupName
        heading
        subheading
        services {
          title
          description
          icon
        }
        theme
      }
      ... on Page_Flexiblecontent_Components_BlockTestimonials {
        fieldGroupName
        heading
        testimonials {
          quote
          author
          role
        }
      }
      ... on Page_Flexiblecontent_Components_BlockContactInfo {
        fieldGroupName
        heading
        text
        email
        phone
        address
        formId
        theme
      }
    }
  }
`;

export const GET_PAGE_BY_SLUG = gql`
  ${FLEXIBLE_CONTENT_FRAGMENT}
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      slug
      title
      content
      uri
      seo {
        title
        metaDesc
        opengraphImage {
          sourceUrl
        }
      }
      flexibleContent {
        ...FlexibleContentFields
      }
    }
  }
`;

export const GET_ALL_PAGES = gql`
  query GetAllPages {
    pages(first: 100, where: { status: PUBLISH }) {
      nodes {
        slug
        uri
        modified
      }
    }
  }
`;

export const GET_FRONTPAGE = gql`
  ${FLEXIBLE_CONTENT_FRAGMENT}
  query GetFrontPage {
    page(id: "/", idType: URI) {
      id
      slug
      title
      content
      uri
      seo {
        title
        metaDesc
        opengraphImage {
          sourceUrl
        }
      }
      flexibleContent {
        ...FlexibleContentFields
      }
    }
  }
`;
