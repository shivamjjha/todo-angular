import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
const localStorageKey = "todo-list-sj:items"

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-angular');

  count = 0;
  editingItemText = ""

  constructor() {
    try {
      const itemsFromLocalStorage = localStorage.getItem(localStorageKey);
      if (itemsFromLocalStorage) {
        const parsed = JSON.parse(itemsFromLocalStorage)
        this.items = parsed
      }
      
    } catch (error) {
      console.error("Error while reading and parsing from local storage", error)
    }
  }

  items: { id: number, name: string, status: "incomplete" | "complete" }[] = [
    {id: 1,name: 'Grocery', status: 'incomplete'},
    {id: 2,name: 'Hit Gym', status: 'incomplete'},
    {id: 3,name: 'Complete todo app', status: 'complete'},
    {id: 4,name: 'Walk 30 mins', status: 'incomplete'},
  ]

  updateCount() {
    this.count += 1;
  }

  setCurrentItemText(text: string) {
    this.editingItemText = text
    this.saveToLocalStorage()
  }

  addItem() {
    if (this.editingItemText) {
      this.items.push({
        id: Date.now(),
        name: this.editingItemText,
        status: "incomplete"
      })
      this.editingItemText = ""
      this.saveToLocalStorage()

    }
    (document.querySelector("#add-input") as HTMLElement)?.focus()

  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id)
    this.saveToLocalStorage()
  }

  toggleCheckbox(id: number) {
    this.items = this.items.map(i => i.id === id ? {
      ...i,
      status : i.status === 'complete' ? 'incomplete' : 'complete'
    } : i)
    this.saveToLocalStorage()
  }

  saveToLocalStorage() {
    try {
      localStorage.setItem(localStorageKey, JSON.stringify(this.items))
    } catch (error) {
      console.error(`Error while saving to local storage`, error)
    }
  }

}
