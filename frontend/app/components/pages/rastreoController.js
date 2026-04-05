angular
    .module('calderonApp').factory('myService', function ($http) {
        return {
            // 1st function
            serverCall: function () {
                return $http.get(baseUrl).then(function (response) {
                    return response.data;
                });
            },
            // 2nd function
         //   anotherFunctionCall: function () {
         //       alert("Hi");
         //   }
        };
    }).controller('rastreoCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
                       $rootScope.checkSession();
            $scope.OrdNbr = $stateParams.invoiceId;
            $scope.ShipperId = $stateParams.shipperid;
            console.log($scope.OrdNbr);
            $scope.nproducto=[];
            $scope.dTotal=[];
            $scope.dDetalle=[];
            
            if($scope.OrdNbr === 0){
            $http.post(baseUrl).then(function (data){
                       $rootScope.listaOrdenes = data.data.detalle;
                });
            }
            else{
             $http.post(baseUrl,{ordNbr:$scope.OrdNbr, Shipperid:$scope.ShipperId}).then(function (data){
                       $rootScope.listaOrdenes = data.data.detalle;  
                       $rootScope.TotalOrden = data.data.Totales; 
                       $rootScope.Header = data.data.header;
                       
                       $scope.getTotal = function(){
                            var total = 0;
                            for(var i = 0; i < $rootScope.listaOrdenes.length; i++){
                                var product = $rootScope.listaOrdenes[i];
                                total += (product.subtotal * 1);
                            }
                            return total;
                        }
            });
        }
          $scope.setFocus=function($event, x){
                 var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                var myEl = document.getElementById(x);
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();
                              }
            }
  

$scope.ap=[];
$scope.ap.ShipToId="";

$scope.dire=[];


      
            $scope.clearForm=function(){
                        $scope.nproducto=[];
                        $scope.nproducto.cantidad = 1;
                        $scope.nproducto.precioUnitario = 0;
            }
 
            
       
           $scope.vistaInvoice="";
   
            $('#invoice_submit').on('click',function(e) {
                e.preventDefault();
                var data = JSON.stringify($scope.invoiceData, null, 2);
                UIkit.modal.alert('<p>Invoice data:</p><pre>' + data + '</pre>');
            });
            
            $scope.rCotOrd=[]
               $scope.dOrden=[];
          $scope.DetalleordNbr=0;
          $scope.resExpress=[];
          $scope.verOrdStatus=function(x){
             
              
           
            
              $scope.DetalleordNbr = x;
              
              
              $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { ordNbr:$scope.DetalleordNbr})
                                    .then(function (data){
                                   $scope.dOrden = data.data;
                                   UIkit.modal("#modal_detalle").show();                          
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
                     
                            UIkit.modal("#modal_itemsOta").show();
                        }); 
            }
          
       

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
    ]).controller('backOrdersCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
                       $rootScope.checkSession();
            $scope.OrdNbr = $stateParams.invoiceId;
            $scope.nproducto=[];
            $scope.dTotal=[];
            $scope.dDetalle=[];
            function formatDate() {
                var date = new Date();
var d = new Date(date.getTime() - (15 * 24 * 60 * 60 * 1000));        
      var  month = '' + (d.getMonth() + 1);
      var  day = '' + (d.getDate() );
   var     year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}
function formatDateFin() {
    var d = new Date(),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}
$scope.d=[];
$scope.d.fechaini  =  formatDate() ;
$scope.d.fechafin = formatDateFin();
$scope.fechasInicials = function () {
  document.getElementById("fechaini").value =$scope.d.fechaini;
  document.getElementById("fechafin").value = $scope.d.fechafin;
}
$scope.fechasInicials();
$scope.getBackOrders=function(x, y){
    var fechaini = x.fechaini;
    var fechafin = x.fechafin;
    
                $http.post(baseUrl,{fechaini:fechaini, fechafin:fechafin, 'gate' :1}).then(function (data){
                       $rootScope.Headers = data.data['Header'];
                       $rootScope.Detalle = data.data['Detalle'];
                       //console.log($rootScope.listaBackOrders);
                });
            }
$scope.getBackOrders($scope.d, 1);

          $scope.setFocus=function($event, x){
                 var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
                var myEl = document.getElementById(x);
                                  var angularEl = angular.element(myEl);
                                  angularEl.focus();
                              }
            }
  

$scope.ap=[];
$scope.ap.ShipToId="";

