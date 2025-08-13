const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getAllCourses() {
    try {
        const courses = await prisma.courses.findMany();
        console.log('Todos os cursos:', courses);
    } catch (error) {
        console.error('Erro ao buscar cursos:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Exemplo de uso
getAllCourses();
