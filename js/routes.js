//INICIALIZAÇÃO DO F7 QUANDO DISPOSITIVO ESTÁ PRONTO
document.addEventListener('deviceready', onDeviceReady, false);
var app = new Framework7({
  // App root element
  el: '#app',
  // App Name
  name: 'My App',
  // App id
  id: 'com.myapp.test',
  // Enable swipe panel
  panel: {
    swipe: true,
  },
  dialog: {
    buttonOk: 'Sim',
    buttonCancel: 'Cancelar',
  },
  // Add default routes
  routes: [
    {
      path: '/index/',
      url: 'index.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    $("#menuprincipal").hide("fast");
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
    
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
    {
      path: '/login/',
      url: 'login.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    $("#menuprincipal").hide("fast");
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
    $.getScript('js/login.js');
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
    {
      path: '/professor/',
      url: 'professor.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    //$("#menuprincipal").hide("fast");
   // $("#menuPrincipal").show("fast");
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
    $.getScript('js/professor.js');
      //$("#menuprincipal").show("fast");
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
    
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
	{
		path: '/administrador/',
		url: 'administrador.html',
		animate: false,
		on: {
		  pageBeforeIn: function (event, page) {
		  // fazer algo antes da página ser exibida
	  //$("#menuprincipal").hide("fast");
	 // $("#menuPrincipal").show("fast");
		  },
		  pageAfterIn: function (event, page) {
		  // fazer algo depois da página ser exibida
	  $.getScript('js/professor.js');
		//$("#menuprincipal").show("fast");
		  },
		  pageInit: function (event, page) {
		  // fazer algo quando a página for inicializada
	  
		  },
		  pageBeforeRemove: function (event, page) {
		  // fazer algo antes da página ser removida do DOM
		  },
		}
	  },
	  {
		path: '/direccao/',
		url: 'direccao.html',
		animate: false,
		on: {
		  pageBeforeIn: function (event, page) {
		  // fazer algo antes da página ser exibida
	  //$("#menuprincipal").hide("fast");
	 // $("#menuPrincipal").show("fast");
		  },
		  pageAfterIn: function (event, page) {
		  // fazer algo depois da página ser exibida
	  $.getScript('js/professor.js');
		//$("#menuprincipal").show("fast");
		  },
		  pageInit: function (event, page) {
		  // fazer algo quando a página for inicializada
	  
		  },
		  pageBeforeRemove: function (event, page) {
		  // fazer algo antes da página ser removida do DOM
		  },
		}
	  },
    {
      path: '/detalhes/',
      url: 'detalhes.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    //$("#menuprincipal").hide("fast");
   // $("#menuPrincipal").show("fast");
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
    $.getScript('js/detalhes.js');
	$.getScript('js/professor.js');
      //$("#menuprincipal").show("fast");
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
   
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
	{
		path: '/atualizar/',
		url: 'atualizar.html',
		animate: false,
		on: {
		  pageBeforeIn: function (event, page) {
		  // fazer algo antes da página ser exibida
	  //$("#menuprincipal").hide("fast");
	 // $("#menuPrincipal").show("fast");
		  },
		  pageAfterIn: function (event, page) {
		  // fazer algo depois da página ser exibida
	  $.getScript('js/detalhes.js');
	  $.getScript('js/atualizar.js');
	  $.getScript('js/professor.js');
		//$("#menuprincipal").show("fast");
		  },
		  pageInit: function (event, page) {
		  // fazer algo quando a página for inicializada
	 
		  },
		  pageBeforeRemove: function (event, page) {
		  // fazer algo antes da página ser removida do DOM
		  },
		}
	  },
	{
		path: '/notas/',
		url: 'notas.html',
		animate: false,
		on: {
		  pageBeforeIn: function (event, page) {
		  // fazer algo antes da página ser exibida
	  //$("#menuprincipal").hide("fast");
	 // $("#menuPrincipal").show("fast");
		  },
		  pageAfterIn: function (event, page) {
		  // fazer algo depois da página ser exibida
	  $.getScript('js/notas.js');
		//$("#menuprincipal").show("fast");
		  },
		  pageInit: function (event, page) {
		  // fazer algo quando a página for inicializada
	  $.getScript('js/professor.js');
		  },
		  pageBeforeRemove: function (event, page) {
		  // fazer algo antes da página ser removida do DOM
		  },
		}
	  },
    {
      path: '/Aluno/',
      url: 'Aluno.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    //$("#menuprincipal").hide("fast");
   // $("#menuPrincipal").show("fast");
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
    $.getScript('js/professor.js');
      //$("#menuprincipal").show("fast");
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
    
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
    {
      
      path: '/link2/',
      url: 'link2.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
    
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
    {
      path: '/link3/',
      url: 'link3.html',
      animate: false,
	  on: {
		pageBeforeIn: function (event, page) {
		// fazer algo antes da página ser exibida
		},
		pageAfterIn: function (event, page) {
		// fazer algo depois da página ser exibida
		},
		pageInit: function (event, page) {
		// fazer algo quando a página for inicializada
		},
		pageBeforeRemove: function (event, page) {
		// fazer algo antes da página ser removida do DOM
		},
	  }
    },
  ],
  // ... other parameters
});

//Para testes direto no navegador
var mainView = app.views.create('.view-main', { url: '/index/' });

//EVENTO PARA SABER O ITEM DO MENU ATUAL
app.on('routeChange', function (route) {
  var currentRoute = route.url;
  console.log(currentRoute);
  document.querySelectorAll('.tab-link').forEach(function (el) {
    el.classList.remove('active');
  });
  var targetEl = document.querySelector('.tab-link[href="' + currentRoute + '"]');
  if (targetEl) {
    targetEl.classList.add('active');
  }
});


function onDeviceReady() {
  //Quando estiver rodando no celular
  var mainView = app.views.create('.view-main', { url: '/index/' });

  //COMANDO PARA "OUVIR" O BOTAO VOLTAR NATIVO DO ANDROID 	
  document.addEventListener("backbutton", function (e) {

    if (mainView.router.currentRoute.path === '/index/') {
      e.preventDefault();
      app.dialog.confirm('Deseja sair do aplicativo?', function () {
        navigator.app.exitApp();
      });
    } else {
      e.preventDefault();
      mainView.router.back({ force: true });
    }
  }, false);

}
