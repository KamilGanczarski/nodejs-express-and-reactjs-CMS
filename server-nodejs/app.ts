// Express
import express from 'express';
import { PORT } from './config/config';

// Env
import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });

// Implement middleware
import middlewareExpress from './middleware/express';

// Middleware
import { notFoundMiddleware } from './middleware/not-found';
import { errorHandlerMiddleware } from './middleware/error-handler';

// Routers
import RoutesAuthorization from './routes/authorization';
import RoutesUser from './routes/user';
import RoutesRole from './routes/role';
import RoutesPermission from './routes/permission';
import RoutesPage from './routes/page';
import RoutesComponent from './routes/component';
import RoutesContent from './routes/content';
import RoutesFile from './routes/file';

const app: express.Application = express();
middlewareExpress(app);

app.use('/api/v1/auth', RoutesAuthorization);
app.use('/api/v1/users', RoutesUser);
app.use('/api/v1/roles', RoutesRole);
app.use('/api/v1/permissions', RoutesPermission);
app.use('/api/v1/pages', RoutesPage);
app.use('/api/v1/components', RoutesComponent);
app.use('/api/v1/content', RoutesContent);
app.use('/api/v1/file', RoutesFile);

// Middleware
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const start = async () => {
  try { 
    app.listen(PORT, () =>
      console.log(`Server is listening on port ${PORT}...`)
    );
  } catch (error) {
    console.log(error);
  }
}

start();
