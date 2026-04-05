angular
    .module('calderonApp')
    .controller('main_headerCtrl', [
        '$timeout',
        '$scope',
        '$rootScope',
        '$window',
        '$state',
        '$http',
        '$location',
        function ($timeout,$scope,$rootScope,$window,$state, $http, $location) {
            $scope.searchCLient=[];
            $scope.searchCLient.string = "";
            $scope.searchCLient.inBuscar = "";
            $rootScope.MuestraPages =0;
          
            $rootScope.buscarClienteGeneral=function($event, x){
               console.log(x);
            var tipo = x.inBuscar;
            var string = x.string;
            var familia = '';
            var marca = '';
                familia = '00';
                marca = '00';                
                if(tipo === 'Cliente'){
                    $http.post(baseUrl,{string:string})
                     //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                        .then(function (data ){
                       var contact_list   =  data.data;         
                    $rootScope.cActivos = contact_list['Activos'];
                    $rootScope.cInactivos = contact_list['Inactivos'];
                    $rootScope.cBloqueados = contact_list['Bloqueados'];
                    $rootScope.showListaClientes = true;
                    $rootScope.showListaVendedores = false;
                    $location.path( "/pages/contact_list" );
                });
            } else if (tipo === 'Producto'){
            $scope.searchCLient.string = "";
            $scope.searchCLient.inBuscar = "";
            $rootScope.MuestraPages =0;
                var custId ='0000'; 
                var page=1; 
                var filas = 10; 
                var idLinea = '00';

             $http.post(baseUrl,{page:page,string:string, familia: familia, marca: marca, idLinea: idLinea })
                    //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/10);
            
$location.path( "/pages/consultaProductos" );
 
                });
            } else if (tipo === 'Vendedor'){
                 
                 $http.post(baseUrl, {nombre:string})
                                .then(function (data) {
                              var vendedores_list   =  data.data.Activos;
                    //  console.log(contact_list);
            $rootScope.vendedoresList = vendedores_list;
             $location.path( "/pages/contact_list" );
             

                                });
            }                
            }
            $scope.user_data={alerts:[],messages:[]};
            $scope.alerts_length = 0;
            $scope.messages_length = 0;

            function normalizeArrayPayload(payload){
                return Array.isArray(payload) ? payload : [];
            }

            $scope.getMensajesMercadotecnia=function(){
                $http.post(baseUrl)
                                .then(function (data) {
                              $scope.user_data.messages = normalizeArrayPayload(data.data);
                              $scope.messages_length = $scope.user_data.messages.length;
                    //  console.log(contact_list);
             
             

                                })
                                .catch(function(){
                                    $scope.user_data.messages = [];
                                    $scope.messages_length = 0;
                                });
                
            }
            $scope.getMensajesMercadotecnia();

          //  $scope.alerts_length = $scope.user_data.alerts.length;
          //  $scope.messages_length = $scope.user_data.messages.length;
            
                    

            $('#menu_top').children('[data-uk-dropdown]').on('show.uk.dropdown', function(){
                $timeout(function() {
                    $($window).resize();
                },280)
            });

            // autocomplete
            $('.header_main_search_form').on('click','#autocomplete_results .item', function(e) {
                e.preventDefault();
                var $this = $(this);
                $state.go($this.attr('href'));
                $('.header_main_search_input').val('');
            })

        }
    ])
;