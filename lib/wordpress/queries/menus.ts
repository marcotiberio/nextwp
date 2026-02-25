import { gql } from "graphql-request";

export const GET_MENU = gql`
  query GetMenu($location: MenuLocationEnum!) {
    menus(where: { location: $location }) {
      nodes {
        menuItems(first: 50) {
          nodes {
            id
            label
            url
            path
            target
            parentId
            childItems {
              nodes {
                id
                label
                url
                path
                target
              }
            }
          }
        }
      }
    }
  }
`;
