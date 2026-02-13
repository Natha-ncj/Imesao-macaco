import fastify from 'fastify';

const servidor =  fastify(); 

servidor.get('/usuarios', () => {
    return 'Hello world!'
});

servidor.listen({
    port:3000 
})