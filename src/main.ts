import logger from 'jet-logger';

import { config } from './env.config';
import server from './server';

/******************************************************************************
                                Constants
******************************************************************************/

const SERVER_START_MESSAGE =
  'Express server started on port: ' + config.port.toString();

/******************************************************************************
                                  Run
******************************************************************************/

// Start the server
server.listen(config.port, (err) => {
  if (!!err) {
    logger.err(err.message);
  } else {
    logger.info(SERVER_START_MESSAGE);
  }
});
