angular
    .module('calderonApp')
    .controller('invoicesCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
            $rootScope.sidebar_secondary = true;
            $scope.nproducto=[];
            $scope.nproducto.siteid='00';
            $rootScope.invoices_data=[];
            $scope.nproducto.precioUnitario=0;
            $scope.nproducto.cantidad=1;
            $scope.CotizacionVista =0;
            $scope.dTotal=[];
            $scope.dDetalle=[];
            $scope.DetalleCotiza=[];
            
            $scope.getCotizaciones=function(){
                        $rootScope.checkSession();
    
            $http.post(baseUrl)
                            .then(function (data){
                       $rootScope.invoices_data = data.data;
                       $rootScope.rowsCotizaciones = $rootScope.invoices_data.length;
                       //ui-sref="restricted.pages.invoices.details({ invoiceId:invoice.id})"
                        /*  unset($_SESSION['MM_FormaPago']);
  unset($_SESSION['MM_usoCFDI']); */
                });
            }   
                if($rootScope.CotizacionId > 0){
                    var cotizacionId = $rootScope.CotizacionId;
                  $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { cotizacionId:cotizacionId})
                                    .then(function (data){
                                   
                                   $scope.dCotizacion = data.data.headers;
                                   $scope.dTotal = data.data.totales;
                                   $scope.dDetalle= data.data.items;
                          
                                
                        });  
                }
                    
           $rootScope.zoomIn=[];
            $rootScope.zoom=function(x){
               
                var data = x;
                $rootScope.zoomIn.codigo = x.invtid;
                $rootScope.zoomIn.image = x.imagen;
                $rootScope.zoomIn.descripcion = x.descr;
                
            }
            
             $scope.video_data = [
                {
                    id: '-CYs99M7hzA',
                    name: 'Unboxing the HERO4',
                    source: 'Mashable'
                },
                {
                    id: 'te689fEo2pY',
                    name: 'Apple Watch Unboxing & Setup',
                    source: 'Unbox Therapy'
                },
                {
                    id: '7AFJeaYojhU',
                    name: 'Energous WattUp Power Transmitter',
                    source: 'TechCrunch'
                },
                {
                    id: 'hajnEpCq5SE',
                    name: 'The new MacBook - Design',
                    source: 'Apple'
                }
            ];
            
            /*
             * nproducto.precioUnitario * nproducto.cantidad
            $scope.tipopago=[];
            $http.post(baseUrl)
                                    .then(function (data){
                                $scope.tipopago = data.data;

                                
                        });
            */
           $scope.checkPrecio=function(x,y){
                console.log(x);
                console.log(y);
            }
           $rootScope.eProd=[];
           $rootScope.editItem=function(x){ //DetalleId
               $rootScope.eProd=[];
               var producto= x;
               console.log(producto);
               $rootScope.eProd = producto;
                       UIkit.modal("#EditarItem").show();  

}
           
           $rootScope.setCotizacionId =function(x){
                var cotizacionId = x;
                 $rootScope.sidebar_secondary = true;
                $rootScope.CotizacionId  = x;
                $http.post(baseUrl,{cotizacionId:cotizacionId })
                            .then(function (data){
                        $rootScope.res = data.data[0];
                        $rootScope.cotizacion.Items =$rootScope.res.Items;
                        $rootScope.cotizacion.status = $rootScope.res.Status;
                        $location.path('/pages/invoices/details/'+cotizacionId); //ui-sref="restricted.pages.invoices.details({ invoiceId:invoice.id})"
                        /*  unset($_SESSION['MM_FormaPago']);
  unset($_SESSION['MM_usoCFDI']); */
                });
            }
            $rootScope.setCotizacionIdEdicion =function(x){
                var cotizacionId = x;
                $rootScope.CotizacionId  = x;
                $http.post(baseUrl,{cotizacionId:cotizacionId })
                            .then(function (data){
                        $rootScope.res = data.data[0];
                        $rootScope.cotizacion.Items =$rootScope.res.Items;
                        $rootScope.cotizacion.status = $rootScope.res.Status;
                });
            }
            $scope.BusquedaLineas=function(x){
                console.log(x);
            }
           
            $scope.getDetalleProducto = function(x){
                console.log(x);
                var invtid = x;
             $http.post(baseUrl)
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
        $scope.misproducts_data = datos;
    $scope.productosRelacionados = data['productosRelacionados'];
  //  console.log($scope.productosRelacionados);
    $scope.productosSustitutos = data['productosSustitutos'];
    $scope.productosComponentes = data['productosComponentes'];
    $scope.dg.Familia = $scope.dg['familia'];
    $scope.dg.Linea = $scope.dg['linea'];
    $scope.dg.ABC = $scope.dg['abc'];
    $scope.dg.CLASS=$scope.dg['clase'];
    $scope.dg.porigen=$scope.dg['porigen'];
    $scope.dg.Categoria = $scope.dg['categoria'];
    $scope.dg.MarcaProducto=$scope.dg['marca']; 
    
    $scope.imagen = $scope.dg.imagen;
    $scope.refComercial ="";
    $scope.refOem ="";
    $scope.refCompetencia ="";
    $scope.refProveedor ="";
    

    $scope.ndpGenerales = $scope.dpGenerales.length;
    $scope.crefComercial = data['rComercial'];
    $scope.crefCompetencia = data['rCompetencia'];
    $scope.crefOEM = data['rOEM'];
    
    $scope.crefProveedor = data['rProveedor'];
    $scope.ncrefComercial = $scope.crefComercial.length;    
    $scope.ncrefOEM = $scope.crefOEM.length;
    $scope.ncrefCompetencia = $scope.crefCompetencia.length; 
    $scope.ncrefProveedor = $scope.crefProveedor.length; 
                        
                });                
                
            }
           
            $scope.setCantidad=function($event, x){
              var myEl = document.getElementById(x);
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();  
            }
            $scope.setFocus=function($event, x){
                 var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                var myEl = document.getElementById(x);
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();
                              }
            }
            $scope.invtidHistory ='00';
            $scope.historialGet=function(x){
               var code = x;
               if(code !== '00' ){
                $http.post(baseUrl, {InvtId:code})
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                                
                        $rootScope.historyData = data.data;
                }); 
            }
            }
            $scope.historialGet($scope.invtidHistory);
            $scope.selectProducto=function($event, x){
                $scope.nproducto.precioUnitario="";
            var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                 var q = x;
                var invtid = q.invtid;
                 $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { invtid:invtid, gate:2})
                                    .then(function (data){
                                       
                                $scope.res = data.data;

                                if($scope.res.respuesta === 1){
                                  
                                    $scope.nproducto.descripcion = $scope.res.descripcion;
                                    $scope.nproducto.precioUnitario = $scope.res.precio;
                                    console.log($scope.nproducto.precioUnitario);
                                    $scope.nproducto.cantidad = 1;
                                   // $scope.session();
                                  var myEl = document.getElementById('precioUnitario');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();
                                }
                        });
                }
};          
 $scope.selectProductoBlur=function( x){
                $scope.nproducto.precioUnitario="";
                 var q = x;
                var invtid = q.invtid;
                if(invtid.length > 0){
                 $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { invtid:invtid, gate:2})
                                    .then(function (data){
                                       
                                $scope.res = data.data;

                                if($scope.res.respuesta === 1){
                                  
                                    $scope.nproducto.descripcion = $scope.res.descripcion;
                                    $scope.nproducto.precioUnitario = $scope.res.precio;
                                    console.log($scope.nproducto.precioUnitario);
                                    $scope.nproducto.cantidad = 1;
                                   // $scope.session();
                                  var myEl = document.getElementById('precioUnitario');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();
                                }
                        });
                    }
};   


