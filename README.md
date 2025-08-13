# CRUD de Courses com Prisma Client

Projeto Node.js simples para realizar operações CRUD na tabela Courses usando Prisma Client.

## Estrutura do Projeto

- `src/Courses/`: Scripts para Create, Read, Update e Delete.
- `prisma/schema.prisma`: Definição do modelo e conexão com banco SQLite.

## Como usar

1. Instale as dependências:
```
npm install
```

2. Gere o cliente Prisma:
```
npx prisma generate
```

3. Rode os scripts individualmente para testar:

```bash
node src/Courses/createCourse.js
node src/Courses/getAllCourses.js
node src/Courses/getCourseById.js
node src/Courses/updateCourse.js
node src/Courses/deleteCourse.js
```

## Principais dificuldades encontradas

- Entender a sintaxe e funções do Prisma Client.
- Garantir que o ambiente estivesse configurado com o SQLite.
- Trabalhar com async/await e tratamento de erros.

## Observação

Este projeto não possui rotas nem API, funciona somente via scripts para aprendizado simples.
