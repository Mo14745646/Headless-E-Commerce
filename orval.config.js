module.exports = {
  ecommerce: {
    input: {
      target: './swagger.json',
    },
    output: {
      mode: 'tags-split',
      workspace: 'api/generated',
      target: 'endpoints.ts',
      schemas: 'models',
      client: 'react-query',
      mock: false,
      baseUrl: 'http://localhost:5228',
      override: {
        mutator: {
          path: '../../services/axios-instance.ts',
          name: 'customInstance',
        },
      },
    },
  },
};
