import { Client } from 'pg';

const client = new Client({
  connectionString: process.env.POSTGRESQL_URI
});

client.connect();

export const query = (text: string, params: any[]): any => {
  return new Promise((resolve, reject) => {
    client.query(text, params, (err: Error | null, res: any) => {
      if (err) {
        return reject(err);
      }
      resolve(res.rows)
    })
  });
}
