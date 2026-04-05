angular
    .module('calderonApp')
    .controller('tourCtrl', [
        '$scope',
        '$timeout',
        function ($scope,$timeout) {

            function tourInit() {
                // This tour guide is based on EnjoyHint plugin
                // for more info/documentation please check https://github.com/xbsoftware/enjoyhint

                // initialize instance
                var enjoyhint_instance = new EnjoyHint({});

                // config
                var enjoyhint_script_steps = [
                    {
                        "next #page_content_inner": 'Este es el menú principal del Vendedor<br>' +
                        'Algunas caracteristicas que se incluyen son, MIS ESTADÍSTICAS, LISTA DE CLIENTES, BACK ORDERS.<br>' +
                        'This is the main header.<br>' +
                        'Click "Siguiente" para Conocerlos.'
                    },
                    {
                        "next #full_screen_toggle" : "Here you can activate fullscreen.",
                        shape : 'circle',
                        radius: 30,
                        showSkip: false
                    },
                    {
                        "click #home" : "Clic en este icono para iniciar el tour del vendedor",
                        shape : 'circle',
                        radius: 30,
                        showSkip: false
                    },
                    {
                        "next #page_content_inner" : "Este es el menú princial del vendedor",
                        showSkip: false
                    },
                    {
                        "next #style_switcher_toggle" : "cuando haces clic '<i class='material-icons'>&#xE8B8;</i>'<br>" +
                        "activas la herramienta de cambio de color.<br>" +
                        "entonces puedes cambiar <span class='md-color-red-500'>c</span><span class='md-color-light-blue-500'>o</span><span class='md-color-red-500'>l</span><span class='md-color-orange-500'>o</span><span class='md-color-pink-500'>r</span><span class='md-color-light-green-500'>s</span> and few other things.",
                        shape : 'circle',
                        radius: 30,
                        showSkip: false
                    },
                    {
                        "next #sidebar_main": "Barra principal de busqueda.<br>" +
                        "Click 'Next' para saber como cerrar la barra.<br>",
                        showSkip: false
                    },
                    {
                        "key #sSwitch_primary" : "Click para cerrar esta barra.",
                        shape : 'circle',
                        radius: 30,
                        "skipButton" : {text: "Finish"}
                    }
                ];

                // set script config
                enjoyhint_instance.set(enjoyhint_script_steps);

                // run Enjoyhint script
                enjoyhint_instance.run();

                $('#restartTour').click(function() {
                    console.log(enjoyhint_instance);
                    // run Enjoyhint script
                    enjoyhint_instance.run();
                })
            }

            $timeout(function() {
                tourInit();

                $('#restartTour').click(function() {
                    tourInit();
                })

            });

        }
    ]);