$(document).ready(function(){

    // 1. Sliding di halaman pertama 
    $(".hero-container").hide().slideDown(2000);

    // 2. Fading di bagian #about saat event scroll terjadi
    $("#about .about-container").hide();
    $(window).scroll(function(){
        $("#about .about-container").fadeIn(1500);
    });

    // 3. Hide / Show foto pakai tombol bulat
    $("#btn-toggle-foto").click(function(){
        $(".profile-img").toggle("fast");
    });

});