const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updateCourse(id, data) {
    try {
        const course = await prisma.courses.update({
            where: { id: Number(id) },
            data,
        });
        console.log('Curso atualizado:', course);
    } catch (error) {
        console.error('Erro ao atualizar curso:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Exemplo de uso
updateCourse(1, { name: 'Curso de Node.js Atualizado' });
