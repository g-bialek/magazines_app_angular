import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as xml2js from 'xml2js';
//import {SerwisService} from '../czasopisma-service.service'


@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  formInput : string = ""
  textClass : string = "dontShow"
  dotExist : boolean = false
  dotCordinates : number = 0
  lastSize : number = 0
  lastSign : string = ""
  public formText="";
  czasopisma : object = {}
  nazwy_czasopism : string[] = []
  linki_czasopism : string[] = []
  pelnaListaLat : [string,unknown][] = []
  listaLat : string[] = []
  pelnaListaNumerow : object[] = []
  listaNumerow : object = []
  wybraneNumery : Array<any> = []
  wybranyRok : number = 0
  aktualnieWybrane : string = ""

  moneyForm : string = "show"
  timewritings : string = "dontShow"
  showCzasopisma : string = "show"
  showBiblioteka : string = "dontShow"

  

  ngOnInit(){
    
    fetch("./assets/czasopisma.xml")
    .then(response => response.text())
    .then(data => {
        const parser = new xml2js.Parser({explicitArray: false});
        parser.parseString(data, (err, result) => {
          //this.czasopisma = Object.entries(result)
          const test = Object.entries(result)
          //console.log(test);
          this.czasopisma = test[0][1]!
          //console.log(this.czasopisma);
          const test2 = Object.entries(this.czasopisma)
          //console.log(test2);

          this.pelnaListaNumerow = []
          for(let i=2; i<test2.length-1; i++){
            this.pelnaListaNumerow.push(test2[i])
          }

          // console.log(test2[0][1]);
          const test3 = Object.entries(test2[0][1])
          const test32 = Object.entries(test2[1][1])
          //console.log(test32)
          this.pelnaListaLat = test32
          //console.log(this.pelnaListaLat);
          this.nazwy_czasopism = []
          this.linki_czasopism = []

          for(let i=0;i<test3.length;i++){
            
            //let pom = Object.entries(test3[i][1])
            //console.log(test3[i][1]);
            let pom : object = test3[i][1]!
            //console.log(Object.values(pom));
            let pom2 = Object.values(pom)
            this.linki_czasopism.push(pom2[0])
            this.nazwy_czasopism.push(pom2[1])
            
          }
          //console.log(this.linki_czasopism);
          //console.log(this.nazwy_czasopism);
          
          
          // console.log(result);
          // console.log(result.czasopisma.zmienne.Atari_Age.src)
        });
    })
    .catch(console.error);
  }



  testText(){
    if(this.formText == ""){  
      this.textClass = "dontShow"
    }else if(this.formText != ""){
      this.textClass = "show"
    }
    let newLetter = this.formText[this.formText.length-1]
    //console.log(this.formText[this.formText.length-1]);
    let regex  = /[0-9]/
    let regtest = /[0-9]+[.][0-9]+/
    let x = /^[0-9]+([.][0-9]+,{0,2})?$/
    

    if((this.formText.length >= this.dotCordinates && this.formText[this.dotCordinates] != ".") || this.formText.length < this.dotCordinates){
      this.dotExist = false
    }

    //console.log(this.dotExist);

    
    
    if(newLetter == "."){
      if(newLetter == "." && this.dotExist == false){
        this.dotCordinates = this.formText.length-1
        //console.log(this.dotCordinates);
        this.dotExist = true
      }else if(newLetter == "." && this.dotExist == true){
        //console.log(". DEL");
        //console.log(this.formText);
        this.formText = this.formText.substring(0,this.formText.length-1);
        (document.getElementById("zarobkiInput") as HTMLInputElement)!.value = this.formText
        //console.log(this.formText);
      }
    }

    if(this.formText != ""){
      if(!newLetter.match(regex) && newLetter != "."){
       // console.log(this.formText);
        this.formText = this.formText.substring(0,this.formText.length-1);
        (document.getElementById("zarobkiInput") as HTMLInputElement)!.value = this.formText
       // console.log(this.formText);
      }
    }

    if(this.formText != ""){
      let afterDotSlice = this.formText.substring(this.dotCordinates+1, this.formText.length)
      if(afterDotSlice.length > 3){
        afterDotSlice = afterDotSlice.substring(0,3)
       // console.log(afterDotSlice);
      }
     // console.log(afterDotSlice);
      if(this.formText.match(x)){
       // console.log("REG WORKS");
        if(this.dotExist){
          this.formText = this.formText.substring(0, this.dotCordinates+4) 
        }
        
      }
    }

    if(this.formText == "666.666"){
      this.moneyForm = "dontShow"
      this.timewritings = "show"
    }

    

    this.lastSign = newLetter
    this.lastSize = this.formText.length
  }

  testFn(nr: number){
    let usingNow = ""
    console.log("TEST USE " + nr)
    console.log(this.nazwy_czasopism[nr])
    console.log(this.linki_czasopism[nr])
    usingNow = this.nazwy_czasopism[nr]

    this.aktualnieWybrane = this.nazwy_czasopism[nr]

    console.log(this.pelnaListaLat);
    

    for(let i=0; i<this.pelnaListaLat.length; i++){
      if(this.pelnaListaLat[i][0] == usingNow){
        let lista : String = JSON.stringify(this.pelnaListaLat[i][1]!)
        lista = lista.substring(1,lista.length-1)
        //console.log(lista);
        this.listaLat = lista.split(",")
        this.listaLat.push("Wszystkie")
        console.log(this.pelnaListaLat[i][1]!);
        console.log(this.listaLat)
      }
    }

    for(let i=0; i<this.pelnaListaNumerow.length; i++){
      let test = Object.values(this.pelnaListaNumerow[i])
        if(usingNow == test[0]){
            this.listaNumerow = test[1]
            console.log(this.listaNumerow)
        }
    }



    this.showBiblioteka = "show"
    this.showCzasopisma = "dontShow"

  }

  goBack(){
    this.wybraneNumery = []
    this.showBiblioteka = "dontShow"
    this.showCzasopisma = "show"
  }

  showNumery(rok : any){
      // console.log(rok);
      // console.log(this.listaNumerow)
      let pom = Object.values(this.listaNumerow)
      //console.log(pom[0].$.rok);
      let pom2 : object[] = []
      if(rok == "Wszystkie"){
        for(let i=0; i<pom.length;i++){
         
            pom2.push(pom[i])
          
        }
      }else{
        for(let i=0; i<pom.length;i++){
          if(rok == pom[i].$.rok){
            pom2.push(pom[i])
          }
        }
      }
      this.wybraneNumery = pom2
      let test : any = this.wybraneNumery[0]
      console.log(this.wybraneNumery);
      
      
  }

}
