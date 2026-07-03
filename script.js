 let calculation = '';
      calculation = JSON.parse(localStorage.getItem('calc') || '' );

      function updateCalculation(value) {
        calculation += value;
        localStorage.setItem("calc", calculation);
        ShowNumber();
        
      }

      function ShowNumber() {
        document.querySelector('.js-display').innerHTML = calculation;
      }

      function clearCalculation() {
        calculation = '';
        localStorage.setItem("calc", calculation);
        ShowNumber();
      }

      function answer() {
        calculation = eval(calculation);
        localStorage.setItem("calc", calculation);
        ShowNumber();
      }