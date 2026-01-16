import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CzasopismaServiceService {

  startCzasopismo(name: string){
    console.log(name)
  }
}