$scope.dire=[];


      
            $scope.clearForm=function(){
                        $scope.nproducto=[];
                        $scope.nproducto.cantidad = 1;
                        $scope.nproducto.precioUnitario = 0;
            }
 
            
       
           $scope.vistaInvoice="";
   
            $('#invoice_submit').on('click',function(e) {
                e.preventDefault();
                var data = JSON.stringify($scope.invoiceData, null, 2);
                UIkit.modal.alert('<p>Invoice data:</p><pre>' + data + '</pre>');
            });
            
            $scope.rCotOrd=[]
               $scope.dOrden=[];
          $scope.DetalleordNbr=0;
          $scope.resExpress=[];
          $scope.verOrdStatus=function(x){
             
              
           
            
              $scope.DetalleordNbr = x;
              
              
              $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { ordNbr:$scope.DetalleordNbr})
                                    .then(function (data){
                                   $scope.dOrden = data.data;
                                   UIkit.modal("#modal_detalle").show();                          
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
                     
                            UIkit.modal("#modal_itemsOta").show();
                        }); 
            }
          
       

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
    ]).controller('monitorPedidosCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
                       $rootScope.checkSession();
            $scope.listOrders=[];
            $http.post(baseUrl).then(function (data){
                $scope.listOrders=[];
                        $scope.listOrders= data.data;
                });

         
}
    ]).controller('monitorFacturasCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window) {
                       $rootScope.checkSession();
                       var date = new Date();
$scope.FromDate = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2);
                       
            $scope.listFacturas=[];
            $scope.x=[];
            $scope.x.factura='';
            $scope.x.custid='';
            $scope.x.fini=$scope.FromDate;
            var $dp_start = $('#uk_dp_start'),
                $dp_end = $('#uk_dp_end');

            var start_date = UIkit.datepicker($dp_start, {
                format:'DD.MM.YYYY'
            });

            var end_date = UIkit.datepicker($dp_end, {
                format:'DD.MM.YYYY'
            });

            $dp_start.on('change',function() {
                end_date.options.minDate = $dp_start.val();
            });

            $dp_end.on('change',function() {
                start_date.options.maxDate = $dp_end.val();
            });
            $rootScope.selectize_single_options=[];
            $http.post(baseUrl,{gate:1})
                                .then(function (data) {
                              var listaClientes   =  data.data;
           $rootScope.selectize_single_options = listaClientes;

                                });
                                
            $scope.selectize_single_config = {
                plugins: {
                    'remove_button': {
                        label     : ''
                    }
                },
                maxItems: 1,
                valueField: 'value',
                labelField: 'name',
                searchField: 'name',
                create: false,
                placeholder: "Seleccion un Cliente...",
                optgroups: [
                    {value: 'A', label: 'Activos Corriente'},
                    {value: 'H', label: 'Retencion Administrativa'}
                ],
                render: {
                    optgroup_header: function(data, escape) {
                        return '<div class="optgroup-header">' + escape(data.label) + '</div>';
                    }
                }
            };
            
                                
            
           
            $scope.x.ffin=$scope.FromDate;
            $scope.getFacturas=function(x){
                if(x.factura !== ''){
            var factura = x.factura;
        }else { var factura  = 'XXX';}
                if(x.custid){
                var custid = x.custid;
            }else {
                var custid='XXX';
            }
            if(x.fini !== ''){
            var fini = x.fini;
        }else{
            var fini=$scope.FromDate;
        }
            if(x.ffin !==''){
                var ffin = x.ffin;
            }else{
                var ffin = $scope.FromDate;
            }
            $http.post(baseUrl,{factura:factura, custid:custid, fini:fini, ffin:ffin}).then(function (data){
                $scope.listFacturas=[];
                        $scope.listFacturas= data.data;
                });
            }
            $scope.getFacturas($scope.x);
            
            $scope.dFactura=[];
            $scope.showPreloader=0;
            $scope.sendFactura=function(x){
                $rootScope.dFactura = x;
     $scope.dFactura.mensaje = "Estimado: Socio Comercial le envío la factura: "+x.Factura;
     $scope.dFactura.asunto="Envio Factura (PDF y XML) ";
    

 }
 $scope.confirmacion=[];         