$scope.checkPrecio=function($event, x){
    //console.log(x);
    var invtid = x.invtid
    var precio = x.precioUnitario;
    var cantidad = x.cantidad;
     var keyCode = $event.which || $event.keyCode;
    if (keyCode === 13) {
     $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { invtid:invtid, precio:precio, gate:3, cantidad:cantidad})
                                    .then(function (data){
                                $scope.res = data.data;
                                if($scope.res.Descuento !=='Autorizado'){
                                    var Sugerido=($scope.res.precioSugerido *1);
                                    var Minimo = $scope.res.PrecioMinimo * 1;
                                     $scope.nproducto.precioUnitario= Sugerido;
                                     

                                    UIkit.modal.confirm('Qué precio desea Aplicar? <BR/> Minimo: <strong>$'+Minimo+'</strong>  <br/>Sugerido: <strong>$'+Sugerido+'</strong> ',function(){
                                        $scope.nproducto.precioUnitario=Minimo;},{
      labels: {
        Cancel: 'Sugerido',
        Ok: 'Minimo'
      }
    });                                   // UIkit.modal.alert('El precio minimo es: ' + $scope.res.PrecioMinimo);
                                }else{
                                   var myEl = document.getElementById('cantidad');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();  
                                }
                               
                        });
    }
}

    $scope.selectAllContent= function($event) {
       $event.target.select();
    };


$rootScope.gc=[];
$rootScope.getAtencion=function(x){
    var cotizacionId = $scope.dCotizacion.CotizacionId;
    var descripcion = $scope.dCotizacion.descripcion;
    var atencion = $scope.gc.antencion;
    var email = $scope.gc.email;
    var mensaje = $scope.gc.mensaje;
   
    
}
$rootScope.content_preloader_hide('regular');
$rootScope.showPreloader     = 0;   
$rootScope.guardaAtencion=function(x){
    $rootScope.content_preloader_show('regular');
    $rootScope.showPreloader = 1;
    var atencion = x.atencion;
    var descripcion = x.descripcionAtencion;
    var email = x.email;
    var mensaje = x.mensaje;
    var cotizacionId = $scope.dCotizacion.CotizacionId;
     $http.post(baseUrl,
        { cotizacionId:cotizacionId, descripcion:descripcion, atencion : atencion, email:email, mensaje:mensaje})
                            .then(function (data){
                    $rootScope.setCotizacionId(cotizacionId);
                    $scope.getCotizaciones();
                    UIkit.modal("#Guardar_Cotizacion").hide();  
                    $rootScope.content_preloader_hide('regular'); 
                    $rootScope.showPreloader = 0;    
                    $rootScope.cotizacion.status = data.data.status;
                    $rootScope.showPreloader = 0;  
                        
                        
                });  
}
$scope.tipopago=[];
$scope.usoCFDI=[];
 $scope.metodopago =[];
$scope.ap=[];
$scope.ap.ShipToId="";

