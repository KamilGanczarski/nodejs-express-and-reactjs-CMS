import { BadRequestError } from './bad-request';

/**
 * If undefined or null value throw error
 * @param  {...any} args Arguments to check
 */
export const requireProvidedValues = (...args: any[]) => {
  for (let i = 0; i < args.length; i++) {
    if (!args[i]) {
      throw new BadRequestError('Please provide all values');
    }
  }
}
