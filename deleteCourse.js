const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function deleteCourse(id) {
    try {
        const course = await prisma.courses.delete({
            where: { id: Number(id) },
        });
        console.log('Curso deletado:', course);
    } catch (error) {
        console.error('Erro ao deletar curso:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Exemplo de uso
deleteCourse(1);
