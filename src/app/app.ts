import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from "./components/home/footer/footer";
import { Navbar } from "./components/home/navbar/navbar";
import { SideBar } from "./components/home/side-bar/side-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Navbar, SideBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Angular-bit-2025-1';
}
