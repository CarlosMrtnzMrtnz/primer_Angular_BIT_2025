import { Component, EventEmitter, Input, Output } from '@angular/core';




@Component({
  selector: 'app-card-notas',
  imports: [],
  templateUrl: './card-notas.html',
  styleUrl: './card-notas.css'
})
export class CardNotas {
    drop:boolean = false
    @Input() titulo!:string
    @Input() descripcion!: string

    // @Output()

    @Output() edit = new EventEmitter()

    editar() {
        this.edit.emit()
    }



}
