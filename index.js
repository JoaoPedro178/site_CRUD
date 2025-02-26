const http = require('http');
const url = require('url');
const handleRequest = require('./request-handler.js');
const utilities = require('./utilities.js');
const fs = require('fs');

const routes = {
    '/message-app/messages': handleRequest
};

const server = http.createServer((request, response) => {
    const urlPaths = url.parse(request.url);
    const route = routes[parts.pathname];
});

server.listen(5500, '127.0.0.1', () => {
    console.log('Servidor inicializado');
})