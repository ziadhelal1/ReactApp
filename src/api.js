// src/api.js
import axios from 'axios'

// Fetch all users
export async function fetchAllUsers() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users')
  return data
}

// Fetch all posts
export async function fetchAllPosts() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts')
  return data
}

// Fetch all todos
export async function fetchAllTodos() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos')
  return data
}