$scope.enviarFactura=function(x){
    var factura = $rootScope.dFactura.Factura;
    var rfc = $rootScope.dFactura.User1;
    var folder = $rootScope.dFactura.folder;
    var fechaFactura = $rootScope.dFactura.FechaFactura;
    var correo = x.email;
    var asunto = x.asunto;
    var mensaje = x.mensaje;
   var ncliente = $rootScope.dFactura.CustID;
  $http.post(baseUrl,{folder:folder,rfc:rfc,fechaFactura:fechaFactura,factura:factura, gate : 1,correo:correo,asunto:asunto,  mensaje:mensaje , ncliente:ncliente })
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 console.log(respuesta);
                 if(respuesta === 1){
                     $scope.confirmacion.cliente=ncliente;
                     $scope.confirmacion.factura = factura;
                  UIkit.modal("#confirmacion_correoFactura").show();

                     }
                });  
}
         
}
    ]).controller('rallyFacturasCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        'myService',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window, myService) {
                       
                                       $scope.listaHeader=[];
                                       $scope.listaDetalle=[];

            $scope.getRallyFacturas=function(x){
                var periodo=x;
                $rootScope.checkSession();
              $scope.ListaFacturasRally=[];//034412H9
            $http.post(baseUrl,{periodo:periodo}).then(function (data){
                
                        $scope.listaHeader= data.data['Header'];
                        $scope.listaDetalle= data.data['Detalle'];
                        $scope.listaBoletos= data.data['Boletos'];

                });
            }
            $scope.code="";
           
            
            
            $scope.Export = function (x) {
                console.log(x);
                $("#tablaGerente").table2excel({
                    filename: x+".xls"
                });
            }
            

            $scope.form = {
                input_d: "Lorem ipsum dolor sit...",
                input_k: "Iste voluptatibus doloribus et ut quibusdam unde asperiores minus aut pariatur deserunt et dolores voluptatum tempore voluptates nesciunt eum deleniti ea voluptas ad possimus amet cupiditate modi eum ullam magnam dolorum facere asperiores quis fuga sint asperiores dolorum rerum adipisci est reprehenderit in magnam."
            };

            $scope.selectize_a_data = {
                options: [
                    {
                        id: 1,
                        title: "Septiembre 2019",
                        value: "201909",
                        parent_id: 1
                    },
                    {
                        id: 2,
                        title: "Octubre 2019",
                        value: "201910",
                        parent_id: 1
                    },
                    {
                        id: 2,
                        title: "Noviembre 2019",
                        value: "201911",
                        parent_id: 1
                    },
                    {
                        id: 2,
                        title: "Diciembre 2019",
                        value: "201912",
                        parent_id: 1
                    },
                    {
                        id: 5,
                        title: "Enero 2020",
                        value: "202001",
                        parent_id: 2
                    },
                    {
                        id: 5,
                        title: "Febrero 2020",
                        value: "202002",
                        parent_id: 2
                    }
                ]
            };
            $scope.selectize_a='';
            $scope.selectize_a_config = {
                plugins: {
                    'disable_options': {
                        disableOptions: ["c1","c2"]
                    }
                },
                create: false,
                maxItems: 1,
                placeholder: 'Select...',
                optgroups: [
                    {value: 1, label: '2019'},
                    {value: 2, label: '2020'}
                ],
                optgroupField: 'parent_id',
                valueField: 'value',
                labelField: 'title',
                searchField: 'title',
                onInitialize: function(selectize){
                    selectize.on('change', function() {
                        console.log($scope.selectize_a);
                    });
                    selectize.on('focus', function() {
                        console.log('on "focus" event fired');
                    });
                    selectize.on('dropdown_open', function() {
                        console.log('on "dropdown_open" event fired');
                    });
                }
            };

           

            $scope.selectize_c_options = ["Item A", "Item B", "Item C"];

            $scope.selectize_c_config = {
                plugins: {
                    'tooltip': ''
                },
                create: false,
                maxItems: 1,
                placeholder: 'Select...'
            };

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
    ]).controller('monitorFacturasVencidasCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        'myService',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window, myService) {
                       $rootScope.checkSession();
                       var date = new Date();
$scope.FromDate = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2);
                       
            $scope.listFacturasVencidas=[];
            $scope.x=[];
            $scope.x.factura='';
            $scope.x.custid='';
            $scope.x.fini=$scope.FromDate;
            var $dp_start = $('#uk_dp_start'),
                $dp_end = $('#uk_dp_end');

            var start_date = UIkit.datepicker($dp_start, {
                format:'DD.MM.YYYY'
            });

            var end_date = UIkit.datepicker($dp_end, {
                format:'DD.MM.YYYY'
            });

            $dp_start.on('change',function() {
                end_date.options.minDate = $dp_start.val();
            });

            $dp_end.on('change',function() {
                start_date.options.maxDate = $dp_end.val();
            });
     
                                
            $scope.selectize_single_config = {
                plugins: {
                    'remove_button': {
                        label     : ''
                    }
                },
                maxItems: 1,
                valueField: 'value',
                labelField: 'name',
                searchField: 'name',
                create: false,
                placeholder: "Seleccion un Cliente...",
                optgroups: [
                    {value: 'A', label: 'Activos Corriente'},
                    {value: 'H', label: 'Retencion Administrativa'}
                ],
                render: {
                    optgroup_header: function(data, escape) {
                        return '<div class="optgroup-header">' + escape(data.label) + '</div>';
                    }
                }
            };
            
                                
            
           
            $scope.x.ffin=$scope.FromDate;
           $rootScope.selectize_single_options=[];
            $scope.Headers= [];
            $scope.Detalle=[];            
                         $scope.Lvencidas=[];
            $scope.getFacturasVencidas2=function(x){
                if(x.factura !== ''){
            var factura = x.factura;
        }else { var factura  = 'XXX';}
                if(x.custid){
                var custid = x.custid;
            }else {
                var custid='XXX';
            }
            if(x.fini !== ''){
            var fini = x.fini;
        }else{
            var fini=$scope.FromDate;
        }
            if(x.ffin !==''){
                var ffin = x.ffin;
            }else{
                var ffin = $scope.FromDate;
            }
            $http.post(baseUrl,{factura:factura, custid:custid, fini:fini, ffin:ffin}).then(function (data){
                $scope.Lvencidas=[];
                        $scope.Lvencidas= data.data;
                         $scope.Headers= $scope.Lvencidas['Headers'];
                         $scope.Detalle= $scope.Lvencidas['Detalle'];
                });
            }
            
 $scope.getFacturasVencidas=function () {
    var myData = myService.serverCall();
            myData.then(function (result) {
              $scope.Lvencidas=[];
                        $scope.Lvencidas= result;
                         $scope.Headers= $scope.Lvencidas['Headers'];
                         $scope.Detalle= $scope.Lvencidas['Detalle'];
              //  myService.anotherFunctionCall();
            });

}
            
            
            
            
            
            
            $scope.dFactura=[];
            $scope.showPreloader=0;
            $scope.sendFactura=function(x){
                $rootScope.dFactura = x;
     $scope.dFactura.mensaje = "Estimado: Socio Comercial le envío la factura: "+x.Factura;
     $scope.dFactura.asunto="Envio Factura (PDF y XML) ";
    

 }
 $scope.confirmacion=[];         
