angular
    .module('calderonApp')
    .controller('contact_listCtrl', [
        '$rootScope',
        '$scope',
        '$window',
        '$http',
        '$location',
        function ($rootScope,$scope,$window,$http, $location) {
        $scope.latitude = ""; //Obtenemos info de la localizaicon
        $scope.longitude = ""; //Obtenemos info de la localizaicon
        $scope.accuracy = ""; //Obtenemos info de la localizaicon  
            
         $scope.regLocalizacion = function(){
            
             
             
             navigator.geolocation.getCurrentPosition(function(position){
      $scope.$apply(function(){
        var latitude = String(position.coords.latitude); //Obtenemos info de la localizaicon
        var longitude = String(position.coords.longitude); //Obtenemos info de la localizaicon
        var accuracy = position.coords.accuracy; //Obtenemos info de la localizaicon
        

        
           $http.post(baseUrl,{latitude:latitude,longitude:longitude, accuracy:accuracy })
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                                
                       var res   =  data.data; 
               if(res.Respuesta === 'Guardado'){
                    UIkit.modal("#Confirmacion").show();  
               }
               

            })
        
        
      });
    });
         }
            
           $scope.getPoliticas = function(){
               console.log('GET POLITICAS');
               $location.path( "/pages/Publicaciones" );
           } 
            
            $scope.q = "";
            
            
            // get all companies from array
           
         $rootScope.listaProductos=[];
            $rootScope.MuestraPages=0;
            $scope.getOfertas=function(x){
                 $scope.listaProductoss=[];
                if( x === 0){
                  $scope.currentPage = 1;  
                }
              else{
               $scope.currentPage = x; 
            }
            if($scope.currentPage === 0){
                $scope.currentPage = 1;
            }
                $scope.pagerFavorites = 0;
               
           
               
$rootScope.currentPage=1;
    var page=$rootScope.currentPage; 
    
     $rootScope.MuestraPages =0;
                 $http.post(baseUrl,{page:x,string:'Ofertas', items:12})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
                        console.log($rootScope.nPages);
            $location.path( "/pages/consultaProductos" );

            })
        }

            


            $scope.$on('onLastRepeat', function (scope, element, attrs) {
                $scope.$apply(function () {
                    UIkit.grid($('#contact_list'),{
                        controls: '#contact_list_filter',
                        gutter: 20
                    });
                });
            });
            
                  
            
            

        }
    ]).controller('contact_Gerencia', [
        '$rootScope',
        '$scope',
        '$window',
        '$stateParams',
        '$http',
        '$location',
        function ($rootScope,$scope,$window,  $stateParams, $http, $location) {
             if($rootScope.dSession.Usuario === 'Anonimo'){
                            $location.path( "/login" );

            }
            $rootScope.toBarActive = true;
         
            }
    ]);