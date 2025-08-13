const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getCourseById(id) {
    try {
        const course = await prisma.courses.findUnique({
            where: { id: Number(id) },
        });
        console.log('Curso encontrado:', course);
    } catch (error) {
        console.error('Erro ao buscar curso:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Exemplo de uso
getCourseById(1);
