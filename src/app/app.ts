import { Component, signal } from '@angular/core';
import { ClientComponent } from "./client/client";

@Component({
  selector: 'app-root',
  imports: [ ClientComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('sever-test');
}
