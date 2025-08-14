import { Component } from '@angular/core';
import { CardTrash } from "../../templates/card-trash/card-trash";

@Component({
  selector: 'app-trash',
  imports: [CardTrash],
  templateUrl: './trash.html',
  styleUrl: './trash.css'
})
export class Trash {

}
