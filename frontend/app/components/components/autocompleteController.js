angular
    .module('calderonApp')
    .controller('autocompleteCtrl', [
        '$state',
        '$scope',
        '$element',
        function ($scope, $state, $element) {

            // autocomplete
            $('.autocomplete_template').on('click','#autocomplete_template_results .item', function(e) {
                e.preventDefault();
                var $this = $(this);
                $state.go($this.attr('href'));
               
                $('.autocomplete_template > input').val('');
                
            });
            $scope.vegetables=[];
            $scope.vegetables = ['Corn' ,'Onions' ,'Kale' ,'Arugula' ,'Peas', 'Zucchini'];
      $scope.searchTerm;
      $scope.clearSearchTerm = function() {
        $scope.searchTerm = '';
      };
      // The md-select directive eats keydown events for some quick select
      // logic. Since we have a search input here, we don't need that logic.
      $element.find('input').on('keydown', function(ev) {
          ev.stopPropagation();
      });
            $scope.alerta=function(){
                alert("hello");
            }
                
        }
    ]);