$scope.dire=[];
$scope.ap.tPago = $rootScope.formaPago;
$scope.ap.mPago = $rootScope.metodoPago;
console.log($scope.ap.mPago);
$scope.getDirecciones=function(){
   $http.post(baseUrl)
                                    .then(function (data){
                                $scope.dEnvio = data.data;
                                $scope.ap.mPago = $rootScope.metodoPago;
                                console.log($scope.ap.mPago);
                                
                        }); 
};

            $scope.ap.usoCFDI = $rootScope.usoCFDI;
            $http.post(baseUrl)
                                    .then(function (data){
                                $scope.tipopago = data.data.formasPago;
                                $scope.usoCFDI = data.data.usoCFDI;
                                $scope.metodopagos = data.data.metodoPago;

                                
                        });
            
            $scope.addProducto=function(x){
               var invtid = x.invtid;
               var cantidad = x.cantidad;
               var precio = x.precioUnitario;
                $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio})
                            .then(function (data){
                        $scope.res = data.data;
                        
                        if($scope.res.respuesta === 1 || $scope.res.respuesta === '1'){
                            
                            $scope.nproducto.descripcion = $scope.res.descripcion;
                            $scope.nproducto.precioUnitario = $scope.res.precio;
                            $scope.nproducto.cantidad = 1;
                            $scope.nproducto.siteid='00';
                           // $scope.session();
                        }
                        
                });
            }
           
            
            $rootScope.page_full_height = true;
            $rootScope.headerDoubleHeightActive = true;
            $scope.$on('$destroy', function() {
                $rootScope.page_full_height = false;
                $rootScope.headerDoubleHeightActive = false;
            });
            if($stateParams.invoiceId){
             $scope.CotizacionVista = $stateParams.invoiceId;
            }else{
            $scope.CotizacionVista = 0;
    }       if($scope.CotizacionVista>0){
            $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { cotizacionId:$scope.CotizacionVista})
                                    .then(function (data){
                                   
                                   $scope.dCotizacion = data.data.headers;
                                   $scope.dTotal = data.data.totales;
                                   $scope.dDetalle= data.data.items;

                          
                                
                        });
                    }
            $scope.ActualizarItem=function(x){
                 var Cantidad = x.Cantidad;
                 var DetalleId = x.DetalleId;
                 var PUnitario = x.PUnitario;
                 var CotizacionId = $rootScope.CotizacionId;
                 var Invtid = x.Producto;
                 var Custid = $rootScope.CustId;
            $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { Invtid: Invtid, Cantidad:Cantidad, DetalleId:DetalleId, PUnitario:PUnitario, CotizacionId:CotizacionId, Custid:Custid })
                                    .then(function (data){
                                   $scope.dCotizacion = data.data.headers;
                                   $scope.dTotal = data.data.totales;
                                   $scope.dDetalle= data.data.items;                             
                        });     
            }
             $scope.DeleteItem=function(x){
                 var CotizacionId = $rootScope.CotizacionId;
                 console.log($rootScope.CotizacionId);
                 var DetalleId = x.DetalleId;
                  $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { DetalleId: DetalleId, CotizacionId:CotizacionId})
                                    .then(function (data){
                                    $scope.dCotizacion = data.data.headers;
                                   $scope.dTotal = data.data.totales;
                                   $scope.dDetalle= data.data.items;                         
                        });    
            }
            $scope.clearForm=function(){
                        $scope.nproducto=[];
                        $scope.nproducto.cantidad = 1;
                        $scope.nproducto.precioUnitario = 0;
            }
            $rootScope.enviarCotiza=function(x){
    var precio = x.precioUnitario;
    var precioCliente = 0;
    var invtid = x.invtid;
    var cantidad = x.cantidad;
    var descripcion = x.descripcion;
     var CotizacionId = $rootScope.CotizacionId;
    if(CotizacionId==="undefined" || CotizacionId === 0){
                                  CotizacionId = 0;
                               }
    
    var DetalleId = $rootScope.cotDetalleId;
    var standardPack = 1;
    var siteId=x.siteid;
  $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio, CotizacionId:CotizacionId, Descripcion:descripcion, DetalleId:DetalleId, precioCliente:precioCliente, siteId:siteId, standardPack:standardPack})
                            .then(function (data){
                       $scope.dCotizacion = data.data.headers;
                                   $scope.dTotal = data.data.headers;
                                   $scope.dDetalle= data.data.items;
                                   $rootScope.CotizacionId=$scope.dCotizacion.CotizacionId;
                                  $rootScope.setCotizacionIdEdicion($rootScope.CotizacionId);
                        $scope.nproducto=[];
                        $scope.nproducto.cantidad = 1;
                        $scope.nproducto.precioUnitario = 0;
                        var myEl = document.getElementById('codigo');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();  
                });  
}
            
            
            
                    
           

            $scope.getMonth = function(invoice,$index) {
                var prev_date = $rootScope.invoices_data[$index-1],
                    this_date = invoice.date;
                if(prev_date) {
                    return moment(this_date,'MM-DD-YYYY').format('MM') !== moment(prev_date.date,'MM-DD-YYYY').format('MM')
                } else if($index == 0) {
                    return true;
                }
            };
           $scope.vistaInvoice="";
        // invoice details
            $scope.invoice = utils.findByItemId($rootScope.invoices_data, $stateParams.invoiceId);

            if($scope.invoice) {

                $scope.invoice_dueDate = moment( new Date($scope.invoice.date) ).add($scope.invoice.due_date,'days').format('MM.DD.YYYY');

                // calculate total value
                $scope.invoice_total = function() {
                    var services = $scope.invoice.services,
                        services_length = services.length,
                        total_value = 0;
                    for($i=0;$i<services_length;$i++) {
                        var service_rate = services[$i].rate,
                            service_hours = services[$i].hours,
                            service_tax = services[$i].tax;

                        total_value += (service_rate * service_hours) + ((service_tax/100) * (service_rate * service_hours))
                    }
                    return total_value;
                };

                // calculate total tax
                

            }

        // new invoice
            $scope.invoiceData = {
               
                services: [
                    {
                        id: 1,
                        service_total: 0
                    }
                ]
            };
             $scope.vistaInvoice=true;

            // add new services
            $scope.addService = function($event) {
                $event.preventDefault();
                var newItemNo = $scope.invoiceData.services.length + 1;
                $scope.invoiceData.services.push({
                    'id': newItemNo,
                    'service_total': 0
                });
            };

            // calculate total value
            $scope.setTotal = function(service){
                if(service.service_rate && service.service_hours && service.service_tax) {
                    return service.service_total = ( (service.service_rate * service.service_hours) + ((service.service_tax/100) * (service.service_rate * service.service_hours)) ).toFixed(2)
                }
            };

            $('#invoice_submit').on('click',function(e) {
                e.preventDefault();
                var data = JSON.stringify($scope.invoiceData, null, 2);
                UIkit.modal.alert('<p>Invoice data:</p><pre>' + data + '</pre>');
            });
            
            $rootScope.rCotOrd=[];
            $scope.resOrden="";
            $scope.toOrder=function(x){
                console.log(x);
                $scope.showPreloader     = 1;   

                var cotizacionId = $rootScope.CotizacionId;
                var tPago = x.tPago;
                var usoCFDI= x.usoCFDI;
                var ShipToId = x.ShipToId;
                var mPago = x.mPago;
                var ordCustomer = x.ordCustomer;
                /*
                 @slsPrice
                 */
                
                $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { cotizacionId: cotizacionId, tPago:tPago,usoCFDI:usoCFDI, ShipToId:ShipToId, mPago:mPago, ordCustomer:ordCustomer })
                                    .then(function (data){   
                                     $rootScope.CotizacionId="";
                                     $rootScope.rCotOrd = data.data.ordenes;
                                     console.log($scope.resOrden );
                                     $rootScope.invoices_data =data.data.cotizaciones;
                                     
                                     $scope.showPreloader = 0; 
                                UIkit.modal("#aPedido").hide();
                                $rootScope.content_preloader_hide('regular'); 
                                 UIkit.modal("#modal_confirmacion").show();
                     
                       

                        }); ;
            };
            
          /* ----------------------------IMPORTAR ARCHIVOS -----------------------------*/  
