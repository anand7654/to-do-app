import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/* Data model */
interface OtherItem {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-others',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './others.component.html',
  styleUrls: ['./others.component.css']
})
export class OthersComponent {

  newItem = '';

  /* Only custom user items */
  items: OtherItem[] = [];

  /* Add item */
  addItem() {
    if (!this.newItem.trim()) return;

    this.items.unshift({
      id: Date.now(),
      title: this.newItem,
      completed: false
    });

    this.newItem = '';
  }

  /* Toggle complete */
  toggleItem(item: OtherItem) {
    item.completed = !item.completed;
  }

  /* Delete item */
  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }
}
