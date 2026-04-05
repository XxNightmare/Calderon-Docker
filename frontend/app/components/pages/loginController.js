angular
    .module('calderonApp')
    .controller('loginCtrl', [
        '$scope',
        '$rootScope',
        '$http',
        'utils',
        function ($scope,$rootScope,$http,utils) {
            $scope.lDatos=[];
            $scope.registerFormActive = false;
            
                $http.post(baseUrl).then(function (data ){
                 var res = data.data;
              if (res && res.Usuario) {
                  $rootScope.dSession.Usuario = res.Usuario;
              }
                });
 if( navigator.userAgent.match(/Android/i)
 || navigator.userAgent.match(/webOS/i)
 || navigator.userAgent.match(/iPhone/i)
 || navigator.userAgent.match(/iPad/i)
 || navigator.userAgent.match(/iPod/i)
 || navigator.userAgent.match(/BlackBerry/i)
 || navigator.userAgent.match(/Windows Phone/i)
 ){
 $rootScope.dSession.Dispositivo = 1;
   $http.post(baseUrl,{device:2}).then(function (data ){
             
                });
  }
 else {
 $rootScope.dSession.Dispositivo = 2;
    $http.post(baseUrl,{device:2}).then(function (data ){
                
                });
  }
                                  
            

            var $login_card = $('#login_card'),
                $login_form = $('#login_form'),
                $login_help = $('#login_help'),
                $register_form = $('#register_form'),
                $login_password_reset = $('#login_password_reset');

            // show login form (hide other forms)
            var login_form_show = function() {
                $login_form
                    .show()
                    .siblings()
                    .hide();
            };

            // show register form (hide other forms)
            var register_form_show = function() {
                $register_form
                    .show()
                    .siblings()
                    .hide();
            };

            // show login help (hide other forms)
            var login_help_show = function() {
                $login_help
                    .show()
                    .siblings()
                    .hide();
            };

            // show password reset form (hide other forms)
            var password_reset_show = function() {
                $login_password_reset
                    .show()
                    .siblings()
                    .hide();
            };

            $scope.loginHelp = function($event) {
                $event.preventDefault();
                utils.card_show_hide($login_card,undefined,login_help_show,undefined);
            };

            $scope.backToLogin = function($event) {
                $event.preventDefault();
                $scope.registerFormActive = false;
                utils.card_show_hide($login_card,undefined,login_form_show,undefined);
            };

            $scope.registerForm = function($event) {
                $event.preventDefault();
                $scope.registerFormActive = true;
                utils.card_show_hide($login_card,undefined,register_form_show,undefined);
            };

            $scope.passwordReset = function($event) {
                $event.preventDefault();
                utils.card_show_hide($login_card,undefined,password_reset_show,undefined);
            };
            $scope.reenvioPassword=function(){
                var clienteNo = $scope.clienteNo;
                    $http.post(baseUrl,{cliente:clienteNo}).then(function (data ){
                         var res = data.data;
              $rootScope.dSession.Usuario=res.Usuario;
              console.log($rootScope.dSession.Usuario);
                });
            }
            
        }
    ]);