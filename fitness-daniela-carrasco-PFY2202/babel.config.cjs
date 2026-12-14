const valores = {
  BASE_URL: 'http://localhost/',
  VITE_GRAPHQL_URL: 'http://localhost/graphql',
};

const envDeVite = ({ types: t }) => ({
  visitor: {
    MetaProperty(path) {
      const variable = path.parentPath.parentPath;
      const valor = valores[variable.node.property.name];
      variable.replaceWith(valor ? t.stringLiteral(valor) : t.identifier('undefined'));
    },
  },
});

module.exports = (api) => ({
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  plugins: api.env('test') ? [envDeVite] : [],
});
