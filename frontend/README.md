# Frontend Autéllo Barskiy

Vite + TypeScript. Сборка попадает в `nginx/html/` для Nginx.

```bash
cd frontend
npm install
npm run build
```

На сервере без npm:

```bash
docker run --rm -v "$(pwd)/..":/workspace -w /workspace/frontend node:20-alpine sh -c "npm install && npm run build"
```

После сборки перезагрузка Nginx не нужна — статика монтируется с хоста.
