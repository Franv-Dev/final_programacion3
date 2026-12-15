import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      price
      stock
    }
  }
`;

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      name
      price
      stock
    }
  }
`;

export const UPDATE_STOCK = gql`
  mutation UpdateStock($id: Int!, $stock: Int!) {
    updateStock(id: $id, stock: $stock) {
      id
      stock
    }
  }
`;
