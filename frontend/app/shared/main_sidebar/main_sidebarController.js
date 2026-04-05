angular
    .module('calderonApp')
    .controller('main_sidebarCtrl', [
        '$timeout',
        '$scope',
        '$rootScope',
        '$http',
        '$location',
        function ($timeout,$scope,$rootScope, $http, $location) {
    
            $scope.$on('onLastRepeat', function (scope, element, attrs) {
                $timeout(function() {
                    if(!$rootScope.miniSidebarActive) {
                        // activate current section
                        $('#sidebar_main').find('.current_section > a').trigger('click');
                    } else {
                        // add tooltips to mini sidebar
                        var tooltip_elem = $('#sidebar_main').find('.menu_tooltip');
                        tooltip_elem.each(function() {
                            var $this = $(this);
    
                            $this.attr('title',$this.find('.menu_title').text());
                            UIkit.tooltip($this, {
                                pos: 'right'
                            });
                        });
                    }
                })
            });
            $rootScope.pagerFavorites =0;
            $rootScope.TC = 1;
            $rootScope.FactorCambio=1;
            $rootScope.getFavorites=function(x){
                  $rootScope.MuestraPages =0;
                  var page = x;
                  $rootScope.pagerFavorites = 1;
                  
             $http.post(baseUrl,{page:page,string:'favoritos', familia:'favoritos',marca:'favoritos' , idLinea:'favoritos'})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
            $rootScope.TC =  data.data.tipoCambio['tc']; //e;;Math.ceil($rootScope.nproductos/10);
            $rootScope.FactorCambio =  data.data.tipoCambio['factorCambio']; //e;;Math.ceil($rootScope.nproductos/10);
            $location.path( "/pages/consultaProductos" );
 
                });
            }
            $scope.limpiaBusqueda=function(){
                           $rootScope.filtro.string='';
            $rootScope.filtro.abierta="";
            $rootScope.filtro.familia="00";
            $rootScope.filtro.idLinea="00";
            $rootScope.filtro.marca='00';
            }
            $rootScope.showData =0;
            $rootScope.dataManufacturers=[];
            $rootScope.dataVehicleIds=[];
             $rootScope.dataYears =[];
             $rootScope.dataModelSeries=[];

            function normalizeArrayPayload(payload){
                return Array.isArray(payload) ? payload : [];
            }

            function normalizeOptionsPayload(payload){
                if(payload && typeof payload === 'object' && payload.options){
                    return payload.options;
                }

                return {};
            }

            $http.post(baseUrl)
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var payload = data.data;
            $rootScope.dataManufacturers = normalizeArrayPayload(payload);
                $rootScope.dataModelSeries = [];
             $rootScope.dataVehicleIds = [];
             $rootScope.dataYears =[];
                })
                .catch(function(){
                    $rootScope.dataManufacturers = [];
                    $rootScope.dataModelSeries = [];
                    $rootScope.dataVehicleIds = [];
                    $rootScope.dataYears = [];
                });
                
            $scope.getModelSeries2=function($event, x){
                 $http.post(baseUrl,{manuId:x})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var payload = data.data;
              $rootScope.dataModelSeries = normalizeArrayPayload(payload);
             $rootScope.dataVehicleIds = [];
             $rootScope.dataYears =[];
                });
            }
            
            $scope.getVehicleIdsByCriteria=function($event, x){
                var manuId = x.Armadora;
                var modId = x.ModelSeries;
                 $http.post(baseUrl,{manuId:manuId, modId:modId})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var payload = data.data;
            $rootScope.dataVehicleIds = normalizeArrayPayload(payload);
          
 
                });
            }
            $scope.getYears=function($event, x){
                
                 var manuId = x.Armadora;
                var modId = x.ModelSeries;
                var modelsId = x.ModelsId;
                 $http.post(baseUrl,{manuId:manuId, modId:modId, modelsId:modelsId})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var payload = data.data;
            $rootScope.dataYears = normalizeArrayPayload(payload);
          
 
                });
            }
            
            
            
            //
            $scope.checkbox_demo_4 = true;
            
            // end forms
            
            $rootScope.dataFamilia = [];
            $rootScope.dataMarca=[];
            $rootScope.gate = 1;
            $rootScope.lineaGate = 1;
            $rootScope.mark = 1;
            $rootScope.filtro=[];
            $rootScope.filtro.string='';
            $rootScope.filtro.abierta="";
            $rootScope.filtro.familia="00";
            $rootScope.filtro.idLinea="00";
            $rootScope.filtro.marca='00';
            $rootScope.getFamilia=function( x, y){
                var marca = '00'
            $http.post(baseUrl,{gate:x, familia:y, marca:marca})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                                var options = normalizeOptionsPayload(data.data);
            $rootScope.dataFamilia = normalizeArrayPayload(options.familia);
            $rootScope.dataMarca= normalizeArrayPayload(options.marca);
                });
                
            }
            $rootScope.getMenus=function($event, x){
               if($rootScope.filtro.familia === 'undefined' || $rootScope.filtro.familia === 'null' || $rootScope.filtro.familia ===''){
                   $rootScope.filtro.familia = '00';
               }
               if($rootScope.filtro.marca === 'undefined' || $rootScope.filtro.marca === 'null' || $rootScope.filtro.marca === ''){
                   $rootScope.filtro.marca = '00'
               }
                if ( x){
            $http.post(baseUrl,{gate:x, familia:$rootScope.filtro.familia, marca:$rootScope.filtro.marca})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                           var options = normalizeOptionsPayload(data.data);
                           if(x < 3){
               $rootScope.dataMarca=[];
               $rootScope.dataMarca=normalizeArrayPayload(options.marca);
           }
               $rootScope.dataLinea=[];
               $rootScope.dataLinea=normalizeArrayPayload(options.linea);
            
                });
            }
            }
                     
            $rootScope.getFamilia(1, '00', '00');
            

            $rootScope.currentPage = 1;
            $rootScope.busquedaAvanzadaEnter=function($event, x){
                var keyCode = $event.which || $event.keyCode;
            if (keyCode === 13) {
               $rootScope.busquedaAvanzada(1,3); 
            }
            
            }
            $rootScope.nItems=12;
            $rootScope.busquedaAvanzada=function(x, y){
                $rootScope.secondary = 0;
                if( x === 0){
                  $rootScope.currentPage = 1;  
                }
              else{
               $rootScope.currentPage = x; 
            }
            if($rootScope.currentPage === 0){
                $rootScope.currentPage = 1;
            }
                $rootScope.pagerFavorites = 0;
                $rootScope.secondary = 0;
                var abierta = "";
            if( $rootScope.filtro.marca === 'undefined' || !$rootScope.filtro.marca || $rootScope.filtro.marca ===''){
                $rootScope.filtro.marca ='00';
            }
            if( $rootScope.filtro.familia === 'undefined' ||$rootScope.filtro.familia === null || !$rootScope.filtro.familia || $scope.filtro.familia  ===''){
                $rootScope.filtro.familia ='00';
            }if( $rootScope.filtro.idLinea === 'undefined' || !$rootScope.filtro.idLinea || $rootScope.filtro.idLinea ===''){
                $rootScope.filtro.idLinea ='00';
            }
            if( $rootScope.filtro.abierta === 'undefined' || !$rootScope.filtro.abierta || $rootScope.filtro.abierta ==='' ){
               abierta = '' 
            }else{
             abierta = $rootScope.filtro.abierta;    
            }
           
               

    var custId ='0000'; 
    var page=$rootScope.currentPage; 
    var items = y; 
    
    $rootScope.MuestraPages =0;
             $http.post(baseUrl,{string:abierta, familia:$rootScope.filtro.familia,marca:$rootScope.filtro.marca , idLinea:$rootScope.filtro.idLinea})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.search='';


$location.path( "/pages/consultaProductos" );
 
                });
            }
            
            
            $rootScope.busquedaAplicaciones=function(x, y){
                console.log(y);
                
                $rootScope.secondary = 0;
                if( x === 0){
                  $rootScope.currentPage = 1;  
                }
              else{
               $rootScope.currentPage = x; 
            }
            if($rootScope.currentPage === 0){
                $rootScope.currentPage = 1;
            }
                $rootScope.pagerFavorites = 0;
                $rootScope.secondary = 0;
                var abierta = "";
              var   ModelsId ='TODOS'; var ModelSeries ='TODOS';var  year = 'TODOS' ;
            var Armadora = $rootScope.filtro.Armadora;
            if( $rootScope.filtro.ModelSeries === 'undefined' ||$rootScope.filtro.ModelSeries === null || !$rootScope.filtro.ModelSeries || $scope.filtro.familia  ===''){
                $rootScope.filtro.ModelSeries ='TODOS';
            }else{
                 ModelSeries = $rootScope.filtro.ModelSeries;
            }
            
                if( $rootScope.filtro.ModelsId === 'undefined' || !$rootScope.filtro.ModelsId || $rootScope.filtro.ModelsId ===''){
                ModelsId ='TODOS';
            }else {
                 ModelsId = $rootScope.filtro.ModelsId
            }
            
            
            if( $rootScope.filtro.Year === 'undefined' || !$rootScope.filtro.Year || $rootScope.filtro.Year ==='' ){
               year = 'TODOS' 
            }else{
             year = $rootScope.filtro.Year;    
            }
           
               

    var custId ='0000'; 
    var page=$rootScope.currentPage; 
    var items = y; 
    
    $rootScope.MuestraPages =0;
             $http.post(baseUrl,{page:page,year:year, ModelsId:ModelsId,ModelSeries:ModelSeries , Armadora:Armadora, items:items})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
            console.log( $rootScope.pagerFavorites + ' ' + $rootScope.secondary);
                            $rootScope.pagerFavorites = 0;  $rootScope.secondary = 0;
            console.log( $rootScope.pagerFavorites + ' ' + $rootScope.secondary);

                        console.log($rootScope.nPages);

$location.path( "/pages/consultaProductos" );
 
                });
            }
            
            $rootScope.busquedaPromociones=function(r, x, y){
                $rootScope.secondary = 0;
                var promo = r;
                var page = x;
                var items = y;
                $http.post(baseUrl,{page:page,promo:promo,items:items})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
                        $rootScope.filter='';

$location.path( "/pages/consultaProductos" );
 
                });
            }
            $rootScope.getProductosPromoPager=function(x, y){
                $rootScope.secondary = 0;
                var page = x;
                var items = y;
                $http.post(baseUrl,{page:page,items:items})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            $rootScope.listaLineas = productos['lineas'];
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
                        console.log($rootScope.nPages);

$location.path( "/pages/consultaProductos" );
 
                });
            }
            $rootScope.secondary = 0;
            $rootScope.busquedaSecundaria = function(x){
               var idLInea = x.idLInea;
               $rootScope.secondary = 1;
               $rootScope.pagerFavorites = 0;
                $http.post(baseUrl,{idLinea:idLInea})
                  //  $http.post(baseUrl,{string:q, custId:$scope.custId })
                            .then(function (data ){
                       var productos   =  data.data;         
            $rootScope.listaProductos = productos['productos'];
            console.log($rootScope.listaProductos);
            $rootScope.nproductos = data.data.encontrados['encontrados'];
            $rootScope.nPages = Math.ceil($rootScope.nproductos/12);
                        console.log( $rootScope.pagerFavorites + ' ' + $rootScope.secondary);
            console.log( $rootScope.pagerFavorites + ' ' + $rootScope.secondary);
                });
                
                
            }
            $rootScope.search='';
            $rootScope.setLinea = function(datos) {
            $rootScope.search='';
                 console.log(datos['idLInea']);
               $rootScope.search = datos.idLInea;
            //    $rootScope.busquedaSecundaria($rootScope.idLinea);
}           
             
            
    
            // language switcher
            $scope.langSwitcherModel = 'gb';
            var langData = $scope.langSwitcherOptions = [
                {id: 1, title: 'English', value: 'gb'},
                {id: 2, title: 'French', value: 'fr'},
                {id: 3, title: 'Chinese', value: 'cn'},
                {id: 4, title: 'Dutch', value: 'nl'},
                {id: 5, title: 'Italian', value: 'it'},
                {id: 6, title: 'Spanish', value: 'es'},
                {id: 7, title: 'German', value: 'de'},
                {id: 8, title: 'Polish', value: 'pl'}
            ];
            /*
            $http.post(baseUrl,{'invtid':$scope.invtid, 'termino': $scope.tBusqueda,'gate':1, tipo : $scope.tabla}).then(function successCallback(response) {
       // this callback will be called asynchronously
       // when the response is available


    }, function errorCallback(response) {
       $scope.nEncontrados = response['respuesta'].respuesta;
       $scope.rowProductos = response['productos'];

});
            */
            $scope.langSwitcherConfig = {
                maxItems: 1,
                render: {
                    option: function(langData, escape) {
                        return  '<div class="option">' +
                            '<i class="item-icon flag-' + escape(langData.value).toUpperCase() + '"></i>' +
                            '<span>' + escape(langData.title) + '</span>' +
                            '</div>';
                    },
                    item: function(langData, escape) {
                        return '<div class="item"><i class="item-icon flag-' + escape(langData.value).toUpperCase() + '"></i></div>';
                    }
                },
                valueField: 'value',
                labelField: 'title',
                searchField: 'title',
                create: false,
                onInitialize: function(selectize) {
                    $('#lang_switcher').next().children('.selectize-input').find('input').attr('readonly',true);
                }
            };
    
            // menu entries
            $scope.clienteSeleccionado="";

            $scope.sections = [
                {
                    id: 0,
                    title: 'Tablero',
                    icon: '&#xE871;',
                    link: 'restricted.dashboard'
                },
      /*         {
                    id: 1,
                    title: 'Mailbox',
                    icon: '&#xE158;',
                    link: 'restricted.pages.mailbox'
                },*/
                {
                    id: 2,
                    title: 'Cotizaciones',
                    icon: '&#xE53E;',
                    link: 'restricted.pages.invoices.list'
                },
        /*        {
                    id: 3,
                    title: 'Chats',
                    icon: '&#xE0B9;',
                    submenu: [
                        {
                            title: 'Regular Chat',
                            link: 'restricted.pages.chat'
                        },
                        {
                            title: 'Chatboxes',
                            link: 'restricted.pages.chatboxes'
                        }
                    ]
                },
                {
                    id: 4,
                    title: 'Clientes',
                    icon: '&#xE85C;',
                    link: 'restricted.pages.contact_list'
                }, */
                
                {
                    id: 13,
                    title: 'Clientes',
                    icon: '&#xe03f;',
                    submenu: [
                       
                        {   show: true,
                            title: 'Lista de Clientes',
                            link: 'restricted.pages.contact_list'
                        },
                        {   show: $scope.clienteSeleccionado,
                            title: 'Contact List Horizontal',
                            link: 'restricted.pages.contact_list_horizontal'
                        },
                        {   show: $scope.clienteSeleccionado,
                            title: 'Contact List v2',
                            link: 'restricted.pages.contact_list_v2'
                        },
                        {   show: $scope.clienteSeleccionado,
                            title: 'Gallery',
                            link: 'restricted.pages.gallery'
                        },
                        {   show: $scope.clienteSeleccionado,
                            icon: '&#xE031;',
                            title: 'Gallery v2',
                            link: 'restricted.pages.gallery_v2'
                        },
                        {   show: $scope.clienteSeleccionado,
                            title: 'Help/Faq',
                            link: 'restricted.pages.help'
                        },
                        {   show: $scope.clienteSeleccionado,
                            title: 'Login Page',
                            link: 'login'
                        },
                        {   show: $scope.clienteSeleccionado,
                            icon: '&#xE031;',
                            title: 'Login Page v2',
                            link: 'login_v2'
                        },
                        {
                            icon: '&#xE031;',
                            title: 'Mailbox v2',
                            link: 'restricted.pages.mailbox_v2'
                        },
                        {
                            title: 'Notes',
                            link: 'restricted.pages.notes'
                        },
                        {
                            title: 'Pricing Tables',
                            link: 'restricted.pages.pricing_tables'
                        },
                        {
                            title: 'Pricing Tables v2',
                            link: 'restricted.pages.pricing_tables_v2'
                        },
                        {
                            title: 'Search Results',
                            link: 'restricted.pages.search_results'
                        },
                        {
                            title: 'Settings',
                            link: 'restricted.pages.settings'
                        },
                        {
                            title: 'Todo',
                            link: 'restricted.pages.todo'
                        },
                        {
                            title: 'User edit',
                            link: 'restricted.pages.user_edit'
                        },
                        {
                            title: 'Quiz',
                            link: 'restricted.pages.quiz'
                        },
                        {
                            title: 'Issues List',
                            link: 'restricted.pages.issues.list',
                            group: 'Issues'
                        },
                        {
                            title: 'Issue Details',
                            link: 'restricted.pages.issues.details({ issueId: 1 })'
                        },
                        {
                            title: 'Blog List',
                            link: 'restricted.pages.blog.list',
                            group: 'Blog'
                        },
                        {
                            title: 'Blog Article',
                            link: 'restricted.pages.blog.article({ articleId: 1 })'
                        },
                        {
                            title: 'Error 404',
                            link: 'error.404',
                            group: 'Errors'
                        },
                        {
                            title: 'Error 500',
                            link: 'error.500'
                        }
                    ]
                },{
                    id: 5,
                    title: 'Snippets',
                    icon: '&#xE86F;',
                    link: 'restricted.pages.snippets'
                },
                {
                    id: 6,
                    title: 'User Profile',
                    icon: '&#xE87C;',
                    link: 'restricted.pages.user_profile'
                },
                {
                    id: 15,
                    title: 'Sticky Notes',
                    icon: '&#xE8F0;',
                    link: 'restricted.pages.sticky_notes'
                },
                {
                    id: 7,
                    title: 'Forms',
                    icon: '&#xE8D2;',
                    submenu: [
                        {
                            title: 'Regular Elements',
                            link: 'restricted.forms.regular'
                        },
                        {
                            icon: '&#xE031;',
                            title: 'Advanced Elements',
                            link: 'restricted.forms.advanced'
                        },
                        {
                            title: 'Dynamic',
                            link: 'restricted.forms.dynamic'
                        },
                        {
                            title: 'File Input',
                            link: 'restricted.forms.file_input'
                        },
                        {
                            title: 'File Upload',
                            link: 'restricted.forms.file_upload'
                        },
                        {
                            title: 'Validation',
                            link: 'restricted.forms.validation'
                        },
                        {
                            title: 'Wizard',
                            link: 'restricted.forms.wizard'
                        },
                        {
                            title: 'CKeditor',
                            link: 'restricted.forms.wysiwyg_ckeditor',
                            group: 'WYSIWYG Editors'
                        },
                        {
                            title: 'Ckeditor Inline',
                            link: 'restricted.forms.wysiwyg_inline'
                        },
                        {
                            title: 'TinyMCE',
                            link: 'restricted.forms.wysiwyg_tinymce'
                        }
                    ]
                },
                {
                    id: 8,
                    title: 'Layout',
                    icon: '&#xE8F1;',
                    submenu: [
                        {
                            icon: '&#xE031;',
                            title: 'Top Menu',
                            link: 'restricted.layout.top_menu'
                        },
                        {
                            title: 'Full Header',
                            link: 'restricted.layout.full_header'
                        }
                    ]
                },
                {
                    id: 9,
                    title: 'Kendo UI Widgets',
                    icon: '&#xE1BD;',
                    submenu: [
                        {
                            title: 'Autocomplete',
                            link: 'restricted.kendoui.autocomplete'
                        },
                        {
                            title: 'Calendar',
                            link: 'restricted.kendoui.calendar'
                        },
                        {
                            title: 'ColorPicker',
                            link: 'restricted.kendoui.colorpicker'
                        },
                        {
                            title: 'ComboBox',
                            link: 'restricted.kendoui.combobox'
                        },
                        {
                            title: 'DatePicker',
                            link: 'restricted.kendoui.datepicker'
                        },
                        {
                            title: 'DateTimePicker',
                            link: 'restricted.kendoui.datetimepicker'
                        },
                        {
                            title: 'DropDownList',
                            link: 'restricted.kendoui.dropdown_list'
                        },
                        {
                            title: 'Masked Input',
                            link: 'restricted.kendoui.masked_input'
                        },
                        {
                            title: 'Menu',
                            link: 'restricted.kendoui.menu'
                        },
                        {
                            title: 'MultiSelect',
                            link: 'restricted.kendoui.multiselect'
                        },
                        {
                            title: 'Numeric TextBox',
                            link: 'restricted.kendoui.numeric_textbox'
                        },
                        {
                            title: 'PanelBar',
                            link: 'restricted.kendoui.panelbar'
                        },
                        {
                            title: 'TimePicker',
                            link: 'restricted.kendoui.timepicker'
                        },
                        {
                            title: 'Toolbar',
                            link: 'restricted.kendoui.toolbar'
                        },
                        {
                            title: 'Window',
                            link: 'restricted.kendoui.window'
                        }
                    ]
                },
                {
                    id: 10,
                    title: 'Components',
                    icon: '&#xE87B;',
                    submenu: [
                        {
                            title: 'Accordions',
                            link: 'restricted.components.accordion'
                        },
                        {
                            title: 'MD Animations',
                            link: 'restricted.components.animations'
                        },
                        {
                            title: 'Autocomplete',
                            link: 'restricted.components.autocomplete'
                        },
                        {
                            title: 'Breadcrumbs',
                            link: 'restricted.components.breadcrumbs'
                        },
                        {
                            title: 'Buttons',
                            link: 'restricted.components.buttons'
                        },
                        {
                            title: 'Buttons: FAB',
                            link: 'restricted.components.buttons_fab'
                        },
                        {
                            title: 'Cards',
                            link: 'restricted.components.cards'
                        },
                        {
                            title: 'Colors',
                            link: 'restricted.components.colors'
                        },
                        {
                            title: 'Common',
                            link: 'restricted.components.common'
                        },
                        {
                            title: 'Dropdowns',
                            link: 'restricted.components.dropdowns'
                        },
                        {
                            title: 'Dynamic Grid',
                            link: 'restricted.components.dynamic_grid'
                        },
                        {
                            title: 'Footer',
                            link: 'restricted.components.footer'
                        },
                        {
                            title: 'Grid',
                            link: 'restricted.components.grid'
                        },
                        {
                            title: 'Icons',
                            link: 'restricted.components.icons'
                        },
                        {
                            title: 'Lightbox/Modal',
                            link: 'restricted.components.modal'
                        },
                        {
                            title: 'List/Grid View',
                            link: 'restricted.components.list_grid_view'
                        },
                        {
                            title: 'Lists',
                            link: 'restricted.components.lists'
                        },
                        {
                            title: 'Nestable',
                            link: 'restricted.components.nestable'
                        },
                        {
                            title: 'Notifications',
                            link: 'restricted.components.notifications'
                        },
                        {
                            title: 'Panels',
                            link: 'restricted.components.panels'
                        },
                        {
                            title: 'Preloaders',
                            link: 'restricted.components.preloaders'
                        },
                        {
                            title: 'Slider',
                            link: 'restricted.components.slider'
                        },
                        {
                            title: 'Slideshow',
                            link: 'restricted.components.slideshow'
                        },
                        {
                            title: 'Smooth Scroll',
                            link: 'restricted.components.smooth_scroll'
                        },
                        {
                            title: 'Sortable',
                            link: 'restricted.components.sortable'
                        },
                        {
                            title: 'Switcher',
                            link: 'restricted.components.switcher'
                        },
                        {
                            title: 'Tables',
                            link: 'restricted.components.tables'
                        },
                        {
                            title: 'Tables Examples',
                            link: 'restricted.components.tables_examples'
                        },
                        {
                            title: 'Tabs',
                            link: 'restricted.components.tabs'
                        },
                        {
                            title: 'Timeline',
                            link: 'restricted.components.timeline'
                        },
                        {
                            title: 'Tooltips',
                            link: 'restricted.components.tooltips'
                        },
                        {
                            title: 'Typography',
                            link: 'restricted.components.typography'
                        }
                    ]
                },
                {
                    id: 11,
                    title: 'E-commerce',
                    icon: '&#xE8CB;',
                    submenu: [
                        {
                            title: 'Product Details',
                            link: 'restricted.ecommerce.product_details'
                        },
                        {
                            title: 'Product Edit',
                            link: 'restricted.ecommerce.product_edit'
                        },
                        {
                            title: 'Products Grid',
                            link: 'restricted.ecommerce.products_grid'
                        },
                        {
                            title: 'Products List',
                            link: 'restricted.ecommerce.products_list'
                        },
                        {
                            title: 'Payment Page',
                            link: 'restricted.ecommerce.payment_page'
                        }
                    ]
                },
                {
                    id: 12,
                    title: 'Plugins',
                    icon: '&#xE8C0;',
                    submenu: [
                        {
                            title: 'Calendar',
                            link: 'restricted.plugins.calendar'
                        },
                        {
                            title: 'Charts',
                            link: 'restricted.plugins.charts'
                        },
                        {
                            title: 'Charts (Echarts)',
                            link: 'restricted.plugins.charts_echarts'
                        },
                        {
                            title: 'Code Editor',
                            link: 'restricted.plugins.code_editor'
                        },
                        {
                            title: 'CRUD Table',
                            link: 'restricted.plugins.crud_table'
                        },
                        {
                            title: 'Context Menu',
                            link: 'restricted.plugins.context_menu'
                        },
                        {
                            title: 'Datatables',
                            link: 'restricted.plugins.datatables'
                        },
                        {
                            title: 'Diff View',
                            link: 'restricted.plugins.diff_view'
                        },
                        {
                            title: 'Filemanager',
                            link: 'restricted.plugins.filemanager'
                        },
                        {
                            icon: '&#xE031;',
                            title: 'Gantt Chart',
                            link: 'restricted.plugins.gantt_chart'
                        },
                        {
                            title: 'Google Maps',
                            link: 'restricted.plugins.google_maps'
                        },
                        {
                            title: 'Image Cropper',
                            link: 'restricted.plugins.image_cropper'
                        },
                        {
                            title: 'Idle Timeout',
                            link: 'restricted.plugins.idle_timeout'
                        },
                        {
                            title: 'Push Notifications',
                            link: 'restricted.plugins.push_notifications'
                        },
                        {
                            title: 'Tablesorter',
                            link: 'restricted.plugins.tablesorter'
                        },
                        {
                            title: 'Tour',
                            link: 'restricted.plugins.tour'
                        },
                        {
                            title: 'Tree',
                            link: 'restricted.plugins.tree'
                        },
                        {
                            title: 'Vector Maps',
                            link: 'restricted.plugins.vector_maps'
                        }
                    ]
                },
                
                {
                    id: 14,
                    title: 'Multi level',
                    icon: '&#xE241;',
                    submenu: [
                        {
                            title: 'First level',
                            submenu: [
                                {
                                    title: 'Second level',
                                    submenu: [
                                        {
                                            title: 'Third level'
                                        },
                                        {
                                            title: 'Third level'
                                        },
                                        {
                                            title: 'Third level'
                                        }
                                    ]
                                },
                                {
                                    title: 'Long title to test',
                                    submenu: [
                                        {
                                            title: 'Third level'
                                        },
                                        {
                                            title: 'Third level'
                                        },
                                        {
                                            title: 'Third level'
                                        }
                                    ]
                                },
                                {
                                    title: 'Even longer title multi line'
                                }
                            ]
                        }
                    ]
                }
            ]
    
        }
    ])
;