import { createServer } from 'node:http';

const server = createServer((request, response) => {
  response.statusCode = 200;
  response.setHeader('Content-Type', 'text/plain');
  console.log(request.url);
  if (request.method === 'GET') {
    response.statusCode = 200;
    response.end('Home');
  } else if (request.method === 'POST') {
    response.statusCode = 201;
    response.end('Produtos');
  } else {
    response.statusCode = 404;
    response.end('Página não Encontrada!');
  }
  console.log(request.method);
});

server.listen(3000, () => {
  console.log('Server rodando em: http://localhost:3000');
});
