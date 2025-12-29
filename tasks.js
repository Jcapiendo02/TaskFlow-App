// Tasks logic

import { db } from "./firebase.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

export let tasks = [];

export async function loadTasks() {
  const querySnapshot = await getDocs(collection(db, "tasks"));
  tasks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  renderTasks();
}

export async function addTask(task) {
  await addDoc(collection(db, "tasks"), task);
  loadTasks();
}

window.loadTasks = loadTasks;