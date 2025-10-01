import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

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

  items: { id: number, name: string, status: "incomplete" | "complete" }[] = [
    {id: 1,name: 'Item 1', status: 'incomplete'},
    {id: 2,name: 'Item 2', status: 'complete'},
    {id: 3,name: 'Item 3', status: 'incomplete'},
    {id: 4,name: 'Item 4', status: 'complete'},
    {id: 5,name: 'Item 5', status: 'incomplete'}
  ]

  updateCount() {
    this.count += 1;
  }

  setCurrentItemText(text: string) {
    this.editingItemText = text
  }

  addItem() {
    if (this.editingItemText) {
      this.items.push({
        id: Date.now(),
        name: this.editingItemText,
        status: "incomplete"
      })
      this.editingItemText = ""

    }
    (document.querySelector("#add-input") as HTMLElement)?.focus()
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id)
  }
}
