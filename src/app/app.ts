import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Header } from "./share/components/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signalform-app');
}
