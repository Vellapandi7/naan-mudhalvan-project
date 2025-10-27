var app = angular.module('registrationApp', []);

// Password match directive
app.directive('pwMatch', [function () {
  return {
    require: 'ngModel',
    scope: {
      otherModelValue: '=pwMatch'
    },
    link: function (scope, element, attributes, ngModel) {
      ngModel.$validators.pwmatch = function (modelValue) {
        return modelValue === scope.otherModelValue;
      };

      scope.$watch('otherModelValue', function () {
        ngModel.$validate();
      });
    }
  };
}]);

// Controller
app.controller('RegistrationController', ['$timeout', function ($timeout) {
  var vm = this;
  vm.user = {};
  vm.successMessage = '';
  vm.showPassword = false;
  vm.strengthMessage = '';
  vm.strengthClass = '';

  // Password strength check
  vm.checkStrength = function () {
    var pwd = vm.user.password || '';
    if (pwd.length < 6) {
      vm.strengthMessage = 'Too Weak';
      vm.strengthClass = 'weak';
    } else if (/[A-Za-z]/.test(pwd) && /\d/.test(pwd) && pwd.length >= 6 && pwd.length < 10) {
      vm.strengthMessage = 'Medium';
      vm.strengthClass = 'medium';
    } else if (/[A-Za-z]/.test(pwd) && /\d/.test(pwd) && /[^A-Za-z0-9]/.test(pwd) && pwd.length >= 10) {
      vm.strengthMessage = 'Strong';
      vm.strengthClass = 'strong';
    } else {
      vm.strengthMessage = '';
      vm.strengthClass = '';
    }
  };

  // Submit Form
  vm.submitForm = function (form) {
    if (form.$valid) {
      vm.successMessage = "Registration Successful!";
      console.log("User Registered:", vm.user);

      // Reset form
      vm.user = {};
      form.$setPristine();
      form.$setUntouched();

      // Hide toast after 3s
      $timeout(function () {
        vm.successMessage = '';
      }, 3000);
    }
  };
}]);
