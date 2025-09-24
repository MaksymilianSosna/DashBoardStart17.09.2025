document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.dark-toggle');
    const avatar = document.getElementById('user-avatar');
    const userCard = document.getElementById('user-card');

    //tryb ciemny
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    // pokazywanie karty i ukrywanie karty urzytkownika
    avatar.addEventListener('click', () => {
        userCard.style.display = userCard.style.display === 'block' ? 'none' : 'block';
    });

    //jak kliknie sie poza nią to sie zamyka 
    document.addEventListener('click', (e) => {
        if (!avatar.contains(e.target) && !userCard.contains(e.target)) {
            userCard.style.display = 'none';
        }
    });
});




function zegar() {
  var data = new Date();
  var godzina = data.getHours();
  var min = data.getMinutes();
  var sek = data.getSeconds();
  var terazjest = ""+godzina+
  ((min<10)?":0":":")+min+
  ((sek<10)?":0":":")+sek;
  document.getElementById("zegarek").innerHTML = terazjest;
  setTimeout("zegar()", 1000);
}
zegar();