$scope.enviarFactura=function(x){
    var factura = $rootScope.dFactura.Factura;
    var rfc = $rootScope.dFactura.User1;
    var folder = $rootScope.dFactura.folder;
    var fechaFactura = $rootScope.dFactura.FechaFactura;
    var correo = x.email;
    var asunto = x.asunto;
    var mensaje = x.mensaje;
   var ncliente = $rootScope.dFactura.CustID;
  $http.post(baseUrl,{folder:folder,rfc:rfc,fechaFactura:fechaFactura,factura:factura, gate : 1,correo:correo,asunto:asunto,  mensaje:mensaje , ncliente:ncliente })
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 console.log(respuesta);
                 if(respuesta === 1){
                     $scope.confirmacion.cliente=ncliente;
                     $scope.confirmacion.factura = factura;
                  UIkit.modal("#confirmacion_correoFactura").show();

                     }
                });  
}
         
}
    ]).controller("ticketsAclaracionessCtrl", [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        'myService',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window, myService) {
                       $rootScope.checkSession();
                       var date = new Date();
$scope.FromDate = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2);
                       
            $scope.listFacturasVencidas=[];
            $scope.x=[];
            $scope.x.factura='';
            $scope.x.custid='';
            $scope.x.fini=$scope.FromDate;
            var $dp_start = $('#uk_dp_start'),
                $dp_end = $('#uk_dp_end');

            var start_date = UIkit.datepicker($dp_start, {
                format:'DD.MM.YYYY'
            });

            var end_date = UIkit.datepicker($dp_end, {
                format:'DD.MM.YYYY'
            });

            $dp_start.on('change',function() {
                end_date.options.minDate = $dp_start.val();
            });

            $dp_end.on('change',function() {
                start_date.options.maxDate = $dp_end.val();
            });
     
                                
            $scope.selectize_single_config = {
                plugins: {
                    'remove_button': {
                        label     : ''
                    }
                },
                maxItems: 1,
                valueField: 'value',
                labelField: 'name',
                searchField: 'name',
                create: false,
                placeholder: "Seleccion un Cliente...",
                optgroups: [
                    {value: 'A', label: 'Activos Corriente'},
                    {value: 'H', label: 'Retencion Administrativa'}
                ],
                render: {
                    optgroup_header: function(data, escape) {
                        return '<div class="optgroup-header">' + escape(data.label) + '</div>';
                    }
                }
            };
            
                                
            
           
            $scope.x.ffin=$scope.FromDate;
           $rootScope.selectize_single_options=[];
            $scope.Headers= [];
            $scope.Detalle=[];            
                         $scope.listaTickets=[];
            $scope.viewSeguimientoTickets=function(){
              
            $http.post(baseUrl).then(function (data){
                $scope.listaTickets=[];
                        $scope.listaTickets= data.data;
                         
                });
            }
             $scope.dT=[];
             $scope.deTail=[];
            $scope.mostrarDetalleTicket=function(x){
                console.log(x);
               var idHeader = x.idHeader;
                 $http.post(baseUrl,{idHeader:idHeader}).then(function (data){
                  $scope.dT.idHeader=x.idHeader;
                  $scope.dT.Factura=x.factura;
                  $scope.dT.cliente=x.cliente;
                  $scope.dT.capturo=x.capturo;
                  $scope.dT.vendedor=x.vendedor;
                  $scope.deTail= data.data;
                  console.log($scope.deTail);

                         
                });
            }
            
            
            
 $scope.getFacturasVencidas=function () {
    var myData = myService.serverCall();
            myData.then(function (result) {
              $scope.Lvencidas=[];
                        $scope.Lvencidas= result;
                         $scope.Headers= $scope.Lvencidas['Headers'];
                         $scope.Detalle= $scope.Lvencidas['Detalle'];
              //  myService.anotherFunctionCall();
            });

}
            
            
            
            
            
            
            $scope.dFactura=[];
            $scope.showPreloader=0;
            $scope.sendFactura=function(x){
                $rootScope.dFactura = x;
     $scope.dFactura.mensaje = "Estimado: Socio Comercial le envío la factura: "+x.Factura;
     $scope.dFactura.asunto="Envio Factura (PDF y XML) ";
    

 }
 $scope.confirmacion=[];         
$scope.enviarFactura=function(x){
    var factura = $rootScope.dFactura.Factura;
    var rfc = $rootScope.dFactura.User1;
    var folder = $rootScope.dFactura.folder;
    var fechaFactura = $rootScope.dFactura.FechaFactura;
    var correo = x.email;
    var asunto = x.asunto;
    var mensaje = x.mensaje;
   var ncliente = $rootScope.dFactura.CustID;
  $http.post(baseUrl,{folder:folder,rfc:rfc,fechaFactura:fechaFactura,factura:factura, gate : 1,correo:correo,asunto:asunto,  mensaje:mensaje , ncliente:ncliente })
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                         var respuesta = data.data.respuesta;
                 console.log(respuesta);
                 if(respuesta === 1){
                     $scope.confirmacion.cliente=ncliente;
                     $scope.confirmacion.factura = factura;
                  UIkit.modal("#confirmacion_correoFactura").show();

                     }
                });  
}
         
}
    ]).controller('acuerdosCtrl', [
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
            $scope.selectize_a_data = {
                options: [
                    {
                        id: 1,
                        title: "Ninguno",
                        value: "0",
                        parent_id: 1
                    },
                    {
                        id: 2,
                        title: "30 Dias",
                        value: "30",
                        parent_id: 1
                    },
                    {
                        id: 3,
                        title: "60 Dias",
                        value: "60",
                        parent_id: 1
                    },
                    {
                        id: 4,
                        title: "90 Dias",
                        value: "90",
                        parent_id: 1
                    },
                    {
                        id: 5,
                        title: "120 Dias",
                        value: "120",
                        parent_id: 1
                    }
                ]
            };
            $scope.selectize_a_config = {
                plugins: {
                    'disable_options': {
                        disableOptions: ["c1","c2"]
                    }
                },
                create: false,
                maxItems: 1,
                placeholder: 'Seleccionar...',
                optgroups: [
                    {value: 1, label: 'Dias de Crédito'},
                    {value: 2, label: 'Optgroup 2'}
                ],
                optgroupField: 'parent_id',
                valueField: 'value',
                labelField: 'title',
                searchField: 'title',
                onInitialize: function(selectize){
                    selectize.on('change', function() {
                        console.log('on "change" event fired');
                    });
                    selectize.on('focus', function() {
                        console.log('on "focus" event fired');
                    });
                    selectize.on('dropdown_open', function() {
                        console.log('on "dropdown_open" event fired');
                    });
                }
            };
            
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
    ]).controller('asignacionGuiasCtrl', [
        '$scope',
        '$http',
        '$rootScope',
        'utils',
        '$stateParams',
        '$timeout',
        '$location',
        '$window',
        function ($scope,$http, $rootScope,utils,$stateParams, $timeout, $location, $window, $state,utils) { 
            var $nestable = $('#nestable');
             $scope.nGuias =0;
              $scope.listaTicketsNg=[];
              $scope.listaTicketsWg=[];
              $scope.guiasEnviadas=[];
              $scope.guiaSeleccionada = '';
              $scope.gDatos=[];
              $scope.gDatos.guia="";
              $scope.gDatos.BillName="";
              $scope.gDatos.status='B';
              $scope.showMensaje='SI';
           $scope.getTicketsNoAsignados=function(){
              
            $http.post(baseUrl).then(function (data){
                $scope.listaTicketsNg=[];
                        $scope.listaTicketsNg= data.data.listaTickets;
                        $scope.listaGuias= data.data.listaGuias;
                        $scope.nGuias = data.data.Contadores.nGuias; 
                        $scope.guiasEnviadas=data.data.guiasEnviadas;
                        $scope.nEnviadas=data.data.Contadores.nEnviadas;
                });
            }
            $scope.getTicketsNoAsignados();
            
            $scope.crearSolicitud=function(){
                
                $http.post(baseUrl).then(function (data){
                
                        $scope.listaTicketsWg= data.data.listaTicketsGuias;
                }); 
            }
            
            $scope.setGuia=function(x){
                console.log(x);
                             $scope.showMensaje='NO';

                              $scope.gDatos = x;

               $scope.listaTicketsWg=[];
               var guia = x.guia;
               var idHeader = x.idHeaderGuia;
                $http.post(baseUrl,{guia:guia, idHeader:idHeader}).then(function (data){
                
                        $scope.listaTicketsWg= data.data.listaTicketsGuias;
                         $scope.gDatos.idHeaderGuia= $scope.listaTicketsWg[0].idHeaderGuia;
                         $scope.gDatos.status = $scope.listaTicketsWg[0].status;
                });   
            }
            $scope.putIdHeader=function(x, y){
                $scope.listaTicketsNg=[];
                 $scope.listaTicketsWg=[];
              var idHeader =  x;
              var guia = y;
              console.log(y);
            $http.post(baseUrl,{guia:guia, idHeader:idHeader}).then(function (data){
                $scope.listaTicketsNg=[];
                        $scope.listaTicketsNg= data.data.listaTickets;
                        $scope.listaTicketsWg= data.data.listaTicketsGuias;
                });   
            }
            $scope.cerrarCaja=function(x){
                var guia = x;

              UIkit.modal.confirm('Realmente desea Cerrar la Caja?', function(){ 
              
                  $http.post(baseUrl,{guia:guia}).then(function (data){
                       $scope.gDatos = [];
                $scope.gDatos.guia="";
                $scope.gDatos.BillName="";
                      $scope.listaTicketsWg= [];
                        $scope.guiasEnviadas=[];
                        $scope.listaGuias=[];
                         $scope.nGuias=0;
                        $scope.guiasEnviadas=data.data.guiasEnviadas;
                        $scope.nEnviadas=data.data.Contadores.nEnviadas;
                        $scope.listaGuias= data.data.listaGuias;
                        $scope.nGuias = data.data.Contadores.nGuias; 
                        
                });  
                UIkit.modal.alert('Lal guía se cerró con éxito...');
                
            });
        }
         
            $scope.enviarPaquete=function(x){
                console.log(x);
            }
            
            // termina el controller
        }]);
    
      