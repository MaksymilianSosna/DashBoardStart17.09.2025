const daneTablica = [];

function dodajRelacje() {
    const PierwszaDana = document.getElementById("daneone").value;
    const DrugaDana = document.getElementById("danetwo").value;
    const TrzeciaDana = document.getElementById("danethree").value;
    const CzwartaDana = document.getElementById("danefour").value;

    if(!PierwszaDana || !DrugaDana || !TrzeciaDana || !CzwartaDana){
        alert("Wypelnij wszystkie pola!");
        return;
    }

    if(PierwszaDana >= DrugaDana){
        alert("Pierwsza dana musi byc wieksza od Drugiej danej");
        return;
    }else if(DrugaDana >= TrzeciaDana){
        alert("Druga dana musi byc wieksza od Trzeciej danej");
        return;
    }else if(CzwartaDana != 0){
        alert("Czwarta dana Wynosic 0");
        return;
    }

    daneTablica.push({oneId: PierwszaDana, twoId: DrugaDana, threeId: TrzeciaDana, fourId: CzwartaDana});
}


console.log(daneTablica)