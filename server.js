const Hapi = require('@hapi/hapi');
const routes = require('./src/routes/books');

const init = async () => {
  const server = Hapi.server({
    port: 9000,
    host: 'localhost',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  // Routes
  server.route(routes);

  // Root endpoint
  server.route({
    method: 'GET',
    path: '/',
    handler: (request, h) => {
      return h.response({
        status: 'success',
        message: 'Bookshelf API is running!',
        timestamp: new Date().toISOString()
      });
    }
  });

  // 404 handler
  server.route({
    method: '*',
    path: '/{any*}',
    handler: (request, h) => {
      return h.response({
        status: 'fail',
        message: 'Route not found'
      }).code(404);
    }
  });

  await server.start();
  console.log(`Server running on ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.log(err);
  process.exit(1);
});

init();