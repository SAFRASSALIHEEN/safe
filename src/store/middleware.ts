import { Middleware } from '@reduxjs/toolkit';

export const customMiddleware: Middleware = () => (next) => (action:any) => {
  console.log('Dispatching action:', action.type);
  return next(action);
};