$rootScope.pImportados=[];  
$rootScope.pErrores=[];
var progressbar = $("#file_upload-progressbar"),
                bar         = progressbar.find('.uk-progress-bar'),
                settings    = {

                    action: baseUrl, // upload url

                    allow : '*.(xlsx|xls)', // allow only images

                    loadstart: function() {
                        bar.css("width", "0%").text("0%");
                        progressbar.removeClass("uk-hidden");
                    },

                    progress: function(percent) {
                        percent = Math.ceil(percent);
                        bar.css("width", percent+"%").text(percent+"%");
                    },

                    allcomplete: function(response) {

                        bar.css("width", "100%").text("100%");

                        setTimeout(function(){
                            progressbar.addClass("uk-hidden");
                        }, 250);
                        $scope.res = angular.fromJson(response);
                        $rootScope.pImportados=$scope.res.data;
                        
                        $scope.nImportados = $scope.res.importados;
                        $scope.errores=$scope.res.errores;
                        if($scope.errores >= 1){
                         $rootScope.pErrores=$scope.res.derror;   
                        }
                        $scope.$apply(); 
                        if($scope.res.respuesta === 1){
                            setTimeout(function(){
                           UIkit.modal("#importFile").show();
                        }, 500);
                        
                            

                    }else if($scope.res.respuesta === 2){
                        alert("El Archivo está vacio")
                    }else if($scope.res.respuesta === 3){
                        alert("Ocurrió un Error")
                    }
                        
                        
                    }
                };

            var select = UIkit.uploadSelect($("#file_upload-select"), settings),
                drop   = UIkit.uploadDrop($("#file_upload-drop"), settings);

         $scope.cotizarImportados=function(){
             UIkit.modal("#modal_procesando").show();
             $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { cotizacionId:$scope.CotizacionVista})
                                    .then(function (data){
                                   console.log(data.data);
                                   $scope.dCotizacion = data.data.respuesta.cotizacionid;
                                   $rootScope.invoices_data=data.data.cotizaciones;
                                   UIkit.modal("#modal_procesando").hide();
                                   $location.path('/pages/invoices/details/'+$scope.dCotizacion); //ui-sref="restricted.pages.invoices.details({ invoiceId:invoice.id})"


                          
                                
                        });
         }       
          /* ---------------------------------------------------------------------------*/
          $scope.dOrden=[];
          $scope.DetalleordNbr=0;
          $scope.resExpress=[];
          $scope.showLoader = '';
          $scope.verOrdStatus=function(x){
             $scope.showLoader = 1;
              UIkit.modal("#modal_detalle").show(); 
           
            
              $scope.DetalleordNbr = x;
              
              
              $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { ordNbr:$scope.DetalleordNbr})
                                    .then(function (data){
                                         $scope.showLoader = '';  
                                   $scope.dOrden = data.data;
                                                         
                        }); 
             
                        
                        
          }
          $scope.otaDetalle = [];
          $scope.totales=[];
            $scope.getDetalleOta=function(x){
                var ota = x;
              $http.post(baseUrl,  { ordNbr:ota})
                                    .then(function (data){
                             $scope.otaDetalle = data.data.grid;
                     $scope.totales.subtotal = data.data.totales.subtotal;
                     $scope.totales.iva = data.data.totales.iva;
                     $scope.totales.total = data.data.totales.total;
                     $scope.totales.Orden = data.data.totales.orden;
                     
                            UIkit.modal("#modal_itemsOta").show();
                        }); 
            }
          $scope.Almacenes=[];
          
          
          $scope.getMenuSite = function($event, x){
                          var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                var invtid = x.invtid;
                $http.post(baseUrl,{invtid:invtid})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         $scope.Almacenes= data.data;
                 $scope.nproducto.siteid=$rootScope.SiteId;

                });
            }
            }
            $scope.getMenuSiteBlur = function( x){
                         
                var invtid = x.invtid;
                if(invtid.length>0 ){
                $http.post(baseUrl,{invtid:invtid})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         $scope.Almacenes= data.data;
                 $scope.nproducto.siteid=$rootScope.SiteId;

                });
            }
            }

          
/* EXPORTR A PDF invoice_content print_bg*/
            
$scope.toPdf = function(){
        html2canvas(document.getElementById('invoice_content print_bg'), {
            onrendered: function (canvas) {
                var data = canvas.toDataURL();
                var docDefinition = {
                    content: [{
                        image: data,
                        width: 500,
                    }]
                };
                pdfMake.createPdf(docDefinition).download("cotizacion.pdf");
            }
        });
     }
 /* Envía por correo la cotizacion*/
 $scope.sendCotizacion=function(){
     $scope.dCotizacion.mensaje = "Estimado: " + $scope.dCotizacion.atencion;
     $scope.dCotizacion.asunto="Cotizacion No. "+$scope.dCotizacion.CotizacionId;
 }
 $scope.confirmacion=[];         
