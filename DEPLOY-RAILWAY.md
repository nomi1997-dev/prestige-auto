## Railway Deploy

This app is ready to deploy on Railway with SQLite stored on a mounted volume.

### 1. Push the project to GitHub

Make sure this folder is in a GitHub repository.

### 2. Create the Railway project

1. Log in to Railway.
2. Create a new project.
3. Choose `Deploy from GitHub repo`.
4. Select this repository.

### 3. Add a persistent volume

1. In Railway, open the service.
2. Add a volume.
3. Mount it at:

```text
/data
```

### 4. Add environment variables

In the Railway service settings, add:

```text
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-strong-password
DB_PATH=/data/data.db
```

If you prefer a hashed password instead, use `ADMIN_PASSWORD_HASH` instead of `ADMIN_PASSWORD`.

### 5. Deploy

Railway will run:

```text
npm start
```

The app will listen on Railway's provided `PORT` automatically.

### 6. Open the live site

After deploy, Railway will give you a public URL.

Use:

```text
https://your-app-name.up.railway.app/
```

Admin will be at:

```text
https://your-app-name.up.railway.app/admin.html
```

### Notes

- The SQLite database will persist because it is stored on the mounted `/data` volume.
- If `DB_PATH` is not set, the app falls back to the local `data.db` in the project folder.
