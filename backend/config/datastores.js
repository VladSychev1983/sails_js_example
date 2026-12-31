const password = encodeURIComponent(process.env.DATABASE_PASSWORD || '');

module.exports.datastores = {
  default: {
    adapter: 'sails-postgresql',
    url: `postgresql://postgres:${password}@localhost:5432/words_db`,
  },
};
