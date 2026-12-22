import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import flash from 'connect-flash';
import cors from 'cors';
import fileupload from 'express-fileupload';
import bodyParser from 'body-parser';

export default (app: express.Application) => {
  // Morgan
  app.use(morgan('dev'));

  // Cookie parser
  app.use(cookieParser(process.env.JWT_SECRET));

  // Body parser
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  // Cors
  app.use(cors({
      credentials: true,
      origin: process.env.FRONTEND_HOST?.split(", ")
  }));

  // Flash
  app.use(flash());

  // Upload files
  app.use(fileupload());
}
