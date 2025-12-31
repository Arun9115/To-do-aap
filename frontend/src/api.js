const API_URL = import.meta.env.VITE_API_URL;
const LOCAL_ONLY = import.meta.env.VITE_LOCAL_ONLY === "true";

const STORAGE_KEY = "pern_todo_app_todos";

function readLocalTodos() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch (e) {
		console.error("Failed to read local todos", e);
		return [];
	}
}

function writeLocalTodos(todos) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
	} catch (e) {
		console.error("Failed to write local todos", e);
	}
}

export async function getTodos() {
	if (LOCAL_ONLY || !API_URL) {
		return readLocalTodos();
	}
	const res = await fetch(`${API_URL}/todos`);
	if (!res.ok) throw new Error("Failed to fetch todos");
	return res.json();
}

export async function addTodo({ description, completed = false }) {
	if (LOCAL_ONLY || !API_URL) {
		const todos = readLocalTodos();
		const newTodo = { todo_id: Date.now(), description, completed };
		const updated = [...todos, newTodo];
		writeLocalTodos(updated);
		return newTodo;
	}
	const res = await fetch(`${API_URL}/todos`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ description, completed }),
	});
	if (!res.ok) throw new Error("Failed to add todo");
	return res.json();
}

export async function updateTodo(id, { description, completed }) {
	if (LOCAL_ONLY || !API_URL) {
		const todos = readLocalTodos();
		const updated = todos.map((t) =>
			t.todo_id === id ? { ...t, description, completed } : t
		);
		writeLocalTodos(updated);
		return updated.find((t) => t.todo_id === id);
	}
	const res = await fetch(`${API_URL}/todos/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ description, completed }),
	});
	if (!res.ok) throw new Error("Failed to update todo");
	return res.json();
}

export async function deleteTodo(id) {
	if (LOCAL_ONLY || !API_URL) {
		const todos = readLocalTodos();
		const updated = todos.filter((t) => t.todo_id !== id);
		writeLocalTodos(updated);
		return true;
	}
	const res = await fetch(`${API_URL}/todos/${id}`, {
		method: "DELETE",
	});
	if (!res.ok) throw new Error("Failed to delete todo");
	return true;
}

export { API_URL, LOCAL_ONLY };