$scope.enviarCotizacion=function(x){
    var custid = x.CustId;
    var correo = x.email;
    var asunto = x.asunto;
    var mensaje = x.mensaje;
   var cotizacionId = x.CotizacionId;
  $http.post(baseUrl,{cotizacionId:cotizacionId, gate : 1,correo:correo,asunto:asunto,  mensaje:mensaje })
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 console.log(respuesta);
                 if(respuesta === 1){
                     $scope.confirmacion.cliente=custid;
                     $scope.confirmacion.cotizacionId = cotizacionId;
                  UIkit.modal("#confirmacion_correo").show();

                     }
                });  
}

function doesFileExist(urlToFile) {
    var xhr = new XMLHttpRequest();
    xhr.open('HEAD', urlToFile, false);
    xhr.send();
     
    if (xhr.status == "404") {
        return false;
    } else {
        return true;
    }
}

$scope.descargaCotizacion=function(x){
    var custid = x.CustId;
   var cotizacionId = x.CotizacionId;
   
     var url = '../CotizacionesPDF/'+custid+'/'+cotizacionId+'.pdf';
   
   var result = doesFileExist(url);
 
if (result == true) {
   $window.open('../CotizacionesPDF/'+custid+'/'+cotizacionId+'.pdf', '_blank');
} else {
    $http.post(baseUrl,{cotizacionId:cotizacionId, gate : 2})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 if(respuesta === 1){
                     $window.open('../CotizacionesPDF/'+custid+'/'+cotizacionId+'.pdf', '_blank');
                     }
                }); 
}
   
}
 /*  
   
            */
            

            $scope.switches = {
                switch_d: true,
                switch_f: true,
                switch_g: true,
                switch_i: true,
                switch_model: true
            };
            $timeout(function() {
                $scope.switches.switch_model = false;
            }, 5000);

            $scope.switch_change = function() {
                console.log($scope.switches.switch_d);
                //console.log(angular.element('#switch_demo_large')[0].checked);
                //console.log(angular.element('#switch_demo_large').prop('checked'));
            };

            $('#switch_demo_2').prop('disabled',true);
            $timeout(function() {
                $('#switch_demo_2').prop('disabled',false)
            },5000);

            $scope.checkbox_demo_4 = true;
          
          
        }
    ]).controller('catalogoController', [   // invoicesController
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$location',
        function ($scope,$http, $rootScope,utils, $stateParams, $location) {
            $rootScope.checkSession();
             $('.preloader_example').click(function() {
                $timeout(function() {
                    $rootScope.content_preloader_hide();
                },3000)
            });
            $scope.checkPrecio=function(x,y){
                console.log(x);
                console.log(y);
            }
             $scope.changeView = function($event,view) {
                $event.preventDefault();
                if(view == 'grid') {
                    $scope.list_view = false;
                    $scope.grid_view = true;
                } else {
                    $scope.list_view = true;
                    $scope.grid_view = false;
                }
            }
            $scope.cTecnicas=[];
            $scope.cFisicas=[];
            $scope.crefComercial=[];
            $scope.crefCompetencia=[];
            $scope.crefOEM=[];
            $scope.psustitutos=[]
            $scope.generales=[];
            $scope.getDetalleProducto = function(x){
            //    console.log(x);
                var invtid = x.invtid;
             
             console.log($rootScope.imagenPrincipal);
             $http.post(baseUrl,{invtid:invtid})
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
                var data = data.data;
    
        $scope.relacionComponentes = data['pcomponentes'];
        $scope.relacionSustitutos = data['psustitutos'];
        $scope.relacionRelacionados = data['prelacionados'];               
        $scope.imagenes=data.imagenes;
        $scope.colspan=data.cols;
        $scope.generales = datos['cGenerales'];
        $rootScope.imagenPrincipal = $scope.cGenerales.imagen; 
        $scope.dg.MarcaProducto=$scope.cGenerales.marca;  
        $scope.productosRelacionados = data['productosRelacionados'];
        $scope.cTecnicas = data['cTecnicas'];
  //  console.log($scope.productosRelacionados);
    $scope.productosSustitutos = data['productosSustitutos'];
    $scope.productosComponentes = data['productosComponentes'];
    $scope.dg.Familia = $scope.dg['familia'];
    $scope.dg.Linea = $scope.dg['linea'];
    $scope.dg.ABC = $scope.dg['abc'];
    $scope.dg.CLASS=$scope.dg['clase'];
    $scope.dg.porigen=$scope.dg['porigen'];
    $scope.dg.Categoria = $scope.dg['categoria'];
    $scope.imagen = $scope.dg.imagen;
    $scope.refComercial ="";
    $scope.refOem ="";
    $scope.refCompetencia ="";
    $scope.refProveedor ="";


    $scope.crefComercial = data['rComercial'];
    $scope.crefCompetencia = data['rCompetencia'];
    $scope.crefOEM = data['rOEM'];
    console.log($scope.crefOEM);
    $scope.crefProveedor = data['rProveedor'];
    $scope.ncrefComercial = $scope.crefComercial.length;    
    $scope.ncrefOEM = $scope.crefOEM.length;
    $scope.ncrefCompetencia = $scope.crefCompetencia.length; 
    $scope.ncrefProveedor = $scope.crefProveedor.length; 

                        
                });                
                
            }
            $scope.ProCotizar=function(x){
   if($rootScope.CustId ==='NCLIENTE' || $rootScope.CustId ===''){
     UIkit.modal.alert("Elija un cliente para cotizar...");  
   }else{
    $scope.cotizar.producto=''; 
    $scope.cotizar.descr='';
    $scope.cotizar.standardPack='';
    UIkit.modal("#modal_Cotizacion").show();
    
               $scope.cotizar.producto = x.invtid;
               $scope.cotizar.descr = x.descr;
               $scope.cotizar.cantidad = x.standardPack;
               $scope.cotizar.standardPack = x.standardPack;


               var invtid = x.invtid;
               var cantidad = $scope.cotizar.cantidad;
               var precio = x.stkBasePrc * $rootScope.FactorCambio;
               var disponible = x.disponible;
               
        
        $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio, standardPack:$scope.cotizar.standardPack})
                            .then(function (data){
                        $scope.res = data.data;
                        if($scope.res.precios.respuesta === '1'){
                            $scope.precio = $scope.res.precios;
                            $scope.ExistSurtir = $scope.res.existencias;
                            $scope.precio.siteId=$rootScope.SiteId;
                            console.log($scope.precio.siteId);
                                

                            $scope.cotizar.precio = $scope.precio.precioCliente;
                            var myEl = document.getElementById('cotizarCantidad');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus(); 
                                   angularEl.select();  
                           // $scope.session();
                        }
                        
                });
        
             $scope.multiple =  function(valor, multiple)
        {   var resto = valor % multiple;
            if(resto===0){ $scope.cotizar.cantidad = multiple; }
            else { $scope.cotizar.cantidad=valor; }
        }
        $scope.multiple ($scope.cotizar.standardPack,$scope.cotizar.standardPack);
        
        $scope.nno=345;
               
        }
}
          //  data/ecommerce_products.json
                 //       $http.post('data/ecommerce_products.json')
             var page = 1;
             $http.post(baseUrl,{page:page,string:'catalogo', familia:'catalogo',marca:'catalogo' , idLinea:'catalogo'})
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var productos = data.data;
                       $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
                        
                });
                $scope.zoomIn=[];
            $scope.zoom=function(x){
               
                var data = x;
                $scope.zoomIn.codigo = x.invtid;
                $scope.zoomIn.image = x.imagen;
                $scope.zoomIn.descripcion = x.descr;
                
            }
             
            $rootScope.BusquedaProductos = function(q, x, y){
                $rootScope.products_data=[];
                $rootScope.items = 0;
                $rootScope.paginas = 1;
                
                $rootScope.sBusqueda="";
                    $http.post(baseUrl,{string:q, page:x, filas:y})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                        $scope.products_data = data.data.productos;
                        $scope.items = data.data.encontrados;
                       console.log($scope.paginas);
                
                });
            }
            $rootScope.BuscarProducto=function($event, x, y, z){
        var q = x;
        var p = y;
        var f = z;
    var keyCode = $event.which || $event.keyCode;
    if (keyCode === 13) {
        
   $rootScope.BusquedaProductos(q, p, f);
        }
};

