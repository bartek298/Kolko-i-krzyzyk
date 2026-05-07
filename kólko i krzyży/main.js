var krzyzyk, kolko, gracz, punkty1, punkty2, wygrana=0,pole=[];

function start(){
   kolko="<img src='czołg.jpg'>";
   krzyzyk="<img src='f16.jpg'>";
   gracz=1;
   punkty1=0;
   punkty2=0;

   for (i=1; i<10;i++){
    pole[i]=0;
   }


}
function klik(id){
    if (pole[id]==0 && wygrana==0){

    

        if (gracz==1){
            document.getElementById(id).innerHTML=kolko;
            pole[id]=gracz;
            check(1);
            gracz=2;
        }
        else{
            document.getElementById(id).innerHTML=krzyzyk;
            pole[id]=gracz;
            check(2);
            gracz=1;  
        }
    }
}
function reset(){
    location.reload();
}
function check(gr){
    if (pole[1]==gr &&pole[2]==gr&&pole[3]==gr){
        wygrana=gr;
    }
    else if(pole[1]==gr&&pole[4]==gr&&pole[7]==gr){
        wygrana=gr;
    }
    else if(pole[1]==gr&&pole[5]==gr&&pole[9]==gr){
        wygrana=gr;
    }
    else if(pole[3]==gr&&pole[6]==gr&&pole[9]==gr){
        wygrana=gr;
    }
    else if(pole[3]==gr&&pole[5]==gr&&pole[7]==gr){
        wygrana=gr
    }
    else if(pole[7]==gr&&pole[8]==gr&&pole[9]==gr){
        wygrana=gr
    }
    else if(pole[2]==gr&&pole[5]==gr&&pole[8]==gr){
        wygrana=gr
    }
    else if(pole[4]==gr&&pole[5]==gr&&pole[6]==gr){
        wygrana=gr
    }



    if (wygrana!=0){
        if (gr==1){
            punkty1++;
            document.getElementById("gracz1").innerHTML=punkty1;
        }
        else{
            punkty2++;
            document.getElementById("gracz2").innerHTML=punkty2;
        }
    }
}
function nowagra(){
    for (i=1;i<10;i++){
        pole[i]=0;
        document.getElementById(i).innerHTML="";
        wygrana=0;
    }

}