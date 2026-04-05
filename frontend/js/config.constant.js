'use strict';

/**
 * Config constant
 */
app.constant('APP_MEDIAQUERY', {
    'desktopXL': 1200,
    'desktop': 992,
    'tablet': 768,
    'mobile': 480
});
app.constant('JS_REQUIRES', {
    //*** Scripts
    scripts: {
        //*** Javascript Plugins
        'modernizr': ['js/modernizr.js'],
        'moment': ['js/moment.min.js'],
        'spin': 'js/spin.js',

        //*** jQuery Plugins
        'perfect-scrollbar-plugin': ['js/perfect-scrollbar.jquery.min.js', 'css/perfect-scrollbar.min.css'],
        'ladda': ['js/ladda.min.js', 'js/ladda-themeless.min.css'],
        'sweet-alert': ['js/sweet-alert.min.js', 'css/sweet-alert.css'],
        'chartjs': 'js/Chart.min.js',
        'jquery-sparkline': 'js/jquery.sparkline.min.js',
        'ckeditor-plugin': 'js/ckeditor.js',
        'jquery-nestable-plugin': ['js/jquery.nestable.js'],
        'touchspin-plugin': ['js/jquery.bootstrap-touchspin.min.js', 'css/jquery.bootstrap-touchspin.min.css'],
		'spectrum-plugin': ['js/spectrum.js', 'css/spectrum.css'],
		
        //*** Controllers
        'dashboardCtrl': 'js/dashboardCtrl.js',
        'iconsCtrl': 'js/iconsCtrl.js',
        'vAccordionCtrl': 'js/vAccordionCtrl.js',
        'ckeditorCtrl': 'js/ckeditorCtrl.js',
        'laddaCtrl': 'js/laddaCtrl.js',
        'ngTableCtrl': 'js/ngTableCtrl.js',
        'cropCtrl': 'js/cropCtrl.js',
        'asideCtrl': 'js/asideCtrl.js',
        'toasterCtrl': 'js/toasterCtrl.js',
        'sweetAlertCtrl': 'js/sweetAlertCtrl.js',
        'mapsCtrl': 'js/mapsCtrl.js',
        'chartsCtrl': 'js/chartsCtrl.js',
        'calendarCtrl': 'js/calendarCtrl.js',
        'nestableCtrl': 'js/nestableCtrl.js',
        'validationCtrl': ['js/validationCtrl.js'],
        'userCtrl': ['js/userCtrl.js'],
        'selectCtrl': 'js/selectCtrl.js',
        'wizardCtrl': 'js/wizardCtrl.js',
        'uploadCtrl': 'js/uploadCtrl.js',
        'treeCtrl': 'js/treeCtrl.js',
        'inboxCtrl': 'js/inboxCtrl.js',
        'xeditableCtrl': 'js/xeditableCtrl.js',
        'chatCtrl': 'js/chatCtrl.js',
        'dynamicTableCtrl': 'js/dynamicTableCtrl.js',
        'NotificationIconsCtrl': 'js/notificationIconsCtrl.js',
        
        //*** Filters
        'htmlToPlaintext': 'js/htmlToPlaintext.js'
    },
    //*** angularJS Modules
    modules: [{
        name: 'angularMoment',
        files: ['js/angular-moment.min.js']
    }, {
        name: 'toaster',
        files: ['js/toaster.js', 'css/toaster.css']
    }, {
        name: 'angularBootstrapNavTree',
        files: ['../bower_components/angular-bootstrap-nav-tree/dist/abn_tree_directive.js', '../bower_components/angular-bootstrap-nav-tree/dist/abn_tree.css']
    }, {
        name: 'angular-ladda',
        files: ['../bower_components/angular-ladda/dist/angular-ladda.min.js']
    }, {
        name: 'ngTable',
        files: ['../bower_components/ng-table/dist/ng-table.min.js', '../bower_components/ng-table/dist/ng-table.min.css']
    }, {
        name: 'ui.select',
        files: ['../bower_components/angular-ui-select/dist/select.min.js', '../bower_components/angular-ui-select/dist/select.min.css', '../bower_components/select2/dist/css/select2.min.css', '../bower_components/select2-bootstrap-css/select2-bootstrap.min.css', '../bower_components/selectize/dist/css/selectize.bootstrap3.css']
    }, {
        name: 'ui.mask',
        files: ['../bower_components/angular-ui-utils/mask.min.js']
    }, {
        name: 'ngImgCrop',
        files: ['../bower_components/ngImgCrop/compile/minified/ng-img-crop.js', '../bower_components/ngImgCrop/compile/minified/ng-img-crop.css']
    }, {
        name: 'angularFileUpload',
        files: ['../bower_components/angular-file-upload/angular-file-upload.min.js']
    }, {
        name: 'ngAside',
        files: ['../bower_components/angular-aside/dist/js/angular-aside.min.js', '../bower_components/angular-aside/dist/css/angular-aside.min.css']
    }, {
        name: 'truncate',
        files: ['../bower_components/angular-truncate/src/truncate.js']
    }, {
        name: 'oitozero.ngSweetAlert',
        files: ['../bower_components/angular-sweetalert-promised/SweetAlert.min.js']
    }, {
        name: 'monospaced.elastic',
        files: ['../bower_components/angular-elastic/elastic.js']
    }, {
        name: 'ngMap',
        files: ['../bower_components/ngmap/build/scripts/ng-map.min.js']
    }, {
        name: 'tc.chartjs',
        files: ['js/tc-angular-chartjs.min.js']
    }, {
        name: 'flow',
        files: ['js/ng-flow-standalone.min.js']
    }, {
        name: 'uiSwitch',
        files: ['js/angular-ui-switch.min.js', 'css/angular-ui-switch.min.css']
    }, {
        name: 'ckeditor',
        files: ['js/angular-ckeditor.min.js']
    }, {
        name: 'mwl.calendar',
        files: ['js/angular-bootstrap-calendar-tpls.js', 'css/angular-bootstrap-calendar.min.css', 'js/config/config-calendar.js']
    }, {
        name: 'ng-nestable',
        files: ['js/angular-nestable.js']
    }, {
        name: 'vAccordion',
        files: ['js/v-accordion.min.js', 'css/v-accordion.min.css']
    }, {
        name: 'xeditable',
        files: ['js/xeditable.min.js', 'css/xeditable.css', 'js/config/config-xeditable.js']
    }, {
        name: 'checklist-model',
        files: ['../bower_components/checklist-model/checklist-model.js']
    }, {
        name: 'angular-notification-icons',
        files: ['../bower_components/angular-notification-icons/dist/angular-notification-icons.min.js', '../bower_components/angular-notification-icons/dist/angular-notification-icons.min.css']
    }, {
        name: 'angularSpectrumColorpicker',
        files: ['../bower_components/angular-spectrum-colorpicker/dist/angular-spectrum-colorpicker.min.js']
    }]
});