$rootScope.cotizar=[];
$rootScope.cotizar.cantidad = 1;
$rootScope.cotizar.precio=0;
$rootScope.precio=[];
$rootScope.Disponibilidad= [];
$rootScope.CotizarMax=function(x){
    console.log(x);
   if($rootScope.CustId ==='NCLIENTE' || $rootScope.CustId ===''){
     UIkit.modal.alert("Elija un cliente para cotizar...");  
   }else{
    $rootScope.cotizar.producto=''; 
    $rootScope.cotizar.descr='';
    $rootScope.cotizar.standardPack='';
    UIkit.modal("#modal_Cotizacion").show();
    
               $rootScope.cotizar.producto = x.invtid;
               $rootScope.cotizar.descr = x.descr;
               $rootScope.cotizar.cantidad = x.standardPack;
               $rootScope.cotizar.standardPack = x.standardPack;


               var invtid = x.invtid;
               var cantidad = $scope.cotizar.cantidad;
               var precio = x.stkBasePrc * $rootScope.FactorCambio;
               var disponible = x.disponible;
               
        
        $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio, standardPack:$scope.cotizar.standardPack})
                            .then(function (data){
                        $rootScope.res = data.data;
                        if($rootScope.res.precios.respuesta === '1'){
                            $rootScope.precio = $rootScope.res.precios;
                            $rootScope.ExistSurtir = $rootScope.res.existencias;
                            $rootScope.precio.siteId=$rootScope.SiteId;
                            console.log($rootScope.precio.siteId);
                                

                            $scope.cotizar.precio = $scope.precio.precioCliente;
                            var myEl = document.getElementById('cotizarCantidad');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus(); 
                                   angularEl.select();  
                           // $scope.session();
                        }
                        
                });
        
             $rootScope.multiple =  function(valor, multiple)
        {   var resto = valor % multiple;
            if(resto===0){ $rootScope.cotizar.cantidad = multiple; }
            else { $rootScope.cotizar.cantidad=valor; }
        }
        $rootScope.multiple ($rootScope.cotizar.standardPack,$rootScope.cotizar.standardPack);
        
        $scope.nno=345;
               
        }
}


        }]).controller('consultaProductos', [   // invoicesController
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$location',
        function ($scope,$http, $rootScope,utils, $stateParams, $location) {
            $rootScope.checkSession();
          $rootScope.imagenPrincipal='';    
          $rootScope.FichaTecnica=function(x){
              
              var producto = x;
              console.log(producto);
                  $rootScope.imagenPrincipal = producto;
          }  
            $scope.checkPrecio=function(x,y){
                console.log(x);
                console.log(y);
            }
            
             $scope.orderByField = 'invtid';
             $scope.reverseSort = false;
            
            
             $('.preloader_example').click(function() {
                $timeout(function() {
                    $rootScope.content_preloader_hide();
                },3000)
            });
             $scope.changeView = function($event,view) {
                $event.preventDefault();
                if(view == 'grid') {
                    $scope.list_view = false;
                    $scope.grid_view = true;
                } else {
                    $scope.list_view = true;
                    $scope.grid_view = false;
                }
            }
          //  data/ecommerce_products.json
                 //       $http.post('data/ecommerce_products.json')

            
                $scope.zoomIn=[];
            $scope.zoom=function(x){
                var data = x;
                $scope.zoomIn.codigo = x.invtid;
                $scope.zoomIn.image = x.imagen;
                $scope.zoomIn.descripcion = x.descr;
                
            }
            $scope.dg=[];
            $scope.getImages=function(number){
                    return new Array(number);   
            }
            $scope.relacionComponentes = [];
            $scope.relacionSustitutos = [];
            $scope.relacionRelacionados = [];
            $scope.cGenerales=[];
            $scope.crefProveedor=[];
             $scope.urlvoa="";
             $scope.cInformacion=[];
             $scope.cAplicaciones=[];
             $scope.cArmadoras=[];
            $scope.getDetalleProducto = function(x){
                console.log(x);
                var invtid = x.invtid;
                var articleNumber = x.articleNumber;
                var articleNumber2 = x.articleNumber2;
                var tecDoc = x.tecDoc;
                 $scope.urlvoa="";
                 $scope.dg=[];
             console.log($rootScope.imagenPrincipal);
             $http.post(baseUrl,{invtid:invtid, articleNumber:articleNumber, articleNumber2:articleNumber2, tecDoc: tecDoc})
                            .then(function (data ){
                        var datos = data.data;
                var data = data.data;
                 $scope.cArmadoras=data['cArmadoras'];
                $scope.cAplicaciones=data['cAplicaciones'];
         $scope.relacionComponentes = data['pcomponentes'];
        $scope.relacionSustitutos = data['psustitutos'];
        $scope.relacionRelacionados = data['prelacionados'];               
        $scope.imagenes=data.imagenes;
        $scope.colspan=data.cols;
        $scope.cInformacion=data['cInformacion'];
        $scope.generales = datos['cGenerales'];
        $rootScope.imagenPrincipal =$scope.generales.imagen; 
        console.log($rootScope.imagenPrincipal);
        $scope.dg.MarcaProducto=$scope.cGenerales.marca;  
        $scope.productosRelacionados = data['productosRelacionados'];
        $scope.cTecnicas = data['cTecnicas'];
  //  console.log($scope.productosRelacionados);
    $scope.productosSustitutos = data['productosSustitutos'];
    $scope.productosComponentes = data['productosComponentes'];
    $scope.dg.Familia = $scope.dg['familia'];
    $scope.dg.Linea = $scope.dg['linea'];
    $scope.dg.ABC = $scope.dg['abc'];
    $scope.dg.CLASS=$scope.dg['clase'];
    $scope.dg.porigen=$scope.dg['porigen'];
    $scope.dg.Categoria = $scope.dg['categoria'];
    $scope.imagen = $scope.dg.imagen;
    $scope.refComercial ="";
    $scope.refOem ="";
    $scope.refCompetencia ="";
    $scope.refProveedor ="";


    $scope.crefComercial = data['rComercial'];
    $scope.crefCompetencia = data['rCompetencia'];
    $scope.crefOEM = data['rOEM'];
    console.log($scope.crefOEM);
    $scope.ncrefComercial = $scope.crefComercial.length;    
    $scope.ncrefOEM = $scope.crefOEM.length;
    $scope.ncrefCompetencia = $scope.crefCompetencia.length; 

    $scope.dg.videomanual=$scope.generales.videomanual;
    $scope.dg.urlvoa = 'https://www.youtube.com/embed/'+$scope.generales.voa+'?rel=0'; 
    $scope.dg.voa = $scope.generales.voa;

    
   
   

                        
                });                
                
            } 
            $scope.getExistencias = function(x){
                 $scope.zoomIn.codigo = x.invtid;
                $scope.zoomIn.image = x.imagen;
                $scope.zoomIn.descripcion = x.descr;
                var invtid = x.invtid;
                  $http.post(baseUrl,{invtid:invtid})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                        $scope.exitencias = data.data;
                        $scope.items = $scope.exitencias.length;
                
                });
            }
             $scope.getComponentes=function(x){
        $scope.componentes=[];
     var codigo = x; 
     var gate = 3;
     $http.post(baseUrl,{codigo:codigo, gate:gate})
                  //  $http.post(baseUrl,{custId:$scope.custid })
                            .then(function (data ){
                        var datos = data.data;
                $scope.componentes = datos;
            });
    };
    
    
    
    
    
            $scope.orderByField = 'invtid';
                 $scope.reverseSort = false;
                 angular.forEach($rootScope.listaProductos, function (ca) {
    ca.stkBasePrc = parseFloat(ca.stkBasePrc);
   });
            // busqueda lateral de productos... 

            $scope.BusquedaProductos = function(q, x, y){
                $scope.products_data=[];
                $scope.items = 0;
                $scope.paginas = 1;

                $scope.sBusqueda="";
                    $http.post(baseUrl,{string:q, page:x, filas:y})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                        $scope.products_data = data.data.productos;
                        $scope.items = data.data.encontrados;
                
                });
            }
            $scope.listaProductoss=[];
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
               
           
               
