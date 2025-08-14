import { Component, inject } from '@angular/core';
import { CardNotas } from "../../templates/card-notas/card-notas";
import { NotasServices } from '../../../services/notas/notas-services';

@Component({
  selector: 'app-dashboard',
  imports: [CardNotas],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
    notasServices = inject(NotasServices)
    // contador:number = 0
    arrayNotas!: any[]

    eventoEscuchado(){
        console.log("evento!!");
    }


    renderNotas() {
        this.notasServices.getNotas().subscribe({
            next:(dataApi: any)=> {
                // console.log(dataApi);
                let data = dataApi
                this.arrayNotas = data
            },
            error:(error: any)=> {
                //logica
            }
        })
    }

    ngOnInit() {
        this.renderNotas()
    }


}
