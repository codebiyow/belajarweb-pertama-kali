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

    // 4. Animate() - Menggunakan Fungsi Antrian
    $("#btn-animate").click(function(){
        var div = $("#box-animate");
        div.animate({height: '300px', opacity: '0.4'}, "slow");
        div.animate({width: '300px', opacity: '0.8'}, "slow");
        div.animate({height: '100px', opacity: '0.4'}, "slow");
        div.animate({width: '100px', opacity: '0.8'}, "slow");
    });

    // Stop() untuk menghentikan animasi yang sedang berjalan
    $("#btn-stop").click(function(){
        $("#box-animate").stop();
    });

    // 5. Callback Function
    $("#btn-callback").click(function(){
        $("#teks-callback").hide("slow", function(){
            alert("The paragraph is now hidden");
        });
    });

    // 6. Chaining
    $("#btn-chaining").click(function(){
        $("#teks-chaining").css("color", "red").slideUp(2000).slideDown(2000);
    });

    // 7. Get Content & Attribute
    $("#btn-get-text").click(function(){
        alert("Text: " + $("#teks-getset").text());
    });

    $("#btn-get-html").click(function(){
        alert("HTML: " + $("#teks-getset").html());
    });

    $("#btn-get-val").click(function(){
        alert("Value: " + $("#input-getset").val());
    });

    $("#btn-get-attr").click(function(){
        alert($("#link-getset").attr("href"));
    });

    // 8. Set Content & Attribute
    $("#btn-set-text").click(function(){
        $("#teks-getset").text("Hello world!");
    });

    $("#btn-set-html").click(function(){
        $("#teks-getset").html("<b>Hello world!</b>");
    });

    $("#btn-set-val").click(function(){
        $("#input-getset").val("Mochamad Abiyyu Rahman");
    });

    $("#btn-set-attr").click(function(){
        $("#link-getset").attr("href", "https://www.w3schools.com/jquery/");
    });

});