// // app/api/todos/route.js
// import { NextResponse } from 'next/server';
// import pool from '@/lib/db';

// // GET: Fetch all todos
// export async function GET() {
//   try {
//     const [rows] = await pool.query('SELECT * FROM todos ORDER BY created_at DESC');
//     return NextResponse.json(rows);
//   } catch (error) {
//     return NextResponse.json({ error: 'Database error' }, { status: 500 });
//   }
// }

// // POST: Add a new todo
// export async function POST(request) {
//   try {
//     const { title } = await request.json();
//     if (!title) {
//       return NextResponse.json({ error: 'Title is required' }, { status: 400 });
//     }

//     const [result] = await pool.query(
//       'INSERT INTO todos (title) VALUES (?)',
//       [title]
//     );
//     return NextResponse.json(
//       { id: result.insertId, title, completed: 0 },
//       { status: 201 }
//     );
//   } catch (error) {
//     return NextResponse.json({ error: 'Database error' }, { status: 500 });
//   }
// }

// // DELETE: Remove a todo by id
// export async function DELETE(request) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const id = searchParams.get('id');

//     if (!id) {
//       return NextResponse.json({ error: 'ID is required' }, { status: 400 });
//     }

//     await pool.query('DELETE FROM todos WHERE id = ?', [id]);
//     return NextResponse.json({ deleted: true });
//   } catch (error) {
//     return NextResponse.json({ error: 'Database error' }, { status: 500 });
//   }
// }

// export async function PUT(request) {
//   try {
//     const {title, id} = await request.json();

//     if (!id) {
//       return NextResponse.json({ error: 'ID is required' }, { status: 400 });
//     }
//     if (!title) {
//       return NextResponse.json({ error: 'Title is required' }, { status: 400 });
//     }

//     await pool.query('UPDATE todos set title = ? WHERE id = ?', [title,id]);
//     return NextResponse.json({ updated: true });
//   } catch (error) {
//     return NextResponse.json({ error: 'Database error' }, { status: 500 });
//   }
// }


// app/api/todos/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// GET: Fetch all todos
export async function GET() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { created_at: 'desc' },
    });
    return NextResponse.json(todos);
  } catch (error) {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

// POST: Add a new todo
export async function POST(request) {
  try {
    const { title } = await request.json();
    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    const newTodo = await prisma.todo.create({
      data: { title },
    });
    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

// PUT: Update a todo's title by id
export async function PUT(request) {
  try {
    const { id, title } = await request.json();
    if (!id || !title) {
      return NextResponse.json({ error: 'ID and title are required' }, { status: 400 });
    }

    const updated = await prisma.todo.update({
      where: { id: Number(id) },
      data: { title },
    });
    return NextResponse.json(updated);
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

// DELETE: Remove a todo by id
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    await prisma.todo.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}