$scope.currentPage=1;
    var page=$scope.currentPage; 
    
     $rootScope.MuestraPages =0;
                 $http.post(baseUrl,{page:x,string:'Ofertas', items:12})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var promociones   =  data.data;         
            $scope.listaPromociones = promociones;
            $scope.nlistaPromociones = $scope.listaPromociones.length ;
            })
        }
            
            
        $scope.BuscarProducto=function($event, x, y, z){
            var q = x;
            var p = y;
            var f = z;
            var keyCode = $event.which || $event.keyCode;
                if (keyCode === 13) {
                        $scope.BusquedaProductos(q, p, f);
                }
        }
        
//PAGINACION
    $scope.pageSize = 10;
    $scope.data = [];
    $scope.q = '';
  
    
   
    
/*
// Cotizacion 
*/

$scope.cotizar=[];
$scope.cotizar.cantidad = 1;
$scope.cotizar.precio=0;
$scope.precio=[];
$scope.Disponibilidad= [];
$scope.cotizarRel=function(x){
     UIkit.modal("#componentes").hide();
     $scope.ProCotizar(x);
}
$scope.ProCotizar=function(x){
   if($rootScope.CustId ==='NCLIENTE' || $rootScope.CustId ===''){
     UIkit.modal.alert("Elija un cliente para cotizar...");  
   }else{
    $scope.cotizar.producto=''; 
    $scope.cotizar.descr='';
    $scope.cotizar.standardPack='';
    $scope.precio=[];
     $scope.ExistSurtir=[];
     $scope.cotizar=[];
    UIkit.modal("#modal_Cotizacion").show();
    
               $scope.cotizar.producto = x.invtid;
               $scope.cotizar.descr = x.descr;
               $scope.cotizar.cantidad = x.standardPack;
               $scope.cotizar.standardPack = x.standardPack;


               var invtid = x.invtid;
               var cantidad = $scope.cotizar.cantidad;
               var precio = x.stkBasePrc * $rootScope.FactorCambio;
               var disponible = x.disponible;
               
        
        $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio, standardPack:$scope.cotizar.standardPack})
                            .then(function (data){
                        $scope.res = data.data;
                        if($scope.res.precios.respuesta === '1'){
                            $scope.precio = $scope.res.precios;
                            $scope.ExistSurtir = $scope.res.existencias;
                            $scope.precio.siteId=$rootScope.SiteId;
                                

                            $scope.cotizar.precio = $scope.precio.precioCliente;
                            var myEl = document.getElementById('cotizarCantidad');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus(); 
                                   angularEl.select();  
                           // $scope.session();
                        }
                        
                });
        
             $scope.multiple =  function(valor, multiple)
        {   var resto = valor % multiple;
            if(resto===0){ $scope.cotizar.cantidad = multiple; }
            else { $scope.cotizar.cantidad=valor; }
        }
        $scope.multiple ($scope.cotizar.standardPack,$scope.cotizar.standardPack);
        
        $scope.nno=345;
               
        }
}


