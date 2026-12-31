/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {
  'GET /api/words': 'WordController.list',
  'POST /api/words': 'WordController.create',
  'DELETE /api/words/:id': 'WordController.remove',
};
