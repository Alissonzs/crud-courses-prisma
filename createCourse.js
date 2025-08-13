const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createCourse(data) {
    try {
        const course = await prisma.courses.create({ data });
        console.log('Curso criado:', course);
    } catch (error) {
        console.error('Erro ao criar curso:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Exemplo de uso
createCourse({ name: 'Curso de Node.js', description: 'Aprenda Node.js do básico ao avançado' });
