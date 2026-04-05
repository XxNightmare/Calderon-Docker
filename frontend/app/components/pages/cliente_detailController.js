angular
    .module('calderonApp')
    .controller('cliente_detailCtrl', [
        '$rootScope',
        '$scope',
        '$window',
        '$stateParams',
        '$http',
        '$location',
        function ($rootScope,$scope,$window,  $stateParams, $http, $location) {
         $scope.custid =  $stateParams.CustId;
         
if($rootScope.dSession.Usuario === 'Anonimo'){
                            $location.path( "/login" );

            }
          
         //   console.log($scope.cActivos);
            // get all companies from array
           

            


            $scope.$on('onLastRepeat', function (scope, element, attrs) {
                $scope.$apply(function () {
                    UIkit.grid($('#contact_list'),{
                        controls: '#contact_list_filter',
                        gutter: 20
                    });
                });
            })

        }
        
        
        
        
    ]).controller('cliente_Datos', [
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
            
            
            $scope.dg=[];
            $scope.eCuenta=[];
          //  console.log($scope.custId);
          $scope.getDClientes=function(x){
              var custid = x;
              console.log(custid);
                             $http.post(baseUrl, {custid:custid })
                                .then(function ( data ) {
                                    $scope.dg = data.data['DatosGenerales']; 
                                    $scope.dirEntrega = data.data['DireccionEntrega']; 
                                })
                            };   
                      $scope.imgPayCash="";      
          $scope.openBarCode=function(y){
              var x = y;
              $scope.imgPayCash = x;
              console.log($scope.imgPayCash);
                UIkit.modal("#modal_payCash").show();
          }
                        
        }]).controller('cliente_estadoCuenta', [
        '$rootScope',
        '$scope',
        '$window',
        '$stateParams',
        '$http',
        function ($rootScope,$scope,$window,  $stateParams, $http) {
            if($rootScope.dSession.Usuario === 'Anonimo'){
                            $location.path( "/login" );

            }
            
            $scope.dg=[];
            $scope.eCuenta=[];
            $scope.custId = $stateParams.CustId;
         //   console.log($scope.custId);
         
                          //   $http.post(baseUrl, {custid:$scope.custid })
                             $http.post(baseUrl)
                                .then(function (data) {
                                    $scope.eCuenta = data.data['estadoCuenta']; 
                                    $scope.Totales = data.data['Totales']; 
                                }); 
                              
            $scope.estadoCuentaEnviar=function(){
   
 

    $http.post(baseUrl,{ gate : 2})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 if(respuesta === 1){
                     $window.open('../CotizacionesPDF/'+$rootScope.CustId+'/miBalance.pdf', '_blank');
                     }
                }); 

   
}                    
                     
        }]).controller('productos_Controller', [
        '$rootScope',
        '$scope',
        '$window',
        '$stateParams',
        '$http',
        function ($rootScope,$scope,$window,  $stateParams, $http) {
            if($rootScope.dSession.Usuario === 'Anonimo'){
                            $location.path( "/login" );

            }
            
            $scope.custId = $stateParams.CustId;
        //    console.log($scope.custId);
            $scope.q="";
            $rootScope.toBarActive = true;
            $scope.product=[];
            $scope.$on('$destroy', function() {
                $rootScope.toBarActive = false;
            });
            
            $scope.BusquedaProductos = function(q){
                $scope.rowProductos = [];
                $scope.sBusqueda="";
                    $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                        $scope.precio = data.data;
                });
            }
            $scope.BuscarProducto=function($event, x){
        var q = x;
    var keyCode = $event.which || $event.keyCode;
    if (keyCode === 13) {
        
   $scope.BusquedaProductos(q);
        }
}

$scope.AddCarrito=function(x){
    console.log(x);
    var codigo = x.invtid.trim();
    var cantidad = x.cantidad;
    
                     $http.post(baseUrl,
                    //$http.post(baseUrl,
                    {custId:$scope.custId, invtId:codigo, cantidad:cantidad})
                            .then(function (data){
                        $scope.carrito_productos = data.data;
                });
}

$rootScope.word = 'Alternador,Chevy,'
$rootScope.zoomIn=[];
   $rootScope.BusquedaProductos($scope.word);
    $rootScope.zoom = function(x){
      //  console.log(x);
        $rootScope.zoomIn.image =x.imagen;
        $rootScope.zoomIn.descripcion = x.descr;
    }
    
            

            $scope.grid_view = true;
            $scope.list_view = false;
            $scope.limite = 50;
            $scope.changeView = function($event,view) {
                $event.preventDefault();
                if(view == 'grid') {
                    $scope.list_view = false;
                    $scope.grid_view = true;
                    $scope.limite = 50;
                } else {
                    $scope.list_view = true;
                    $scope.grid_view = false;
                    $scope.limite = 4000;
                }
            }

        }
    ]).controller('history_Controller', [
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
            
            $scope.custId = $stateParams.CustId;
            $rootScope.toBarActive = true;
            $scope.hinvtid ="";
            $scope.history_data = [];
            $scope.getHIstory = function($event, x){
                var invtid = x;
               
                var keyCode = $event.which || $event.keyCode;
    if (keyCode === 13) {
         $scope.history_data = [];
                   $http.post(baseUrl,{custId:$scope.custId, InvtId:invtid})
                  //  $http.post(baseUrl,{custId:$scope.custId, InvtId:invtid })
                            .then(function (data ){
                        $scope.history_data = data.data;
                });
            }
            }
            
            
            }
    ]).controller('favoritos_Controller', [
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
            $scope.custId = $stateParams.CustId;
            $rootScope.toBarActive = true;
            $scope.hinvtid ="";
            $scope.pfavorito = "";
            $scope.history_data = [];
                $scope.favorite_data = [];
                    $http.post(baseUrl)
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        $scope.favorite_data = data.data;
                });
                
            
            }//catalogo_Controller
    ]).controller('preferencias', [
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
            $scope.custId = $stateParams.CustId;
            $rootScope.toBarActive = true;

            $scope.pref = [];
             $scope.Mensaje='';
             $scope.Class ='';
            $scope.guardarPreferencias=function(x, y){
                var gg = y;
                
                if(gg > 0){
                var porcentaje = x.porcentaje;
                var mostrarpsugerido = x.mostrarpsugerido;
                var status = 0;
                var gate = 1;
            }else{
                 var porcentaje = 40;
                var mostrarpsugerido = 0;
                var status = 0;
                var gate = 0;
            }
                    $http.post(baseUrl,
                    {porcentaje:porcentaje, mostrarpsugerido:mostrarpsugerido,status:status,gate:gate })
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                                console.log(data.data);
                        $scope.pref = data.data.Detalle;
                        $scope.Mensaje = data.data.Respuesta.Mensaje;
                        $scope.Class = data.data.Respuesta.Mensaje;
                       UIkit.notify({
                                message: $scope.Mensaje ,
                                status: $scope.Class,
                                timeout: 1000,
                                pos: 'top-right'
                                });  
                });
                
            }
            $scope.guardarPreferencias($scope.pref, 0);
            }//catalogo_Controller
            
    ]).controller('cat_Controller', [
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
            $scope.custId = $stateParams.CustId;
            $rootScope.toBarActive = true;

            $scope.pref = [];
            $scope.guardarPreferencias=function(x, y){
                var gg = y;
                
                if(gg > 0){
                var porcentaje = x.porcentaje;
                var mostrarpsugerido = x.mostrarpsugerido;
                var status = 0;
                var gate = 1;
            }else{
                 var porcentaje = 40;
                var mostrarpsugerido = 0;
                var status = 0;
                var gate = 0;
            }
                    $http.post(baseUrl,
                    {porcentaje:porcentaje, mostrarpsugerido:mostrarpsugerido,status:status,gate:gate })
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                                console.log(data.data);
                        $scope.pref = data.data;
                });
                
            }
            $scope.guardarPreferencias($scope.pref, 0);
            }//catalogo_Controller
            
    ]);
    
    
    
    
    