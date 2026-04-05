angular
    .module('calderonApp')
    .controller('full_headerCtrl', [
        '$rootScope',
        '$scope',
        '$timeout',
        function ($rootScope,$scope,$timeout) {

            $rootScope.fullHeaderActive = false;

            $scope.$on('$destroy', function() {
                $rootScope.fullHeaderActive = true;
            });
        }
    ]);