$scope.getTotal=function(x){
    $scope.cotizar.precio = x;
}
//guardamos en cotizacionç
$scope.gc=[];


$rootScope.enviarCotizar=function(x, y){
    console.log($scope.cotizar.standardPack);
    var precio = x.precio;
    if((precio * 1 ) < (y.Minimo * 1)){
        precio = y.Minimo;
    }
    
    var precioCliente = y.precioCliente;
    var invtid = x.producto;
    var cantidad = x.cantidad;
    
    
    
    
    var descripcion = x.descr;
    var CotizacionId = $rootScope.CotizacionId;
    var DetalleId = $rootScope.cotDetalleId;
    var siteId = y.siteId;
    var standardPack = x.standardPack;
    var precioCliente = y.precioCliente;
    
    var CantPedida = (Math.ceil(cantidad / $scope.cotizar.standardPack) * $scope.cotizar.standardPack);    
    if((precio * 1) > 0 ){
  $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:CantPedida, precio : precio, CotizacionId:CotizacionId, Descripcion:descripcion, DetalleId:DetalleId, precioCliente:precioCliente, siteId:siteId, standardPack:standardPack})
                            .then(function (data){
                        $scope.res.respuesta = data.data.items.respuesta;
                        $scope.dCotizacion = data.data.headers;
                        $rootScope.CotizacionId = $scope.dCotizacion.CotizacionId;
                        console.log($rootScope.CotizacionId);
                        if($scope.res.respuesta === 3){
                             UIkit.modal("#modal_Cotizacion").hide();
                               UIkit.modal("#modal_Error").show();
                            
                        }else{
                            $rootScope.cotizacion.Items = data.data.headers.Items;
                            $rootScope.cotizacion.Total = data.data.headers.Total;
                            UIkit.modal("#modal_Cotizacion").hide();
                            UIkit.notify({
                                message: 'Su Producto se Agrego a la Cotización: '+$rootScope.CotizacionId,
                                status: 'success',
                                timeout: 1000,
                                pos: 'top-right'
                                });
                                var myEl = document.getElementById('busquedaAbierta');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus(); 
                                   angularEl.select();  
                                var myEl = document.getElementById('busquedaAbierta');
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();  
                              }
                        
                });  
           // }
            }
}
$scope.enviarCotizarEnter=function($event, x, y){
      var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                $rootScope.enviarCotizar(x, y);
                              }
}
/*
 $http.post(baseUrl,
              //  $http.post(baseUrl,
                    { invtid:invtid, cantidad:cantidad, precio : precio})
                            .then(function (data){
                        $scope.res = data.data;
                        
                        if($scope.res.respuesta === 1){
                            
                            $scope.nproducto.descripcion = $scope.res.descripcion;
                            $scope.nproducto.precioUnitario = $scope.res.precio;
                            $scope.nproducto.cantidad = 1;
                           // $scope.session();
                        }
                        
                });
 */

            




            $scope.filter_pageSize = ['5', '10', '15'];
            
            
            
            $scope.video_data = [
                {
                    id: 'C3LFwvBr9cI',
                    name: 'VDO SingleVIu',
                    source: 'Mashable'
                }
            ];

            var $video_player = $('#video_player'),
                $video_playlist = $('#video_player_playlist'),
                active_class = 'md-list-item-active';

            $scope.videoChange = function($event,videoID) {

                var $this = $($event.currentTarget);
                if(!$this.hasClass(active_class)) {
                    var iframe_embed = '<iframe height="150" width="300" data-uk-cover src="https://www.youtube.com/embed/' + videoID + '?rel=0" frameborder="0" allowfullscreen style="max-height:100%"></iframe>';

                    $video_playlist.children('li').removeClass(active_class);
                    $this.addClass(active_class);

                    $video_player.velocity({
                            translateZ: 0,
                            scale: 0,
                            opacity: 0
                        },
                        {
                            duration: 280,
                            easing: variables.easing_swiftOut,
                            complete: function() {
                                $video_player.html(iframe_embed);
                                setTimeout(function() {
                                    $video_player.velocity('reverse');
                                },280)
                            }
                        }
                    );

                }

            };
            

        }]).filter('startFrom', function() {
    return function(input, start) {
        start = +start; //parse to int
        return input.slice(start);
    }
});
      