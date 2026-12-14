$(document).ready(function(){ //Smooth scroll
  // Añado el scrollspy, esto tambien lo puedo hacer directamente en el body
  $('body').scrollspy({target: ".navbar", offset: 30});   

  //le añado el on click a todos los a dentro de la barra navbar
  $("#barra a").on('click', function(event) {
    // en el hash voy a guardar el id de a donde quiero ir
    if (this.hash !== "" && $(this.hash).length) {
      // evito que al darle click haga el default que sería ir directamente
      event.preventDefault();
      //guardo el hash
      var hash = this.hash;
      //uso animate para moverme al hash con un tiempo de 1000ms o 1s
	      $('html, body').animate({
	        scrollTop: $(hash).offset().top
	      }, 1000, function(){
	   		//cambio el hash de la url al id de la posicion a donde fui ahora
	        window.location.hash = hash;
	      });
    } 
  });
});


		function checkScroll(){
		    var startY = $('.navbar').height() * 2; //The point where the navbar changes in px

		    if($(window).scrollTop() > startY){
		        $('.navbar').addClass("scrolled");
		        $(".nav-link").addClass("move-me");

		    }else{
		        $('.navbar').removeClass("scrolled");
		        $(".nav-link").removeClass("move-me");
		    }
		}

		if($('.navbar').length > 0){
		    $(window).on("scroll load resize", function(){
		        checkScroll();
		    });
		}


    $(".collapse").on('hidden.bs.collapse', function(e){ //cuando escondo el texto
        $('#'+'contract-'+e.target.id).addClass("hidden");
        $('#'+'expand-'+e.target.id).removeClass("hidden");
        $('#titulo1').removeClass('black');
        $('#img-'+e.target.id).removeClass('hidden');
    });

    $(".collapse").on('show.bs.collapse', function(e){ //cuando muestro el texto
        $('#'+'expand-'+e.target.id).addClass("hidden");
        $('#'+'contract-'+e.target.id).removeClass("hidden");
		$('#titulo1').addClass('black');
		$('#img-'+e.target.id).addClass('hidden');
    });


    $('.principal-drop').click(function(){
    	$('#dropdownMenu').text($(this).text());
    });

    $('.videogame-drop').click(function(){
    	$('#dropdown-videogames').text($(this).text());
    });

	$('#action1').click(function(){
		$('.c1').hide();

		$('#dropdown-videogames').hide();
	});
   
   	$('#action2').click(function(){
		$('.c1').show();

		$('#dropdown-videogames').removeClass('hidden');
		$('#dropdown-videogames').show();
	});
