/* global angular */
(function() {
  'use strict';

  angular.module('easymedsApp', [])
    .controller('MainCtrl', ['$http', function($http) {
      const vm = this;
      vm.form = { symptomsText: '', age: null, frequency: '' };
      vm.loading = false;
      vm.results = null;
      vm.error = '';

      vm.submit = function submit() {
        vm.error = '';
        vm.results = null;
        const symptoms = (vm.form.symptomsText || '')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);

        const payload = {
          symptoms: symptoms,
          age: Number(vm.form.age),
          frequency: vm.form.frequency
        };

        vm.loading = true;
        $http.post('/api/suggest', payload)
          .then(res => {
            vm.results = res.data;
          })
          .catch(err => {
            let message = 'Request failed';
            if (err && err.data && err.data.error) message = err.data.error;
            vm.error = message;
          })
          .finally(() => {
            vm.loading = false;
          });
      };
    }]);
})();



