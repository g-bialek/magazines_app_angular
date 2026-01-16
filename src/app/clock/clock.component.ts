import { Component } from '@angular/core';

@Component({
  selector: 'app-clock',
  templateUrl: './clock.component.html',
  styleUrls: ['./clock.component.css']
})
export class ClockComponent {
  time : number = Date.now()

  ngOnInit(){
    setInterval(()=>{

      this.time = Date.now()

      //onsole.log("TEST");
    },1000)
  }

  makeTwoDig(str: number){
    if(str < 10){
      return String("0"+str)
    }else{
      return String(str)
    }
  }
}
