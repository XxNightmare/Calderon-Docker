/*
*  Altair Admin AngularJS
*/
;"use strict";

let baseUrl = (window.CALDERON_CONFIG && window.CALDERON_CONFIG.API_BASE_URL)
  ? window.CALDERON_CONFIG.API_BASE_URL
  : 'http://calderon-laravel.test/api/server';

var calderonApp = angular.module('calderonApp', [
    'ui.router',
    'oc.lazyLoad',
    'ngSanitize',
    'ngRetina',
    'ncy-angular-breadcrumb',
    'ConsoleLogger'
]);

calderonApp.constant('variables', {
    header_main_height: 48,
    easing_swiftOut: [ 0.4,0,0.2,1 ],
    bez_easing_swiftOut: $.bez([ 0.4,0,0.2,1 ])
});

calderonApp.config(function($sceDelegateProvider) {
    $sceDelegateProvider.resourceUrlWhitelist([
        'self',
        'https://www.youtube.com/**',
        'https://w.soundcloud.com/**'
    ]);
});

// breadcrumbs
calderonApp.config(function($breadcrumbProvider) {
    $breadcrumbProvider.setOptions({
        prefixStateName: 'restricted.dashboard',
        templateUrl: 'app/templates/breadcrumbs.tpl.html'
    });
});

// Enviar cookies en requests cross-origin (frontend :3000 → API :8080)
calderonApp.config(['$httpProvider', function($httpProvider) {
    $httpProvider.defaults.withCredentials = true;
}]);

/* detect IE */
function detectIE(){var a=window.navigator.userAgent,b=a.indexOf("MSIE ");if(0<b)return parseInt(a.substring(b+5,a.indexOf(".",b)),10);if(0<a.indexOf("Trident/"))return b=a.indexOf("rv:"),parseInt(a.substring(b+3,a.indexOf(".",b)),10);b=a.indexOf("Edge/");return 0<b?parseInt(a.substring(b+5,a.indexOf(".",b)),10):!1};

