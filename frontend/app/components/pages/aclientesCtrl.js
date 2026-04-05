angular
    .module('calderonApp')
    .controller('cliente_atencionCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
         $scope.custid =  $stateParams.CustId;
         $scope.dFactura=[];
         
if($rootScope.dSession.Usuario === 'Anonimo'){
                            $location.path( "/login" );

            }else{
          
           $scope.lcreason = [];
         $http.post(baseUrl)
                 .then(function(data){
               $scope.lcreason = data.data; 
               console.log($scope.lcreason);
         });
          
          $scope.factura = "";
          $scope.gate = 1;
         //   OBTENER LISTA DE FACTURAS
         $scope.getFacturasAtencion = function(){
          $http.post(baseUrl,{factura:'0000', gate:$scope.gate})
                            // $http.post(baseUrl, {custid:$scope.custid })
                                .then(function (data) {
                                    $scope.lFacturas = data.data; 
                                });
                            };                  
           $scope.getfacturasExtenporaneas=function(){
               
             $http.post(baseUrl)
                                .then(function (data) {
                              var contact_list   =  data.data;
                    //  console.log(contact_list);
            $rootScope.resetParameters();        
            $rootScope.cActivos = contact_list['Activos'];
            $rootScope.cInactivos = contact_list['Inactivos'];
            $rootScope.cBloqueados = contact_list['Bloqueados'];
                        $rootScope.LVendedores =1;


                                });
           }   
            $scope.searchFacturas="";
       //    console.log($scope.searchFacturas);
         $scope.buscarFactura=function(x){
          var  factura =   x;
              $http.post(baseUrl, {factura:factura})
                                .then(function (data) {
                               $scope.respuesta   =  data.data[0].res;
                               $scope.facEncontradas   =  data.data;
                               



                                });
         }
                                
            $scope.regresarLista=function(){
                 $scope.factura = "";
          $scope.gate = 1;
            }  
            $scope.df=[];
            $scope.df.comentarios="";
            $scope.df.rguia ="";
            $scope.guia=true;
            $scope.goReclamar=function(x){
            $scope.df=[];
            $scope.df.comentarios="";
            $scope.df.rguia ="";
                $scope.gate=2;
                 $http.post(baseUrl,{factura:x, gate:$scope.gate})
                            // $http.post(baseUrl, {custid:$scope.custid })
                                .then(function (data) {
                                    $scope.dFactura = data.data; 
                                    $scope.respuesta = $scope.dFactura[0].respuesta; 
                                     $scope.Factura = $scope.dFactura[0].factura; 
                                     $scope.SubTotal = $scope.dFactura[0].SUBTOTAL;
                                     $scope.Total =$scope.dFactura[0].TOTAL;
                                     $scope.df.comentarios =$scope.dFactura[0].comentarios;
                                     $scope.df.rguia =$scope.dFactura[0].rguia;
                                     if($scope.df.rguia === '1'){
                                        $scope.sguia=''; 
                                        $scope.nguia=true; 
                                     }else{
                                          $scope.sguia=true; 
                                           $scope.nguia=''; 
                                     }
                                     console.log($scope.nguia);
                                     $scope.IVA = $scope.Total -$scope.SubTotal;
                                    
                                    if($scope.respuesta === 1){
                                      $scope.factura = x; 
                                     
                                    }
                                });
                                
            }
            
             $scope.id = [];        
             $scope.seleccionar = function(x){
                 console.log(x);
               var d = x;
               if(d.reasonCD  &&  d.reasonCD.length > 0 && d.cantidadAclaracion > 0){
                   var cantidadPedido = d.cantidadPedido;
                   var cantidadAclaracion=d.cantidadAclaracion;
                   var factura = d.factura;
                   var invtid= d.invtid;
                   var precioUnitario= d.precioUnitario;   
                   var motivo = d.reasonCD;
                    $http.post(baseUrl,{
                        'cantidad':cantidadPedido, 
                        'cantidadAclaracion':cantidadAclaracion,
                        'factura':factura, 
                        'invtid':invtid, 
                        'precioUnitario':precioUnitario,
                        'motivo':motivo}) 
                           // $http.post(baseUrl, {custid:$scope.custid })
                               .then(function (data) {
                                    $scope.dFactura = data.data; 
                                    $scope.respuesta = $scope.dFactura[0].respuesta; 
                                     $scope.Factura = $scope.dFactura[0].factura; 
                                     $scope.SubTotal = $scope.dFactura[0].SUBTOTAL;
                                     $scope.Total =$scope.dFactura[0].TOTAL;
                                     $scope.IVA = $scope.Total -$scope.SubTotal;
                                    if($scope.respuesta === 1){
                                      $scope.factura = x; 

                                    }
                                }); 
               }
             }
             $scope.removerItem=function(x){
               var invtid= x.invtid;  
               $http.post(baseUrl,{
                        
                        'invtid':invtid}) 
                           // $http.post(baseUrl, {custid:$scope.custid })
                             .then(function (data) {
                                                                       $scope.dFactura = data.data; 
                                    $scope.respuesta = $scope.dFactura[0].respuesta; 
                                     $scope.Factura = $scope.dFactura[0].factura; 
                                     $scope.SubTotal = $scope.dFactura[0].SUBTOTAL;
                                     $scope.Total =$scope.dFactura[0].TOTAL;
                                     $scope.IVA = $scope.Total -$scope.SubTotal;
                                    if($scope.respuesta === 1){
                                      $scope.factura = x; 

                                    }
                                    });
               
             }
             $scope.code="";
             $scope.buscarCodigoClick=function(x){
                  $scope.lFacturas=[];
              var codigo = x;
              var gate = 3;
              $http.post(baseUrl,{factura:x, gate:gate})
                            // $http.post(baseUrl, {custid:$scope.custid })
                                .then(function (data) {
                                    $scope.lFacturas = data.data; 
                                });
            }
            $scope.buscarCodigo=function($event, x){
               $scope.buscarCodigoClick(x);
            }
            $scope.aClientes=[];
            $scope.openImageWindows=function(x){
                console.log(x);
                 $scope.aClientes=[];
                 $scope.aClientes.invtid  = x.invtid;
                 $scope.aClientes.Descripcion = x.Descripcion;
                 $scope.aClientes.factura=x.factura;
                   UIkit.modal("#modal_CargaImagenes").show(); 

            } 
             $scope.listaImagenes=[];
            $scope.SubirImagenRecibo = function(){
        console.log($scope.aClientes);
        
           if(!$scope.imagenRec[0]){
                    console.log('NODEBERIA');
                }
                    else{
                                       $scope.form.imageRecibo = $scope.imagenRec[0];
    
	      	$http({
			  method  : 'POST',
			  url     : baseUrl,
			  processData: false,
			  transformRequest: function (data) {
			      var formData = new FormData();
			      formData.append("image", $scope.form.imageRecibo);  
			      formData.append("factura",$scope.aClientes.factura);  
			      formData.append("invtid", $scope.aClientes.invtid);  
			      return formData;  
			  },  
			  data : $scope.form,
			  headers: {
			         'Content-Type': undefined
			  }
		   }).then(function(data){
                       console.log(data.data);
                       $scope.listaImagenes=[];
		      $scope.listaImagenes = data.data;
                      
                      
		   });
                    }
               }  
               $scope.currentFile='';
               $scope.form=[];
                       $scope.form.imageRecibo='';
            $scope.uploadFileRec = function(element){
                console.log(element.files[0].name);
                console.log(element.files[0]['name']);
         $scope.currentFile = element.files[0].name;
         $scope.form.imageRecibo=$scope.currentFile;
          var reader = new FileReader();
        reader.onload = function(event) {

		      $scope.image_source = event.target.result

		      $scope.$apply(function($scope) {

		       $scope.imagenRec = element.files;

		      });

		    }
           reader.readAsDataURL(element.files[0]);
            
        timeoutPromise = $timeout(function() { 
            $scope.SubirImagenRecibo();  
             
                   }, 1000);          
     }     
             
             $scope.res=[];
             $scope.comentarios='';
             $scope.GuardaAclaracion=function(x){
                 console.log(x);
                 var comentarios=x.comentarios;
                 var rguia=x.rguia;
                 
                 $http.post(baseUrl,{comentarios:comentarios, rguia:rguia}) 
                           // $http.post(baseUrl, {custid:$scope.custid })
                              .then(function (data) {
                                    $scope.res = data.data; 
                            console.log($scope.res);
                                     UIkit.modal("#modal_ticketGuardado").show();  
                                });
             }
            $scope.$on('onLastRepeat', function (scope, element, attrs) {
                $scope.$apply(function () {
                    UIkit.grid($('#contact_list'),{
                        controls: '#contact_list_filter',
                        gutter: 20
                    });
                });
            })

        } // termina el else de envío a login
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
            $scope.custId = $stateParams.CustId;
          //  console.log($scope.custId);
                             $http.post(baseUrl, {custid:$scope.custid })
                            // $http.post(baseUrl, {custid:$scope.custid })
                                .then(function (data) {
                                    $scope.dg = data.data['DatosGenerales']; 
                                    $scope.dirEntrega = data.data['DireccionEntrega']; 
                                });
                              
                        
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
    ]);
    
    
    
    
    