angular
    .module('calderonApp')
    .controller('autocompleteCtrl', [
        '$scope',
        '$http',
        function ($scope, $http) {
            $scope.productos=[]; 
            $scope.buscarProductosss=function($event, x){
                 var q = x;
                 $http.post(baseUrl,
                      //  $http.post(baseUrl,
                            { string:q, gate:1})
                                    .then(function (data){
                                $scope.res = data.data;
                              //   $scope.ProductosEncontrados= $scope.res.resultado; 
                                 console.log($scope.countryNames);
                        });
        }
   
        
            $scope.ProductosEncontrados = {transport: {
              read: {
                  url: baseUrl,
                  type:'json'
              }
          }};
      
        }
        
    ]);