# nodejs-express-and-reactjs-CMS
CMS Python with FastAPI or Node.js with Express.js in backend and React, Bootstrap, Sass in frontend

<h3>Development setup</h3>
<h4>Clone the repository</h4>

Cloning
```
git clone https://github.com/KamilGanczarski/nodejs-express-and-reactjs-CMS.git
```

Open directory of the project
```
cd nodejs-express-and-reactjs-CMS
```

<h4>Docker database and Redis setup</h4>

Both
```
$ docker compose up -d
```

Import database for Python server
```
$ docker exec -i postgres psql -h localhost near-cms < server-python/app/db/migration/init_db.sql black
$ docker exec -i postgres psql -h localhost near-cms < server-python/app/db/migration/insert_data.sql black
```

Import database for Node.js server
```
$ docker exec -i postgres psql -h localhost near-cms < server-nodejs/db/migration/init_db.sql black
$ docker exec -i postgres psql -h localhost near-cms < server-nodejs/db/migration/insert_data.sql black
```

<h4>Install dependencies and run Python server</h4>

```
cd server-python
$ uv sync
$ uv run bash scripts/prestart.sh
$ uv run fastapi dev
```

<h4>Install dependencies and run Node.js server</h4>

```
cd server-nodejs
npm install
npm run dev
```

<h4>Install dependencies and run React frontend</h4>

```
cd client
npm install
npm run dev
```