/* Run Block */
calderonApp
    .run([
        '$rootScope',
        '$state',
        '$stateParams',
        '$http',
        '$window',
        '$location',
        '$timeout',
        'preloaders',
        'variables',
        function ($rootScope, $state, $stateParams,$http,$window,$location, $timeout,variables) {
            $rootScope.$state = $state;
            $rootScope.$stateParams = $stateParams;
            $rootScope.dSession=[];
            $rootScope.ShowBack=0;
            $rootScope.cotDetalleId = 0;
            $rootScope.CotizacionId=0;
            $rootScope.cotizacion=[];
            $rootScope.cotizacion.Items = 0;
            $rootScope.cotizacion.Total = 0;            
            $rootScope.searchCLient="";
            $rootScope.Favoritos=0;
            $rootScope.CustId='';
            $rootScope.showSugerido = 0;

            function normalizeSessionPayload(payload){
                if(!payload || typeof payload !== 'object' || Array.isArray(payload)){
                    return {
                        Usuario: 'Anonimo',
                        NombreCompleto: 'Anonimo',
                        Perfil: 0,
                        tipo: 0,
                        Session: 'Invalida',
                        Dispositivo: 2
                    };
                }

                if(typeof payload.Usuario === 'undefined'){
                    payload.Usuario = 'Anonimo';
                }
                if(typeof payload.Perfil === 'undefined'){
                    payload.Perfil = 0;
                }
                if(typeof payload.tipo === 'undefined'){
                    payload.tipo = payload.Perfil;
                }

                return payload;
            }

            $rootScope.session = function(){
                $http.post(baseUrl + '?action=sessions')
                            .then(function (data ){
                                
                    $rootScope.dSession = normalizeSessionPayload(data.data);
                    console.log("usuario: "+$rootScope.dSession.Usuario);
                    console.log("perfil: "+$rootScope.dSession.Perfil);

                    if($rootScope.dSession.Usuario === 'Anonimo'){
                        $location.path( "/login" );
                    }
                    else {
                        $rootScope.dSession.Tipo = (parseInt($rootScope.dSession.tipo,10) || 0);
                        $rootScope.dSession.SiteId = $rootScope.dSession.SiteId;    
                        if($rootScope.dSession.Perfil == 1){
                            $rootScope.CustId = $rootScope.dSession.custid;
                            $rootScope.ShowBack = 1;
                            $location.path('/pages/inicio');
                        }  
                        else if($rootScope.dSession.Perfil == 2){  
                            $rootScope.ShowBack = '';
                            $rootScope.CustId ="NCLIENTE";
                            $rootScope.LVendedores =1;
                            $rootScope.showSugerido=0;
                            if($location.$$url==='/login'){
                                $location.path('/pages/inicioVendedor');
                            }
                            else{
                                console.log($location.$$url);
                                $location.path($location.$$url); 
                            }
                        }
                        else if($rootScope.dSession.Perfil == 3){  
                            $rootScope.ShowBack = '';
                            $rootScope.CustId ="NCLIENTE";
                            $rootScope.vendedor ="NVENDEDOR";
                            $rootScope.showSugerido=0;
                            $location.path('/pages/inicioJefeVentas');
                        }
                        else if($rootScope.dSession.Perfil == 4){  
                            $rootScope.ShowBack = '';
                            $rootScope.CustId ="NCLIENTE";
                            $rootScope.showSugerido=0;
                            $rootScope.vendedor ="NVENDEDOR";
                            $rootScope.vendedor ="JVENTAS";
                            $location.path('/pages/inicioGerente');
                        }
                        else if($rootScope.dSession.Perfil == 5){  
                            $rootScope.ShowBack = '';
                            $rootScope.CustId ="NCLIENTE";
                            $rootScope.vendedor ="NVENDEDOR";
                            $rootScope.vendedor ="JVENTAS";
                            $rootScope.showSugerido=0;
                            $location.path('/pages/inicioGerente');
                        }
                    }
                })
                .catch(function(){
                    $rootScope.dSession = normalizeSessionPayload(null);
                    $location.path('/login');
                });
            }
            $rootScope.showListaClientes = false;
            $rootScope.showListaVendedores =false;
            $rootScope.showLIstaJefaturas = false;
            
            $rootScope.regresaInicio=function($event){
                                        $event.preventDefault();
              if($rootScope.dSession.Perfil === 1){
                $location.path('/pages/inicio');
                
              }else if($rootScope.dSession.Perfil === 2){
                $location.path('/pages/inicioVendedor');
              }else if($rootScope.dSession.Perfil === 3){
                $location.path('/pages/inicioJefeVentas');
              }else if($rootScope.dSession.Perfil === 4){
                $location.path('/pages/inicioGerente');
              }else if($rootScope.dSession.Perfil === 5){
                $location.path('/pages/inicioGerente');
              };
            }
            $rootScope.cActivos=[];
            $rootScope.cInactivos=[];
            $rootScope.cBloqueados=[];
            $rootScope.rutaVendedor="";
            $rootScope.rutajefeVentas="";
             $rootScope.getClientes=function(){
            $rootScope.showListaClientes = true;
            $rootScope.showListaVendedores = false;
            $rootScope.showListaJefaturas = false;   
          //  console.log("VEAMOS Clientes: " + $rootScope.showListaClientes + "- Vendedores :"+$rootScope.showListaVendedores);
             if($rootScope.dSession.Perfil === '1'){
                $location.path('/pages/inicio');
              }else if($rootScope.dSession.Perfil === '2'){
                $location.path('/pages/inicioVendedor');
              }else if($rootScope.dSession.Perfil === '3'){
                 $rootScope.rutajefeVentas='<a ui-sref="restricted.pages.inicioJefeVentas">Menus</a>->Vendedores';
                 $rootScope.rutaVendedor='';
                $location.path('/pages/inicioJefeVentas');
              }else if($rootScope.dSession.Perfil === '4'){
                $location.path('/pages/inicioGerentes');
              }else if($rootScope.dSession.Perfil === '5'){
                $location.path('/pages/inicioDireccion');
              };    
            $http.post(baseUrl + '?action=getClientes')
                                .then(function (data) {
                              var contact_list   =  data.data;
                    //  console.log(contact_list);
            $rootScope.resetParameters();        
            $rootScope.cActivos = contact_list['Activos'];
            $rootScope.cInactivos = contact_list['Inactivos'];
            $rootScope.cBloqueados = contact_list['Bloqueados'];
                        $rootScope.LVendedores =1;

                         $location.path( "/pages/contact_list" );

                                });
                            }
             $rootScope.getVendedores=function(){
            $rootScope.showListaClientes =false;
            $rootScope.showListaVendedores = true;
            $rootScope.showListaJefaturas = false;    
         //   console.log("VEAMOS Clientes: " + $rootScope.showListaClientes + "- Vendedores :"+$rootScope.showListaVendedores);
                
            $http.post(baseUrl + '?action=getVendedores')
                                .then(function (data) {
                              var vendedores_list   =  data.data.Activos;
                    //  console.log(contact_list);
            $rootScope.vendedoresList = vendedores_list;
            $rootScope.showListaClientes = false;
            $rootScope.showListaVendedores =true;
            $rootScope.showLIstaJefaturas = false;
             $location.path( "/pages/contact_list" );
             

                                });
                            }
             $rootScope.jefaturasList = [];
            $rootScope.getJefaturas=function(){    
                    $http.post(baseUrl + '?action=getJefaturas')
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
            $rootScope.jefaturasList = data.data.Activos;
            $rootScope.showListaClientes = false;
            $rootScope.showListaVendedores =false;
            $rootScope.showLIstaJefaturas = true;
            console.log($rootScope.jefaturasList);
                });
            $location.path( "/pages/contact_list" );
    
            }//GET JEFATURAS                               
            $rootScope.buscarCliente=function($event, x){
                var q="";
                if(!x){
                    q='TODOS';
                }else {
                     q = x;
                }
               var keyCode = $event.which || $event.keyCode;
    if (keyCode === 13) {
        var stringToSearch = q;
        console.log(stringToSearch);
             $http.post(baseUrl + '?action=getClientes',{string:stringToSearch})
                            .then(function (data ){
                       var contact_list   =  data.data;         
            $rootScope.cActivos = contact_list['Activos'];
            $rootScope.cInactivos = contact_list['Inactivos'];
            $rootScope.cBloqueados = contact_list['Bloqueados'];
                
                });

              }
            
        }  
                         
            $rootScope.backToClientList =function(){
                
               $http.post(baseUrl + '?action=UnsetCustId')
                            .then(function (data ){
                        if(  data.data.respuesta === 1){
                            $rootScope.CustId='';
                            $rootScope.getClientes();
                            $location.path( "/pages/contact_list" );
                     }
                
                }); 
            }
            $rootScope.backToSellerList =function(){
                
               $http.post(baseUrl + '?action=unsetVendedorId')
                            .then(function (data ){
                        if(  data.data.respuesta === 1){
                            $rootScope.VendedorId='';
                            $rootScope.getVendedores();
                            $location.path( "/pages/seller_list" );
                     }
                
                }); 
            }
            $rootScope.checkSession=function(){
                
                $http.post(baseUrl + '?action=sessions')
                            .then(function (data ){
                                
                $rootScope.dSession = normalizeSessionPayload(data.data);
                     if($rootScope.dSession.Usuario === 'Anonimo'){
                         
                            $location.path( "/login" );

            }else{
                $rootScope.dSession.nombreCliente=$rootScope.dSession.NombreCompleto;
                console.log($rootScope.dSession.nombreCliente);
            }})
            .catch(function(){
                $rootScope.dSession = normalizeSessionPayload(null);
                $location.path('/login');
            });
            }
            
            $rootScope.ghistory=[];
            $rootScope.ghistory.codigo="";


            $rootScope.getHistory=function(x){
                $rootScope.ghistory.codigo = x;
                $http.post(baseUrl + '?action=getHistory', {InvtId:$rootScope.ghistory.codigo})
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        $rootScope.data_history = data.data;
                }); 
            }
            $rootScope.setCustId=function(x){
                    var  custid = x;
                    $rootScope.CustId = "";
                    $rootScope.SiteId="";
                    $rootScope.dSession.custid="";
                    $rootScope.dSession.nombreCliente="";
                    $http.post(baseUrl + '?action=setCustId',{custId:custid})
                    //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
                    if(datos.respuesta === 1){
                        $rootScope.CustId=datos.CustId;
                        $rootScope.dSession.custid=datos.CustId;
                        $rootScope.dSession.nombreCliente=datos.NombreCliente;
                        
                        $rootScope.showSugerido = datos.showSugerido;
                        $rootScope.cotizacion.Items = datos.Items
                        $rootScope.CotizacionId = datos.CotizacionId;
                        $rootScope.SiteId = datos.SiteId;
                        $rootScope.Favoritos = datos.Favoritos;
                        $rootScope.formaPago = datos.formaPago;
                        $rootScope.metodoPago=datos.metodoPago;
                        $rootScope.usoCFDI = datos.usoCFDI;
                        $location.path('/pages/inicio');
                    };
                    });
                }
                $rootScope.setVendedorId=function(x){
                    var  vendedorid = x;
                    $http.post(baseUrl + '?action=setVendedorId',{vendedorId:vendedorid})
                    //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
                    if(datos.respuesta === 1){
                        $rootScope.VendedorId=vendedorid;
                        $location.path('/pages/inicioVendedor');
                    };
                    });
                }
                $rootScope.setJefeId=function(x){
                    var  jefeId = x;
                    $http.post(baseUrl + '?action=setJefeId',{jefeId:jefeId})
                    //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
                    if(datos.respuesta === 1){
                        $location.path('/pages/inicioJefeVentas');
                    };
                    });
                }

            //LOGIN FUNCION PARA ENTRAR AL SISTEMA
           $rootScope.showPreloader= 0;   

            $rootScope.login=function($event, datos){
                $rootScope.showPreloader     = 1;   
                var usuario = datos.login_username;
                var pass = datos.login_password;
                $http.post(baseUrl + '?action=login',
              //  $http.post(baseUrl,
                    { password:pass, usuario:usuario})
                            .then(function (data){
                        $rootScope.res = data.data;
                         $rootScope.showPreloader     = 0;   
                        $rootScope.showSugerido =data.data.showSugerido;
                        $rootScope.CotizacionId =$rootScope.res.Cotizacion_id;
                        $rootScope.cotizacion.Items =$rootScope.res.Items;
                            $rootScope.session();
                        /*  unset($_SESSION['MM_FormaPago']);
  unset($_SESSION['MM_usoCFDI']); */
                });
            }
            
            $rootScope.session();
            $rootScope.$on('$stateChangeSuccess', function () {
                
                // scroll view to top
                $("html, body").animate({
                    scrollTop: 0
                }, 200);

                if(detectIE()) {
                    $('svg,canvas,video').each(function () {
                        $(this).css('height', 0);
                    });
                };

                $timeout(function() {
                    $rootScope.pageLoading = false;
                },300);

                $timeout(function() {
                    $rootScope.pageLoaded = true;
                    $rootScope.appInitialized = true;
                    // wave effects
                    $window.Waves.attach('.md-btn-wave,.md-fab-wave', ['waves-button']);
                    $window.Waves.attach('.md-btn-wave-light,.md-fab-wave-light', ['waves-button', 'waves-light']);
                    if(detectIE()) {
                        $('svg,canvas,video').each(function() {
                            var $this = $(this),
                                height = $(this).attr('height'),
                                width = $(this).attr('width');

                            if(height) {
                                $this.css('height', height);
                            }
                            if(width) {
                                $this.css('width', width);
                            }
                            var peity = $this.prev('.peity_data,.peity');
                            if(peity.length) {
                                peity.peity().change()
                            }
                        });
                    }
                },600);

            });

            $rootScope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
                // main search
                $rootScope.mainSearchActive = false;
                // secondary sidebar
                $rootScope.sidebar_secondary = false;
                $rootScope.secondarySidebarHiddenLarge = false;

                if($($window).width() < 1220 ) {
                    // hide primary sidebar
                    $rootScope.primarySidebarActive = false;
                    $rootScope.hide_content_sidebar = false;
                }
                if(!toParams.hasOwnProperty('hidePreloader')) {
                    $rootScope.pageLoading = true;
                    $rootScope.pageLoaded = false;
                }
            });

            // fastclick (eliminate the 300ms delay between a physical tap and the firing of a click event on mobile browsers)
            FastClick.attach(document.body);

            // get version from package.json
            $http.get('./package.json').then(function onSuccess(response) {
                $rootScope.appVer = response.version;
            });

            // modernizr
            $rootScope.Modernizr = Modernizr;

            // get window width
            var w = angular.element($window);
            $rootScope.largeScreen = w.width() >= 1220;

            w.on('resize', function() {
                return $rootScope.largeScreen = w.width() >= 1220;
            });

            // show/hide main menu on page load
            $rootScope.primarySidebarOpen = $rootScope.largeScreen;

            $rootScope.pageLoading = true;

            // wave effects
            $window.Waves.init();
            $rootScope.resetParameters=function(){
                $rootScope.cotizacion.Items = 0;
                $rootScope.showSugerido = 0;
                $rootScope.LVendedores=0;
                $rootScope.CotizacionId =0;
            }
        }
    ])
    .run(['PrintToConsole', function(PrintToConsole) {
        PrintToConsole.active = false;
    }])
;
